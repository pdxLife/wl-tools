import { nearest } from "../planner/links.js";
import { neighbours } from "./bonuses.js";
import { hops } from "./generate.js";
import { CELL, WASTE, createGrid, eachNear, isTerritory, lineCells, noise, patches } from "./grid.js";
import { fillRings } from "./world.js";

function depths(cells, w, h) {
  const d = new Float32Array(cells.length);
  const pass = (i, steps) => {
    if (!cells[i]) return;
    const x = i % w, y = (i - x) / w;
    let m = d[i] || Infinity;
    for (const [dx, dy, s] of steps) m = Math.min(m, x + dx < 0 || x + dx >= w || y + dy < 0 || y + dy >= h ? Infinity : d[i + dy * w + dx] + s);
    d[i] = m === Infinity ? 1e4 : m;
  };
  for (let i = 0; i < cells.length; i++) pass(i, [[-1, 0, 1], [0, -1, 1], [-1, -1, 1.4], [1, -1, 1.4]]);
  for (let i = cells.length - 1; i >= 0; i--) pass(i, [[1, 0, 1], [0, 1, 1], [1, 1, 1.4], [-1, 1, 1.4]]);
  return d;
}

// The cheapest way from a cell to the farthest one, over the given cells.
function longest(start, inside, w, cost) {
  const far = new Map([[start, 0]]), from = new Map(), buckets = [[start]];
  let last = start;
  for (let b = 0; b < buckets.length; b++) for (const i of buckets[b] ?? []) {
    if (Math.floor(far.get(i)) !== b) continue;
    last = i;
    const x = i % w;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const j = i + dy * w + dx;
      if ((!dx && !dy) || x + dx < 0 || x + dx >= w || !inside[j]) continue;
      const c = far.get(i) + Math.max(1, (dx && dy ? 1.4 : 1) * cost(j));
      if (c >= (far.get(j) ?? Infinity)) continue;
      far.set(j, c);
      from.set(j, i);
      (buckets[Math.floor(c)] ??= []).push(j);
    }
  }
  const path = [last];
  while (from.has(path.at(-1))) path.push(from.get(path.at(-1)));
  return path;
}

// Whole ranges and deserts would swallow the countries in them, so each becomes a wall along the middle of its area.
// Returns which wasteland each cell belongs to, counted from 1, and the lines along the middle of the walls.
export function raiseWalls(grid, areas, typical, rand) {
  const { w, h, cells } = grid;
  const marks = new Uint8Array(cells.length), middle = new Uint8Array(cells.length);
  areas.forEach(({ outlines, mask: drawn }, k) => {
    for (const outline of outlines ?? [null]) {
      const mask = { ...createGrid(0, 0), w, h, cells: drawn ?? new Uint16Array(cells.length) };
      if (outline) fillRings(mask, [outline], 1);
      const parts = patches(mask, (v) => v === 1).list.sort((a, b) => b.cells.length - a.cells.length);
      const deep = depths(mask.cells, w, h);
      for (const { cells: part } of parts.filter((p) => p.cells.length > parts[0].cells.length * 0.2)) {
        const most = part.reduce((m, i) => Math.max(m, deep[i]), 0);
        const end = longest(part[0], mask.cells, w, () => 1)[0];
        const path = longest(end, mask.cells, w, (i) => 1 + 6 * (1 - deep[i] / most) ** 2);
        const half = Math.min(Math.max(4, Math.sqrt(typical) * 0.3), Math.max(3, (part.length / path.length) * 0.2));
        const wobble = noise(w, h, rand, Math.max(4, half * 2));
        path.forEach((i) => {
          middle[i] = 1;
          const x = i % w, y = Math.floor(i / w), r = Math.max(2.5, half * (0.65 + 0.7 * wobble(x, y)));
          for (let v = Math.max(0, Math.ceil(y - r)); v <= Math.min(h - 1, y + r); v++) for (let u = Math.max(0, Math.ceil(x - r)); u <= Math.min(w - 1, x + r); u++) {
            const j = v * w + u;
            if (isTerritory(cells[j]) && Math.hypot(u - x, v - y) <= r) (cells[j] = WASTE), (marks[j] = k + 1);
          }
        });
      }
    }
  });
  return { marks, middle };
}

export function besideWaste(grid) {
  const found = new Set();
  grid.cells.forEach((v, i) => v === WASTE && eachNear(grid, i, (j) => isTerritory(grid.cells[j]) && found.add(grid.cells[j])));
  return found;
}

