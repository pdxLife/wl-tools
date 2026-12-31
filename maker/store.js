import { LAND, SEA, createGrid, decode, encode, isTerritory } from "./grid.js";
import { MOST_BEND, linkKey } from "./export.js";
import { LAKE } from "./world.js";

const FORMAT = "wl-tools-map-project";
export const LIMITS = { width: [200, 3500], height: [200, 2500] };

// The map size with a picture's proportions and about the given area.
export function fitSize(w, h, area) {
  const k = Math.sqrt(area / (w * h));
  return [[w, LIMITS.width], [h, LIMITS.height]].map(([v, [min, max]]) => 2 * Math.round(Math.min(max, Math.max(min, v * k)) / 2));
}

export function newProject({ name = "", width = 1200, height = 900 } = {}) {
  return {
    id: crypto.randomUUID(), name, size: [width, height], grid: createGrid(width, height), nextId: 1,
    names: {}, bonuses: [], links: [], curved: false, bends: {}, ends: {}, sea: "#a9c7e0", land: "#8d9486", waste: "#6f5b45",
    showTitle: true, titleAt: null, showNames: true, exported: false, fit: null, world: null,
  };
}

export function serialize({ grid, ...rest }) {
  return { format: FORMAT, version: 1, ...rest, cells: encode(grid.cells) };
}

