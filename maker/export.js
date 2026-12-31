import { nearest } from "../planner/links.js";
import { neighbours } from "./bonuses.js";
import { CELL, LAND, WASTE, census, centres, isTerritory, lineCells } from "./grid.js";
import { pathOf, trace } from "./trace.js";

export const BOX = 16;
export const LINE = "#e0b800", PASS_WIDTH = 5;
const TITLE_SIZE = 34, NAME_SIZE = 13, NAME_REACH = 50, ARCH = 0.22;
export const MOST_BEND = 4;

const r1 = (v) => Math.round(v * 10) / 10;
const xml = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const linkName = (name) => name.replace(/[^A-Za-z0-9]/g, "");
export const nameOf = (project, id) => project.names[id]?.trim() || `Territory ${id}`;

export function measure(project) {
  const { area, touching } = census(project.grid);
  const outlines = trace(project.grid, { cell: CELL });
  const spots = new Map([...centres(project.grid)].map(([id, c]) => [id, { x: r1(c.x * CELL), y: r1(c.y * CELL), room: r1(c.room * CELL) }]));
  const ids = [...area.keys()].sort((a, b) => a - b);
  return { ids, area, touching, outlines, spots };
}

export const nextTo = (project, shape) => neighbours(shape.ids, shape.touching, project.links);

export const linkKey = (a, b) => `${Math.min(a, b)}-${Math.max(a, b)}`;

function arch([x1, y1], [x2, y2], bend, [width, height]) {
  if (!bend) return [[x1, y1], [x2, y2]];
  const n = 2 * Math.min(24, Math.max(4, Math.ceil((Math.hypot(x2 - x1, y2 - y1) * (1 + Math.abs(bend) / 4)) / 12)));
  const inside = (v, max) => r1(Math.min(max - 2, Math.max(2, v)));
  return Array.from({ length: n + 1 }, (_, k) => {
    if (k === 0) return [x1, y1];
    if (k === n) return [x2, y2];
    const t = k / n, off = 4 * t * (1 - t) * ARCH * bend;
    return [inside(x1 + (x2 - x1) * t + (y2 - y1) * off, width), inside(y1 + (y2 - y1) * t - (x2 - x1) * off, height)];
  });
}

export const cellsUnder = (project, points) => [...lineCells(project.grid, points.map((p) => p.map((v) => v / CELL)))];

export const hiddenCells = (project, points, a, b) => cellsUnder(project, points).filter((i) => {
  const v = project.grid.cells[i];
  return isTerritory(v) && v !== a && v !== b;
}).length;

// Bends to the side where less of the line is hidden under other territories, else away from the middle of the map.
function freeSide(project, from, to, a, b) {
  const [width, height] = project.size;
  const score = (bend) => {
    const points = arch(from, to, bend, project.size), [x, y] = points[points.length >> 1];
    return hiddenCells(project, points, a, b) * 1e4 - Math.hypot(x - width / 2, y - height / 2);
  };
  return score(-1) < score(1) ? -1 : 1;
}

const rank = (l) => Math.hypot(l.to[0] - l.from[0], l.to[1] - l.from[1]) * (1 + 0.35 * Math.abs(l.bend));

function clear(project, { from, to, bend }, a, b) {
  const { w, cells } = project.grid, points = arch(from, to, bend, project.size);
  const at = (x, y) => cells[Math.floor(y / CELL) * w + Math.floor(x / CELL)];
  const other = (v) => isTerritory(v) && v !== a && v !== b;
  let hidden = 0;
  for (let k = 1; k < points.length; k++) {
    const [x1, y1] = points[k - 1], [x2, y2] = points[k], length = Math.hypot(x2 - x1, y2 - y1), n = Math.ceil(length / 2);
    const dx = (4 * (x2 - x1)) / length, dy = (4 * (y2 - y1)) / length;
    for (let i = 0; i < n; i++) {
      const x = x1 + ((x2 - x1) * i) / n, y = y1 + ((y2 - y1) * i) / n;
      const v = at(x, y), gap = Math.min(Math.hypot(x - from[0], y - from[1]), Math.hypot(x - to[0], y - to[1]));
      const grazes = gap > 14 && (other(at(x - dy, y + dx)) || other(at(x + dy, y - dx)));
      if ((grazes || other(v) || ((v === a || v === b) && gap > 6)) && ++hidden > 2) return false;
    }
  }
  return hiddenCells(project, points, a, b) <= 2;
}

