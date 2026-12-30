import { createGrid, decode, encode, isTerritory } from "./grid.js";

const FORMAT = "wl-tools-map-project";
export const LIMITS = { width: [200, 3500], height: [200, 2500] };

export function newProject({ name = "", width = 1200, height = 900 } = {}) {
  return {
    id: crypto.randomUUID(), name, size: [width, height], grid: createGrid(width, height), nextId: 1,
    names: {}, bonuses: [], links: [], sea: "#a9c7e0", land: "#8d9486", waste: "#6f5b45",
    showTitle: true, titleAt: null, showNames: true, exported: false, fit: null,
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
  return {
    id: typeof data.id === "string" && /^[\w-]{1,64}$/.test(data.id) ? data.id : crypto.randomUUID(),
    name: text(data.name, "the map name is wrong"), size: [width, height], grid,
    nextId: Number.isInteger(data.nextId) ? Math.max(top + 1, data.nextId) : top + 1,
    names, bonuses, links, sea: color(data.sea), land: color(data.land), waste: color(data.waste ?? "#6f5b45"),
    showTitle: data.showTitle !== false, titleAt: spot(data.titleAt), showNames: data.showNames !== false, exported: data.exported !== false, fit: recipe(data.fit),
  };
}

// What a map was made from, so it can be made again. Without it a project still opens, just without the sliders.
function recipe(v) {
  const within = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
  if (!v || !Array.isArray(v.codes) || !v.codes.length || v.codes.length > 400 || !v.codes.every((c) => /^[A-Z0-9-]{2,8}$/.test(c))) return null;
  if (!Array.isArray(v.wastes) || v.wastes.length > 400 || !v.wastes.every((w) => within(w?.index, 0, 9999))) return null;
  if (!within(v.territories, 20, 300) || !within(v.evenness, 0, 100) || !within(v.size, 4e4, 8.75e6) || !within(v.seed, 0, 2 ** 32 - 1)) return null;
  return {
    codes: [...v.codes], territories: v.territories, evenness: v.evenness, context: v.context === true, join: v.join === true,
    wastes: v.wastes.map(({ index, pass }) => ({ index, pass: pass === true })), size: v.size, seed: v.seed,
  };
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
