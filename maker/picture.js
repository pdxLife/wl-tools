import { CELL, LAND, SEA, createGrid, eachNear, encode, isTerritory, patches } from "./grid.js";
import { distances } from "./land.js";
import { LAKE } from "./world.js";

const MOST_COLOURS = 60, MOST_AREAS = 4000;
const GAP = 0, WATER = 1, LINE = 2, GROUND = 3;

const linear = Float32Array.from({ length: 256 }, (_, v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
const bend = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);

// In this colour space, distances match how different two colours look.
export function lab([r, g, b]) {
  const [R, G, B] = [linear[r], linear[g], linear[b]];
  const x = bend((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.9505), y = bend(0.2126 * R + 0.7152 * G + 0.0722 * B), z = bend((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.089);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const nearestTo = (colour, list, by = apart) => list.reduce((d, c) => Math.min(d, by(colour, c)), Infinity);

// Narrow canals in a scan mix with what's beside them, which dulls their blue but keeps its hue. So a duller or darker
// version of the water counts as closer than it looks.
function asWater(colour, water) {
  const [l, a, b] = water, strong = Math.hypot(a, b);
  if (strong < 8) return apart(colour, water);
  const share = Math.min(1, Math.max(0.4, (colour[1] * a + colour[2] * b) / strong ** 2));
  return Math.hypot((colour[0] - l) * 0.4, colour[1] - a * share, colour[2] - b * share) + (1 - share) * 10;
}

const keyOf = (r, g, b) => ((r >> 2) << 12) | ((g >> 2) << 6) | (b >> 2);
const colourOf = (key) => [key >> 12, (key >> 6) & 63, key & 63].map((v) => (v << 2) + 2);

// What each cell shows. A cell is a line if any of its pixels is, so thin lines don't break up.
function kinds({ w, h, data }, { water, lines, similar }) {
  const cw = w / CELL, ch = h / CELL, known = new Uint8Array(1 << 18), out = new Uint8Array(cw * ch);
  const wet = water.map(lab), drawn = lines.map(lab);
  const kind = (key) => {
    const c = lab(colourOf(key)), a = nearestTo(c, wet, asWater), b = nearestTo(c, drawn);
    return Math.min(a, b) > similar ? GROUND : a <= b ? WATER : LINE;
  };
  for (let y = 0, i = 0; y < ch; y++) for (let x = 0; x < cw; x++, i++) {
    let wets = 0, line = 0;
    for (let v = 0; v < CELL; v++) for (let u = 0; u < CELL; u++) {
      const at = ((y * CELL + v) * w + x * CELL + u) * 4, key = keyOf(data[at], data[at + 1], data[at + 2]);
      const k = (known[key] ||= kind(key));
      if (k === WATER) wets++;
      else if (k === LINE) line++;
    }
    out[i] = wets * 2 >= CELL * CELL ? WATER : line ? LINE : GROUND;
  }
  return out;
}

// The colour someone pointed at: the one most like the others around it, so a speck in a scan doesn't count.
export function colourAt({ w, h, data }, x, y, reach = 2) {
  const near = [];
  for (let v = Math.max(0, y - reach); v <= Math.min(h - 1, y + reach); v++) for (let u = Math.max(0, x - reach); u <= Math.min(w - 1, x + reach); u++) near.push([...data.slice((v * w + u) * 4, (v * w + u) * 4 + 3)]);
  const labs = near.map(lab), far = labs.map((a) => labs.reduce((s, b) => s + Math.min(30, apart(a, b)), 0));
  return near[far.indexOf(Math.min(...far))];
}

// The picture's main colours, the most common first. Returns each cell's colour, or 0 where it's like none of them.
function colours({ w, h, data }, kind, similar) {
  const cw = w / CELL, keys = new Int32Array(kind.length).fill(-1), counts = new Map();
  let total = 0;
  for (let i = 0; i < kind.length; i++) {
    if (kind[i] !== GROUND) continue;
    const x = (i % cw) * CELL, y = Math.floor(i / cw) * CELL, sum = [0, 0, 0];
    for (let v = 0; v < CELL; v++) for (let u = 0; u < CELL; u++) for (let c = 0; c < 3; c++) sum[c] += data[((y + v) * w + x + u) * 4 + c];
    keys[i] = keyOf(...sum.map((s) => s / (CELL * CELL)));
    counts.set(keys[i], (counts.get(keys[i]) ?? 0) + 1);
    total++;
  }
  let left = [...counts].map(([key, n]) => ({ key, n, c: lab(colourOf(key)) })).sort((a, b) => b.n - a.n);
  const all = left, main = [];
  while (left.length && main.length < MOST_COLOURS) {
    const { c } = left[0];
    let n = 0;
    left = left.filter((o) => apart(o.c, c) > similar || ((n += o.n), false));
    if (n > total * 0.001) main.push(c);
  }
  const to = new Map(all.map(({ key, c }) => {
    let best = 0, d = similar * 1.5;
    main.forEach((m, k) => apart(m, c) < d && ((d = apart(m, c)), (best = k + 1)));
    return [key, best];
  }));
  return Uint16Array.from(keys, (key) => (key < 0 ? 0 : to.get(key)));
}

function frame(w, patch) {
  let x0 = Infinity, x1 = -1, y0 = Infinity, y1 = -1;
  for (const i of patch) {
    const x = i % w, y = (i - x) / w;
    x0 = Math.min(x0, x), x1 = Math.max(x1, x), y0 = Math.min(y0, y), y1 = Math.max(y1, y);
  }
  return Math.max(x1 - x0, y1 - y0) + 1;
}

// The cells of a mask that are further than the given distance from its edge, and those close to them.
function thick(part, mask, reach) {
  const inside = distances(part, mask.map((v) => (v ? 0 : 1)));
  const core = Uint8Array.from(inside, (d) => (d > reach ? 1 : 0));
  const near = distances(part, core);
  return mask.map((v, i) => (v && near[i] <= reach * 1.5 + 1 ? 1 : 0));
}

// Bridges, labels and a poor scan break a canal into dashes. Dashes close to each other are joined if together they're
// long enough for a canal, and anything else that small isn't water.
function joinDashes(part, wet, marks) {
  const reach = marks / 4 + 0.5, near = distances(part, wet);
  const wide = Uint8Array.from(near, (d) => (d <= reach ? 1 : 0));
  const inside = distances(part, wide.map((v) => 1 - v));
  for (const p of patches({ ...part, cells: wide }, (v) => v === 1).list) {
    const own = p.cells.filter((i) => wet[i]);
    const keep = own.length >= marks * marks || frame(part.w, own) >= marks * 2;
    for (const i of p.cells) wet[i] = keep && (wet[i] || inside[i] > reach) ? 1 : 0;
  }
}

function clearWater(part, kind, marks) {
  const wet = kind.map((k) => (k === WATER ? 1 : 0));
  const list = () => patches({ ...part, cells: wet }).list;
  joinDashes(part, wet, marks);
  const wide = thick(part, wet.map((v) => 1 - v), marks / 4);
  for (let i = 0; i < wet.length; i++) if (!wide[i]) wet[i] = 1;
  for (const p of list()) if (!p.value && frame(part.w, p.cells) < marks * 1.5) for (const i of p.cells) wet[i] = 1;
  return wet;
}

function grow(part, area, open) {
  let edge = [...area.keys()].filter((i) => area[i]);
  while (edge.length) {
    const next = [];
    for (const i of edge) eachNear(part, i, (j) => {
      if (!area[j] && open(j, i)) (area[j] = area[i]), next.push(j);
    });
    edge = next;
  }
}

// Finds the areas in a picture of w by h pixels. `shows` is "colours", "lines" or "land"; `water` and `lines` hold the
// colours someone pointed at; `narrow` and `marks` are widths in pixels. The result has a number for each area, or SEA.
export function findAreas(pixels, { shows, water = [], lines = [], similar = 15, narrow = 8, marks = 16 }) {
  const part = { w: pixels.w / CELL, h: pixels.h / CELL }, size = Math.max(1, marks / CELL);
  const kind = kinds(pixels, { water, lines: shows === "lines" ? lines : [], similar });
  if (water.length) {
    const wet = clearWater(part, kind, size), wide = narrow ? thick(part, wet, narrow / CELL / 2 + 0.5) : wet;
    for (let i = 0; i < kind.length; i++) kind[i] = wide[i] ? WATER : wet[i] ? GAP : kind[i] === WATER ? GROUND : kind[i];
  }
  for (const p of patches({ ...part, cells: kind }, (k) => k === LINE).list) {
    const to = frame(part.w, p.cells) < size * 1.5 ? GROUND : GAP;
    for (const i of p.cells) kind[i] = to;
  }
  const colour = shows === "colours" ? colours(pixels, kind, similar) : Uint16Array.from(kind, (k) => (k === GROUND ? 1 : 0));

  const reach = size / 4;
  const edge = Uint8Array.from(colour, (c, i) => {
    let own = c > 0;
    if (own) eachNear(part, i, (j) => (own &&= colour[j] === c || (kind[j] === WATER)));
    return own ? 0 : 1;
  });
  const inside = distances(part, edge);
  const core = { ...part, cells: colour.map((c, i) => (c && (inside[i] >= reach) && !edge[i] ? c : 0)) };
  const area = new Uint16Array(kind.length);
  const found = patches(core, (c) => c > 0).list.sort((a, b) => b.cells.length - a.cells.length).slice(0, 60000);
  found.forEach((p, k) => p.cells.forEach((i) => (area[i] = k + 1)));
  grow(part, area, (j, i) => colour[j] === colour[i]);

  const sizes = new Uint32Array(found.length + 1);
  for (const a of area) sizes[a]++;
  const kept = [...sizes.keys()].slice(1).filter((a) => sizes[a] >= size * size).sort((a, b) => sizes[b] - sizes[a]).slice(0, MOST_AREAS);
  const to = new Uint16Array(found.length + 1);
  kept.forEach((a, k) => (to[a] = k + 1));
  for (let i = 0; i < area.length; i++) area[i] = to[area[i]];
  grow(part, area, (j) => kind[j] !== WATER);
  return { ...part, cells: area, count: kept.length };
}

// The areas as something fromWorld can make a map of. Each piece of land is a country of its own, so that areas on two
// sides of the water are never joined. Areas left out become unused land, or sea if they touch no
// other area, as a legend printed on the water does.
export function planWorld(found, without = new Set()) {
  const grid = createGrid(found.w * CELL, found.h * CELL);
  grid.cells = found.cells.map((v) => (without.has(v) ? LAND : v));
  for (const { cells } of patches(grid, (v) => v === LAND).list) {
    let beside = false;
    for (const i of cells) eachNear(grid, i, (j) => (beside ||= isTerritory(grid.cells[j])));
    if (!beside) for (const i of cells) grid.cells[i] = SEA;
  }
  const home = new Map(), whole = { ...grid, cells: grid.cells.map((v) => (isTerritory(v) ? 1 : 0)) };
  const lands = patches(whole, (v) => v === 1).list;
  const numbers = new Map(), regions = [];
  lands.forEach((land, k) => {
    for (const i of land.cells) {
      const key = grid.cells[i];
      if (!home.has(key)) home.set(key, k);
      if (!numbers.has(key)) numbers.set(key, regions.push([`Area ${regions.length + 1}`, home.get(key)]));
      grid.cells[i] = numbers.get(key);
    }
  });
  if (!regions.length) throw new Error(found.count ? "Keep at least one area." : "No areas found. Try other colours or move the sliders.");
  // Without this, water cut off by a bridge would be filled in as a hole.
  for (const { cells } of patches(grid, (v) => v === SEA).list) {
    if (!cells.some((i) => i < grid.w || i >= grid.w * (grid.h - 1) || i % grid.w === 0 || i % grid.w === grid.w - 1)) for (const i of cells) grid.cells[i] = LAKE;
  }
  return {
    title: "", nameless: true, width: found.w * CELL, height: found.h * CELL, countries: lands.map((_, k) => `Part ${k + 1}`), regions,
    cells: encode(grid.cells), ranges: encode(new Uint16Array(grid.cells.length)),
  };
}