function coast({ grid }, rings, most = 40) {
  const { w, h, cells } = grid;
  const open = ([x, y]) => [-1, 0, 1].some((dy) => [-1, 0, 1].some((dx) => {
    const i = Math.floor(x / CELL) + dx, j = Math.floor(y / CELL) + dy;
    return i >= 0 && j >= 0 && i < w && j < h && !isTerritory(cells[j * w + i]);
  }));
  const points = rings.flat().filter(open), step = Math.max(1, points.length / most);
  return Array.from({ length: Math.min(most, points.length) }, (_, k) => points[Math.floor(k * step)]);
}

export function onOutline(rings, [x, y]) {
  let best = [Infinity, null];
  for (const ring of rings) ring.forEach(([x1, y1], k) => {
    const [x2, y2] = ring[(k + 1) % ring.length], dx = x2 - x1, dy = y2 - y1;
    const t = Math.min(1, Math.max(0, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1)));
    const p = [r1(x1 + t * dx), r1(y1 + t * dy)], d = (p[0] - x) ** 2 + (p[1] - y) ** 2;
    if (d < best[0]) best = [d, p];
  });
  return best[1];
}

export const bendTo = ([x1, y1, x2, y2], [x, y]) => {
  const dx = x2 - x1, dy = y2 - y1;
  const bend = ((x - (x1 + x2) / 2) * dy - (y - (y1 + y2) / 2) * dx) / (ARCH * (dx * dx + dy * dy || 1));
  return Math.abs(bend) < 0.12 ? 0 : Math.round(Math.min(MOST_BEND, Math.max(-MOST_BEND, bend)) * 100) / 100;
};

// Starts at the nearest points. If that line would be hidden under a territory, looks for the shortest one that isn't,
// from anywhere on the two coasts, and rounder if it has to be. What the map's creator chose is kept.
function route(project, shape, a, b) {
  const key = linkKey(a, b), chosen = project.bends[key], fixed = project.ends[key];
  const [ra, rb] = [a, b].map((id) => shape.outlines.get(id));
  const { from, to } = fixed ? { from: onOutline(ra, fixed.slice(0, 2)), to: onOutline(rb, fixed.slice(2)) } : nearest(ra.flat(), rb.flat());
  const base = { from, to, bend: chosen ?? (project.curved ? freeSide(project, from, to, a, b) : 0) };
  if ((fixed && chosen !== undefined) || hiddenCells(project, arch(from, to, base.bend, project.size), a, b) <= 2) return base;
  const rounder = [1, 1.6, 2.4, 3.4], both = rounder.flatMap((v) => [v, -v]);
  const bends = chosen === 0 ? [0] : chosen ? rounder.map((v) => v * Math.sign(chosen)) : project.curved ? both : [0, ...both];
  const starts = fixed ? [from] : coast(project, ra), stops = fixed ? [to] : coast(project, rb);
  const options = starts.flatMap((p) => stops.flatMap((q) => bends.map((bend) => ({ from: p, to: q, bend }))));
  return options.map((l) => [rank(l), l]).sort((l, m) => l[0] - m[0]).find(([, l]) => clear(project, l, a, b))?.[1] ?? base;
}

const routes = new WeakMap();
export function connectionLines(project, shape) {
  if (!routes.has(shape)) routes.set(shape, new Map());
  const known = routes.get(shape);
  return project.links.filter(([a, b]) => shape.outlines.has(a) && shape.outlines.has(b)).map(([a, b]) => {
    const key = linkKey(a, b), id = [a, b, project.bends[key], project.ends[key], project.curved].join();
    if (!known.has(id)) {
      const { from, to, bend } = route(project, shape, a, b), points = arch(from, to, bend, project.size);
      const pass = cellsUnder(project, points).some((i) => project.grid.cells[i] === WASTE);
      known.set(id, { a, b, ends: [...from, ...to], pass, bend, points });
    }
    return known.get(id);
  });
}

const overlaps = (a, b, gap = 0) => a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap;

const distance = (a, b) => Math.hypot(Math.max(0, a.x - b.x - b.w, b.x - a.x - a.w), Math.max(0, a.y - b.y - b.h, b.y - a.y - a.h));

function linePoints(project, shape) {
  return connectionLines(project, shape).flatMap(({ points, pass }) => points.slice(1).flatMap(([x2, y2], i) => {
    const [x1, y1] = points[i], w = pass ? PASS_WIDTH : 0;
    const n = Math.max(1, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 4));
    return Array.from({ length: n + 1 }, (_, k) => ({ x: x1 + ((x2 - x1) * k) / n - w / 2, y: y1 + ((y2 - y1) * k) / n - w / 2, w, h: w }));
  }));
}

