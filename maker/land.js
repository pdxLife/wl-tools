import { LAND, SEA, census, divide, eachNear, isTerritory, noise, patchAt, patches } from "./grid.js";

const FAR = 1e6;

export function distances({ w, h }, from) {
  const away = Float32Array.from(from, (v) => (v ? 0 : FAR));
  const pass = (start, step, side) => {
    for (let i = start; i >= 0 && i < away.length; i += step) {
      const x = i % w, y = (i - x) / w;
      const near = (dx, dy, c) => {
        if (x + dx >= 0 && x + dx < w && y + dy >= 0 && y + dy < h) away[i] = Math.min(away[i], away[i + dy * w + dx] + c);
      };
      near(side, 0, 1), near(0, side, 1), near(-1, side, 1.414), near(1, side, 1.414);
    }
  };
  pass(0, 1, -1);
  pass(away.length - 1, -1, 1);
  return away;
}

function rough({ w, h }, size, rand) {
  const layers = [[1, 1], [0.45, 0.6], [0.2, 0.3]].map(([part, weight]) => [noise(w, h, rand, Math.max(3, size * part)), weight]);
  return (x, y) => layers.reduce((s, [layer, weight]) => s + (layer(x, y) - 0.5) * 2 * weight, 0) / 1.3;
}

// Works on a copy of the area around the cells, since maps are large and most strokes are small.
function around({ w, h, cells }, inside, margin) {
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let i = 0; i < cells.length; i++) if (inside(i)) {
    const x = i % w, y = (i - x) / w;
    x0 = Math.min(x0, x), x1 = Math.max(x1, x), y0 = Math.min(y0, y), y1 = Math.max(y1, y);
  }
  if (x1 < 0) return null;
  x0 = Math.max(0, x0 - margin), y0 = Math.max(0, y0 - margin), x1 = Math.min(w - 1, x1 + margin), y1 = Math.min(h - 1, y1 + margin);
  const part = { w: x1 - x0 + 1, h: y1 - y0 + 1 };
  return { part, at: (k) => (y0 + Math.floor(k / part.w)) * w + x0 + (k % part.w), size: part.w * part.h };
}

// Gives what was just drawn a coast with bays and headlands. New sea never reaches past what was drawn, so it can't eat
// into territories nobody touched.
export function naturalCoast(grid, before, rand) {
  const { cells } = grid;
  const drawn = (i) => cells[i] !== before[i];
  const area = around(grid, drawn, 40);
  if (!area) return;
  const { part, at, size } = area;
  const mask = Uint8Array.from({ length: size }, (_, k) => drawn(at(k)));
  const value = cells[at(mask.indexOf(1))], land = value !== SEA;
  const inward = distances(part, Uint8Array.from(mask, (m, k) => !m && (cells[at(k)] === SEA) === land));
  let deepest = 0;
  for (let k = 0; k < size; k++) if (mask[k] && inward[k] < FAR) deepest = Math.max(deepest, inward[k]);
  if (deepest < 3) return;
  const outward = distances(part, mask), reach = Math.min(26, deepest * 0.6);
  const wave = rough(part, Math.max(7, Math.min(60, deepest * 1.6)), rand);
  const made = new Uint8Array(size);
  for (let k = 0; k < size; k++) {
    if (!mask[k] && (!land || outward[k] > reach || cells[at(k)] !== SEA)) continue;
    const depth = mask[k] ? inward[k] - 0.5 : 0.5 - outward[k];
    if (depth + reach * (wave(k % part.w, Math.floor(k / part.w)) - (land ? 0 : 0.4)) > 0) made[k] = 1;
  }
  for (let k = 0; k < size; k++) if (mask[k] || made[k]) cells[at(k)] = made[k] ? value : before[at(k)];
  const shape = { ...part, cells: Uint16Array.from({ length: size }, (_, k) => cells[at(k)]) };
  const least = Math.max(12, mask.reduce((s, m) => s + m, 0) * 0.04);
  for (const { value: v, cells: patch } of patches(shape).list) {
    if (patch.length >= least) continue;
    if (land && v === SEA) {
      let own = true, open = false;
      for (const k of patch) {
        const x = k % part.w;
        if (!x || x === part.w - 1 || k < part.w || k >= size - part.w) open = true;
        eachNear(part, k, (j) => (own &&= shape.cells[j] === SEA || made[j] === 1));
      }
      if (own && !open) for (const k of patch) cells[at(k)] = LAND;
    } else if (land && v === LAND && patch.every((k) => made[k])) for (const k of patch) cells[at(k)] = SEA;
    else if (!land) for (const k of patch) if (mask[k]) cells[at(k)] = SEA;
  }
}