// What a wall cuts off becomes a territory of its own, or part of the wasteland if it's small.
export function settleSides(grid, land, before, typical) {
  const { cells } = grid;
  const count = () => {
    const sums = new Map();
    for (const v of cells) if (isTerritory(v)) sums.set(land.get(v).country, (sums.get(land.get(v).country) ?? 0) + 1);
    return sums;
  };
  const left = count();
  for (let i = 0; i < cells.length; i++) if (isTerritory(cells[i])) {
    const { country } = land.get(cells[i]);
    if (left.get(country) < before.get(country) * 0.25) cells[i] = WASTE;
  }
  const seen = new Set();
  let top = Math.max(...land.keys());
  for (const { value: id, cells: piece } of patches(grid, isTerritory).list.sort((a, b) => b.cells.length - a.cells.length)) {
    let beside = false;
    for (const i of piece) eachNear(grid, i, (j) => (beside ||= cells[j] === WASTE));
    const first = !seen.has(id);
    seen.add(id);
    if (!beside || (first && piece.length >= typical * 0.1)) continue;
    let to = WASTE;
    if (piece.length >= typical * 0.3) {
      to = ++top;
      land.set(id, { ...land.get(id), from: id });
      land.set(to, { ...land.get(id) });
    }
    for (const i of piece) cells[i] = to;
  }
}

// One connection over each wasteland that has a pass: a short one, between territories on opposite sides that are far
// apart by any other way, or at least don't touch.
export function findPasses(grid, shape, { marks, middle }, areas) {
  const { cells } = grid;
  const next = neighbours(shape.ids, shape.touching, []);
  const chosen = [];
  areas.forEach(({ pass }, k) => {
    if (!pass) return;
    const beside = new Set();
    marks.forEach((m, i) => m === k + 1 && cells[i] === WASTE && eachNear(grid, i, (j) => isTerritory(cells[j]) && beside.add(cells[j])));
    const found = [], ids = [...beside];
    ids.forEach((a, n) => {
      for (const b of ids.slice(n + 1)) {
        if (next.get(a).has(b)) continue;
        const line = nearest(shape.outlines.get(a).flat(), shape.outlines.get(b).flat());
        const under = [...lineCells(grid, [line.from, line.to].map((p) => p.map((v) => v / CELL)))].filter((i) => cells[i] !== a && cells[i] !== b);
        if (!under.length || under.some((i) => cells[i] !== WASTE)) continue;
        let across = false;
        for (const i of under) eachNear(grid, i, (j) => (across ||= middle[i] || middle[j]));
        const way = hops(next, a, b, 12);
        if (across || way > 2) found.push({ a, b, way, across, ...line });
      }
    });
    if (!found.length) return;
    const facing = found.some((f) => f.across) ? found.filter((f) => f.across) : found;
    const most = Math.max(...facing.map((f) => f.way));
    const wall = [...marks.keys()].filter((i) => marks[i] === k + 1);
    const x = wall.reduce((s, i) => s + (i % grid.w), 0) / wall.length * CELL, y = wall.reduce((s, i) => s + Math.floor(i / grid.w), 0) / wall.length * CELL;
    const score = (f) => f.gap + Math.hypot((f.from[0] + f.to[0]) / 2 - x, (f.from[1] + f.to[1]) / 2 - y) * 0.3;
    const best = facing.filter((f) => f.way >= Math.min(12, most * 0.7)).sort((p, q) => score(p) - score(q))[0];
    chosen.push(best);
    next.get(best.a).add(best.b);
    next.get(best.b).add(best.a);
  });
  return chosen;
}

// Wastelands that should have a pass and got none, because no two territories facing each other over them are apart.
export function withoutPass(grid, shape, { marks }, areas, links) {
  const crossed = new Set();
  for (const [a, b] of links) {
    const { from, to } = nearest(shape.outlines.get(a).flat(), shape.outlines.get(b).flat());
    for (const i of lineCells(grid, [from, to].map((p) => p.map((v) => v / CELL)))) if (grid.cells[i] === WASTE) crossed.add(marks[i]);
  }
  const built = new Set(marks);
  return areas.filter(({ pass }, k) => pass && built.has(k + 1) && !crossed.has(k + 1)).map(({ name }) => name);
}