function spiral(x, y, step, reach, fits) {
  for (let r = 0; r <= reach; r += step) {
    const n = Math.max(1, Math.round((2 * Math.PI * r) / step));
    for (let k = 0; k < n; k++) {
      const a = (k / n) * 2 * Math.PI;
      const p = [Math.round(x + r * Math.cos(a)), Math.round(y + r * Math.sin(a))];
      if (fits(...p)) return p;
    }
  }
  return null;
}

export function placeBoxes(project, shape) {
  const [width, height] = project.size;
  const placed = new Map();
  const taken = [];
  const bonuses = project.bonuses.filter((b) => b.ids.length);
  for (const b of bonuses) if (b.box) {
    const at = { x: b.box[0], y: b.box[1], w: BOX, h: BOX };
    placed.set(b.id, at);
    taken.push(at);
  }
  const spots = [...shape.spots.values()], lines = linePoints(project, shape);
  for (const b of bonuses) {
    if (b.box) continue;
    const own = b.ids.map((id) => shape.spots.get(id)).filter(Boolean);
    if (!own.length) continue;
    const x = own.reduce((s, c) => s + c.x, 0) / own.length, y = own.reduce((s, c) => s + c.y, 0) / own.length;
    const fits = (clear) => (cx, cy) => {
      const at = { x: cx - BOX / 2, y: cy - BOX / 2, w: BOX, h: BOX };
      if (at.x < 2 || at.y < 2 || at.x + BOX > width - 2 || at.y + BOX > height - 2) return false;
      return !taken.some((t) => overlaps(t, at, 2)) && !lines.some((t) => overlaps(t, at, 2)) && !spots.some((c) => Math.abs(c.x - cx) < clear + BOX / 2 && Math.abs(c.y - cy) < clear * 0.75 + BOX / 2);
    };
    const p = spiral(x, y, 4, 160, fits(9)) ?? spiral(x, y, 4, 400, fits(4));
    if (!p) continue;
    const at = { x: p[0] - BOX / 2, y: p[1] - BOX / 2, w: BOX, h: BOX };
    placed.set(b.id, at);
    taken.push(at);
  }
  return placed;
}

// What lies under a box, most common first.
function under({ w, h, cells }, box) {
  const found = new Map();
  for (let y = Math.max(0, Math.floor(box.y / CELL)); y <= Math.min(h - 1, Math.floor((box.y + box.h) / CELL)); y++) {
    for (let x = Math.max(0, Math.floor(box.x / CELL)); x <= Math.min(w - 1, Math.floor((box.x + box.w) / CELL)); x++) found.set(cells[y * w + x], (found.get(cells[y * w + x]) ?? 0) + 1);
  }
  return [...found].sort((a, b) => b[1] - a[1]).map(([value]) => value);
}

export function onTerritory({ w, h, cells }, box) {
  for (let y = Math.max(0, Math.floor(box.y / CELL)); y <= Math.min(h - 1, Math.floor((box.y + box.h) / CELL)); y++) {
    for (let x = Math.max(0, Math.floor(box.x / CELL)); x <= Math.min(w - 1, Math.floor((box.x + box.w) / CELL)); x++) {
      if (isTerritory(cells[y * w + x])) return true;
    }
  }
  return false;
}

