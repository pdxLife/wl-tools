import { CELL, LAND, createGrid, encode, patches } from "./grid.js";
import { LAKE, fillRings } from "./world.js";

const COAST = 20, PEAKS = 70;
const wrong = (what) => new Error(`${what} On Azgaar's page, choose Export, then Full under "Export to JSON".`);
const even = (v, most) => 2 * Math.round(Math.min(most, v) / 2);
const title = (v, spare) => (typeof v === "string" && v.trim() ? v.trim().slice(0, 80) : spare);

export function parseWorld(text) {
  try {
    return JSON.parse(text);
  } catch {
    throw wrong("This isn't Azgaar's JSON file.");
  }
}

// Countries are left out by their place in the list this gives without leaving any out.
export function readWorld(data, size, without = new Set()) {
  const { pack, info } = data ?? {};
  if (!pack || ![pack.cells, pack.vertices, pack.features, pack.states, pack.provinces].every(Array.isArray)) throw wrong("This file doesn't hold a whole Azgaar world.");
  const corners = new Map(pack.vertices.map((v) => [v?.i, v?.p]));
  const byId = (list) => new Map(list.filter((x) => x?.i && !x.removed).map((x) => [x.i, x]));
  const states = byId(pack.states), provinces = byId(pack.provinces), features = byId(pack.features);

  const seen = new Set(pack.cells.filter((c) => c?.h >= COAST && states.has(c.state)).map((c) => c.state));
  [...seen].forEach((id, k) => without.has(k) && states.delete(id));
  if (seen.size && [...seen].every((id) => !states.has(id))) throw new Error("Keep at least one country.");
  const outlines = new Map();
  let west = Infinity, north = Infinity, east = -Infinity, south = -Infinity;
  for (const c of pack.cells) {
    const ring = Array.isArray(c?.v) ? c.v.map((v) => corners.get(v)) : [];
    if (ring.length < 3 || !ring.every((p) => Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]))) throw wrong("Some of the land in this file is damaged.");
    outlines.set(c, ring);
    if (c.h < COAST || !states.has(c.state)) continue;
    for (const [x, y] of ring) (west = Math.min(west, x)), (north = Math.min(north, y)), (east = Math.max(east, x)), (south = Math.max(south, y));
  }
  if (west === Infinity) throw new Error("This world has no countries. Add some on Azgaar's page, then export it again.");

  // Land cut off by the edge of Azgaar's map stays at the edge here too, instead of ending in a straight coast.
  const margin = Math.max(east - west, south - north) * 0.05;
  const [right, bottom] = [info?.width, info?.height].map((v) => (v > 0 ? v : Infinity));
  west = Math.max(Math.min(0, west), west - margin), north = Math.max(Math.min(0, north), north - margin);
  east = Math.min(Math.max(right, east), east + margin), south = Math.min(Math.max(bottom, south), south + margin);
  const ratio = Math.min(2.2, Math.max(0.6, (east - west) / (south - north)));
  const width = even(Math.sqrt(size * ratio), 3500), height = even(Math.sqrt(size / ratio), 2500);
  const scale = Math.max(1e-6, Math.min(width / (east - west), height / (south - north))) / CELL;
  const left = width / CELL / 2 - ((west + east) / 2) * scale, top = height / CELL / 2 - ((north + south) / 2) * scale;

  const grid = createGrid(width, height), high = createGrid(width, height);
  const regions = [], numbers = new Map(), countries = [], places = new Map();
  for (const [c, ring] of outlines) {
    const lake = c.h < COAST && features.get(c.f)?.type === "lake";
    if (c.h < COAST && !lake) continue;
    const shape = [ring.map(([x, y]) => [x * scale + left, y * scale + top])];
    if (lake || !states.has(c.state)) {
      fillRings(grid, shape, lake ? LAKE : LAND);
      continue;
    }
    if (!places.has(c.state)) places.set(c.state, countries.push(title(states.get(c.state).name, `Country ${countries.length + 1}`)) - 1);
    const country = places.get(c.state), key = `${c.state} ${provinces.has(c.province) ? c.province : 0}`;
    if (!numbers.has(key)) numbers.set(key, regions.push([title(provinces.get(c.province)?.name, countries[country]), country]));
    fillRings(grid, shape, numbers.get(key));
    if (c.h >= PEAKS) fillRings(high, shape, 1);
  }
  if (regions.length > 5000) throw new Error("This world has too many provinces. Make one with fewer on Azgaar's page.");
  return { title: title(info?.mapName, ""), width, height, countries, regions, cells: encode(grid.cells), ranges: encode(ranges(high)) };
}

// Peaks a few steps apart are one range. Lone ones aren't worth a wall.
function ranges(high) {
  const { w, h, cells } = high, reach = Math.max(3, Math.round(Math.sqrt(w * h) / 90));
  const near = createGrid(w * CELL, h * CELL);
  cells.forEach((v, i) => {
    if (!v) return;
    const x = i % w, y = (i - x) / w;
    if (x && x < w - 1 && y && y < h - 1 && cells[i - 1] && cells[i + 1] && cells[i - w] && cells[i + w]) return;
    for (let u = Math.max(0, y - reach); u <= Math.min(h - 1, y + reach); u++) near.cells.fill(1, u * w + Math.max(0, x - reach), u * w + Math.min(w - 1, x + reach) + 1);
  });
  cells.forEach((v, i) => v && (near.cells[i] = 1));
  const found = new Uint16Array(cells.length);
  patches(near, (v) => v === 1).list.filter((p) => p.cells.length > cells.length * 0.002).sort((a, b) => b.cells.length - a.cells.length).slice(0, 20).forEach((p, k) => {
    for (const i of p.cells) found[i] = k + 1;
  });
  return found;
}