// An island of about the given radius around a point, or further in at the map's edge, with a strait to any land nearby.
// Returns its cells.
export function addIsland(grid, [px, py], radius, rand) {
  const { w, h, cells } = grid;
  const inward = (v, length) => Math.min(Math.max(v, Math.min(length / 2, radius * 1.2 + 4)), Math.max(length / 2, length - radius * 1.2 - 4));
  const cx = inward(px, w), cy = inward(py, h);
  const area = around(grid, (i) => Math.hypot((i % w) - cx, Math.floor(i / w) - cy) < radius * 1.7, 6);
  if (!area) return [];
  const { part, at, size } = area;
  const away = distances(part, Uint8Array.from({ length: size }, (_, k) => cells[at(k)] !== SEA));
  const turn = rand() * Math.PI, long = 1 + rand() * 0.45, cos = Math.cos(turn), sin = Math.sin(turn);
  const wave = rough(part, Math.max(5, radius * 0.9), rand);
  const heights = [];
  for (let k = 0; k < size; k++) {
    const i = at(k), x = i % w, y = Math.floor(i / w);
    const margin = Math.min(x, y, w - 1 - x, h - 1 - y);
    const u = ((x - cx) * cos + (y - cy) * sin) / long, v = ((y - cy) * cos - (x - cx) * sin) * long;
    const shore = Math.max(0, 1 - margin / (radius * 0.35)) * 0.5;
    heights.push([0.75 * wave(k % part.w, Math.floor(k / part.w)) - Math.hypot(u, v) / radius - shore, k, away[k] >= 5 && margin >= 4]);
  }
  heights.sort((a, b) => b[0] - a[0]);
  const shape = { ...part, cells: new Uint16Array(size) };
  for (const [, k, fits] of heights.slice(0, Math.round(Math.PI * radius * radius))) if (fits) shape.cells[k] = LAND;
  const { list } = patches(shape);
  const main = list.filter((p) => p.value === LAND).sort((a, b) => b.cells.length - a.cells.length)[0];
  if (!main) return [];
  const own = new Set(main.cells);
  for (const p of list) if (p.value === SEA && p.cells.length < main.cells.length * 0.03 && p.cells.every((k) => cells[at(k)] === SEA)) p.cells.forEach((k) => own.add(k));
  const made = [...own].map(at);
  for (const i of made) cells[i] = LAND;
  return made;
}

function typicalSize(grid) {
  const sizes = [...census(grid).area].map(([, n]) => n).sort((a, b) => a - b);
  return Math.max(450, sizes.length ? sizes[sizes.length >> 1] : grid.cells.length * 0.0045);
}

const divideBy = (grid, piece, typical, newId, rand) => divide(grid, piece, Math.min(300, Math.max(1, Math.round(piece.length / typical))), newId, rand);

// Divides one piece of unused land into territories about as large as the map's others.
export function divideLand(grid, start, newId, rand) {
  return divideBy(grid, patchAt(grid, start), typicalSize(grid), newId, rand);
}

// Divides only the unused land that was sea before. A strip too small for a territory goes to the one it touches most.
export function divideDrawn(grid, before, newId, rand) {
  const { w, h, cells } = grid;
  const typical = typicalSize(grid), made = [];
  const drawn = { w, h, cells: Uint16Array.from(cells, (v, i) => (v === LAND && before[i] === SEA ? 1 : 0)) };
  for (const { cells: piece } of patches(drawn, (v) => v === 1).list) {
    const votes = new Map();
    let joined = false;
    if (piece.length < typical * 0.4) for (const i of piece) eachNear(grid, i, (j) => {
      if (drawn.cells[j] || cells[j] === SEA) return;
      joined = true;
      if (isTerritory(cells[j])) votes.set(cells[j], (votes.get(cells[j]) ?? 0) + 1);
    });
    if (votes.size) {
      const [to] = [...votes].reduce((a, b) => (b[1] > a[1] ? b : a));
      for (const i of piece) cells[i] = to;
    } else if (!joined) made.push(...divideBy(grid, piece, typical, newId, rand));
  }
  return made;
}