// War.app draws territories over everything but the bonus boxes, so lettering only shows on sea, unused land and wasteland.
export function placeWords(project, shape, boxes, letter) {
  const [width, height] = project.size;
  const words = [], missing = [];
  const taken = [...boxes.values(), ...linePoints(project, shape)];
  const free = (at, gap = 2) => at.x >= 2 && at.y >= 2 && at.x + at.w <= width - 2 && at.y + at.h <= height - 2
    && !taken.some((t) => overlaps(t, at, gap)) && !onTerritory(project.grid, at);
  // Names take the ink that shows on what's under them, so none may be half on wasteland.
  const oneGround = (at) => {
    const values = under(project.grid, at);
    return values.length < 2 || !values.includes(WASTE);
  };
  const inkFor = (at) => {
    const [value] = under(project.grid, at).filter((v) => !isTerritory(v));
    return inkOn({ [LAND]: project.land, [WASTE]: project.waste }[value] ?? project.sea);
  };
  const add = (key, text, size, fixed, find) => {
    const shapeOf = letter(text, size);
    if (!shapeOf) return;
    const { w, h, rings } = shapeOf;
    const at = fixed ? { x: fixed[0], y: fixed[1], w, h } : find(w, h);
    if (!at) return missing.push(key);
    taken.push(at);
    words.push({ key, text, ...at, rings, ink: inkFor(at), hidden: onTerritory(project.grid, at) });
  };
  if (project.showTitle && project.name.trim()) {
    add("title", project.name.trim(), TITLE_SIZE, project.titleAt, (w, h) => {
      for (let y = 14; y + h < height; y += 10) for (const x of [16, (width - w) / 2, width - w - 16]) {
        const at = { x: Math.round(x), y, w, h };
        if (free(at, 6) && oneGround(at)) return at;
      }
      return null;
    });
  }
  if (project.showNames) for (const b of project.bonuses) {
    const box = boxes.get(b.id);
    if (!box || !b.name.trim()) continue;
    add(b.id, b.name.trim(), NAME_SIZE, b.nameAt, (w, h) => {
      const x = box.x + BOX / 2, y = box.y + BOX / 2;
      const names = words.filter((word) => word.key !== "title");
      const coast = b.ids.flatMap((id) => (shape.outlines.get(id) ?? []).flat());
      const away = (at) => coast.reduce((m, [px, py]) => Math.min(m, distance(at, { x: px, y: py, w: 0, h: 0 })), Infinity);
      let anywhere = null, apart = null, beside = null;
      const nearOwn = spiral(x, y, 6, 200, (cx, cy) => {
        const at = { x: cx - w / 2, y: cy - h / 2, w, h };
        if (!free(at) || !oneGround(at)) return false;
        const gap = away(at);
        if (gap > NAME_REACH) return false;
        anywhere ??= [cx, cy];
        if (names.some((n) => overlaps(n, at, NAME_SIZE))) return false;
        apart ??= [cx, cy];
        if (gap < NAME_SIZE) beside ??= [cx, cy];
        return gap < NAME_SIZE && [...boxes.values()].every((o) => o === box || distance(at, o) > distance(at, box));
      });
      const p = nearOwn ?? beside ?? apart ?? anywhere;
      return p && { x: p[0] - w / 2, y: p[1] - h / 2, w, h };
    });
  }
  return { words, missing };
}

export const shift = (rings, dx, dy) => rings.map((ring) => ring.map(([x, y]) => [r1(x + dx), r1(y + dy)]));

export function inkOn(color) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 140 ? "#1f2937" : "#f3f4f6";
}

export function toSvg(project, shape, boxes, words) {
  const [width, height] = project.size;
  const out = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    `<rect x="0" y="0" width="${width}" height="${height}" fill="${project.sea}"/>`,
  ];
  for (const [value, color] of [[LAND, project.land], [WASTE, project.waste]]) {
    if (shape.outlines.has(value)) out.push(`<path d="${pathOf(shape.outlines.get(value))}" fill="${color}" fill-rule="evenodd"/>`);
  }
  for (const { points, pass } of connectionLines(project, shape)) {
    out.push(`<path d="M${points.map((p) => p.join(" ")).join("L")}" fill="none" stroke="${LINE}" stroke-width="${pass ? PASS_WIDTH : 2}" stroke-linejoin="round"/>`);
  }
  for (const w of words) out.push(`<path d="${pathOf(shift(w.rings, w.x, w.y))}" fill="${w.ink}" fill-rule="evenodd"/>`);
  for (const id of shape.ids) {
    out.push(`<path id="Territory_${id}" d="${pathOf(shape.outlines.get(id))}" fill="#d9d9d6" fill-rule="evenodd" stroke="#000000" stroke-width="1" stroke-linejoin="round"/>`);
  }
  const used = new Set();
  for (const b of project.bonuses) {
    const at = boxes.get(b.id), name = linkName(b.name);
    if (!at || !name || used.has(name)) continue;
    used.add(name);
    out.push(`<rect id="BonusLink_${xml(name)}" x="${r1(at.x)}" y="${r1(at.y)}" width="${BOX}" height="${BOX}" fill="${b.color}"/>`);
  }
  out.push("</svg>");
  return out.join("\n") + "\n";
}

export function toDetails(project, shape) {
  const commands = [];
  for (const id of shape.ids) {
    const c = shape.spots.get(id);
    commands.push({ command: "setTerritoryName", id, name: nameOf(project, id) });
    commands.push({ command: "setTerritoryCenterPoint", id, x: String(c.x), y: String(c.y) });
  }
  const next = nextTo(project, shape);
  for (const id of shape.ids) for (const n of [...next.get(id)].sort((a, b) => a - b)) {
    if (n > id) commands.push({ command: "addTerritoryConnection", id1: id, id2: n, wrap: "Normal" });
  }
  const used = new Set();
  for (const b of project.bonuses) {
    const name = b.name.trim();
    if (!name || !b.ids.length || used.has(name)) continue;
    used.add(name);
    commands.push({ command: "addBonus", name, armies: b.value, color: b.color });
    for (const id of b.ids) commands.push({ command: "addTerritoryToBonus", id, bonusName: name });
  }
  return { format: "wl-tools-map", version: 1, name: project.name, commands };
}