const bad = (what) => new Error(`This isn't a Map maker project: ${what}.`);
const isId = (v) => Number.isInteger(v) && isTerritory(v) && v > 0;
const text = (v, what) => {
  if (typeof v !== "string" || v.length > 200) throw bad(what);
  return v;
};
const color = (v) => {
  if (!/^#[0-9a-f]{6}$/i.test(v)) throw bad("a colour is wrong");
  return v;
};
const spot = (v) => {
  if (v == null) return null;
  if (!Array.isArray(v) || v.length !== 2 || !v.every(Number.isFinite)) throw bad("a position is wrong");
  return [v[0], v[1]];
};

export function parse(data) {
  if (!data || data.format !== FORMAT) throw bad(data?.format === "wl-tools-map" ? "it's the details file for War.app" : "the format is unknown");
  if (data.version !== 1) throw bad("it was made by a newer version");
  const [width, height] = Array.isArray(data.size) ? data.size : [];
  for (const [v, [min, max]] of [[width, LIMITS.width], [height, LIMITS.height]]) {
    if (!Number.isInteger(v) || v < min || v > max) throw bad("the size is wrong");
  }
  const grid = createGrid(width, height);
  grid.cells = decode(drawing(data.cells), grid.cells.length);
  let top = 0;
  const present = new Set(grid.cells);
  for (const v of present) if (isTerritory(v)) top = Math.max(top, v);
  if (!Array.isArray(data.bonuses) || !Array.isArray(data.links) || !data.names || typeof data.names !== "object") throw bad("parts are missing");
  const names = {};
  for (const [id, name] of Object.entries(data.names)) if (isId(Number(id))) names[Number(id)] = text(name, "a name is wrong");
  const taken = new Set(), used = new Set();
  const bonuses = data.bonuses.map((b) => {
    if (!Number.isInteger(b?.id) || used.has(b.id) || !Array.isArray(b.ids)) throw bad("a bonus is wrong");
    used.add(b.id);
    const ids = b.ids.filter((id) => present.has(id) && isId(id) && !taken.has(id));
    ids.forEach((id) => taken.add(id));
    const value = Number.isInteger(b.value) && Math.abs(b.value) <= 1000 ? b.value : 0;
    return { id: b.id, name: text(b.name, "a bonus name is wrong"), value, auto: b.auto === true, color: color(b.color), ids, box: spot(b.box), nameAt: spot(b.nameAt) };
  });
  const links = data.links.filter((l) => Array.isArray(l) && l.length === 2 && l.every((id) => isId(id) && present.has(id)) && l[0] !== l[1]).map(([a, b]) => [a, b]);
  const kept = (from, fits) => Object.fromEntries(links.map(([a, b]) => linkKey(a, b)).filter((k) => fits(from?.[k])).map((k) => [k, from[k]]));
  const bends = kept(data.bends, (v) => Number.isFinite(v) && Math.abs(v) <= MOST_BEND);
  const ends = kept(data.ends, (v) => Array.isArray(v) && v.length === 4 && v.every(Number.isFinite));
  const world = readable(data.world, width, height), fit = recipe(data.fit);
  return {
    id: typeof data.id === "string" && /^[\w-]{1,64}$/.test(data.id) ? data.id : crypto.randomUUID(),
    name: text(data.name, "the map name is wrong"), size: [width, height], grid,
    nextId: Number.isInteger(data.nextId) ? Math.max(top + 1, data.nextId) : top + 1,
    names, bonuses, links, curved: data.curved === true, bends, ends, sea: color(data.sea), land: color(data.land), waste: color(data.waste ?? "#6f5b45"),
    showTitle: data.showTitle !== false, titleAt: spot(data.titleAt), showNames: data.showNames !== false, exported: data.exported !== false, fit: fit?.mountains && !world ? null : fit, world,
  };
}

// What a map was made from, so it can be made again. Without it a project still opens, just without the sliders.
function recipe(v) {
  const within = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
  if (!v || !within(v.territories, 20, 300) || !within(v.evenness, 0, 100) || !within(v.seed, 0, 2 ** 32 - 1)) return null;
  const { territories, evenness, seed } = v;
  if (["land", "closed", "pass"].includes(v.mountains)) return { mountains: v.mountains, territories, evenness, seed };
  if (!Array.isArray(v.codes) || !v.codes.length || v.codes.length > 400 || !v.codes.every((c) => /^[A-Z0-9-]{2,8}$/.test(c))) return null;
  if (!Array.isArray(v.wastes) || v.wastes.length > 400 || !v.wastes.every((w) => within(w?.index, 0, 9999))) return null;
  if (!within(v.size, 4e4, 8.75e6)) return null;
  return {
    codes: [...v.codes], territories, evenness, context: v.context === true, join: v.join === true,
    wastes: v.wastes.map(({ index, pass }) => ({ index, pass: pass === true })), size: v.size, seed,
  };
}

function readable(v, width, height) {
  const named = (s) => typeof s === "string" && s.length > 0 && s.length <= 200;
  if (!v || v.width !== width || v.height !== height || typeof v.title !== "string" || v.title.length > 200) return null;
  if (!Array.isArray(v.countries) || !v.countries.every(named) || !Array.isArray(v.regions) || !v.regions.length || v.regions.length > 5000) return null;
  if (!v.regions.every((r) => Array.isArray(r) && named(r[0]) && Number.isInteger(r[1]) && r[1] >= 0 && r[1] < v.countries.length)) return null;
  try {
    const { length } = createGrid(width, height).cells;
    if (!decode(v.cells, length).every((c) => c === SEA || c === LAND || c === LAKE || c <= v.regions.length) || !decode(v.ranges, length).every((c) => c <= 20)) return null;
  } catch {
    return null;
  }
  return { title: v.title, width, height, countries: [...v.countries], regions: v.regions.map(([name, country]) => [name, country]), cells: v.cells, ranges: v.ranges, ...(v.nameless === true && { nameless: true }) };
}

function drawing(v) {
  if (typeof v !== "string") throw bad("the drawing is missing");
  return v;
}

let opening;
function database() {
  opening ??= new Promise((resolve, reject) => {
    const req = indexedDB.open("wl-tools-maker", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("projects", { keyPath: "id" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return opening;
}

async function run(mode, act) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("projects", mode);
    const req = act(tx.objectStore("projects"));
    tx.oncomplete = () => resolve(req.result);
    tx.onerror = tx.onabort = () => reject(tx.error);
  });
}

export const saveProject = (project, picture) => run("readwrite", (s) => s.put({ id: project.id, name: project.name, updated: Date.now(), project: serialize(project), picture }));
export const loadProject = (id) => run("readonly", (s) => s.get(id));
export const listProjects = async () => (await run("readonly", (s) => s.getAll())).sort((a, b) => b.updated - a.updated);
export const deleteProject = (id) => run("readwrite", (s) => s.delete(id));
export const restoreProject = (record) => run("readwrite", (s) => s.put(record));
