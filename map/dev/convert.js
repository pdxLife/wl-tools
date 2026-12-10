import { readFileSync } from "node:fs";
import { readDetails } from "./details.js";

const [mapFile, detailsFile] = process.argv.slice(2);
const b = readFileSync(mapFile);
const dv = new DataView(b.buffer, b.byteOffset, b.length);
const map = readDetails(readFileSync(detailsFile, "utf8"));

function findPaths() {
  const paths = [];
  for (let i = 0; i < b.length - 12; i++) {
    if (b[i] !== 1 || b[i + 1] !== 0x0b || b[i + 2] !== 1) continue;
    const n = dv.getInt32(i + 3, true);
    if (n < 1 || n > 200000 || i + 7 + n + 5 > b.length) continue;
    const cmds = [...b.subarray(i + 7, i + 7 + n)];
    if (!cmds.every((c) => c === 1 || c === 2)) continue;
    const j = i + 7 + n;
    if (b[j] !== 1) continue;
    const m = dv.getInt32(j + 1, true);
    if (m !== n * 2 || j + 5 + m * 4 > b.length) continue;
    const pts = [];
    for (let k = 0; k < m; k++) pts.push(dv.getFloat32(j + 5 + k * 4, true));
    paths.push({ start: i, end: j + 5 + m * 4, cmds, pts });
    i = j + 5 + m * 4 - 1;
  }
  return paths;
}

const paths = findPaths();
paths.forEach((p, i) => {
  const next = i + 1 < paths.length ? paths[i + 1].start : b.length;
  const after = b.subarray(p.end, next);
  p.tid = after[1] === 1 && after[2] === 3 && after[3] === 1 ? after.readInt32LE(4) : null;
  const before = b.subarray(i ? paths[i - 1].end : 0, p.start);
  p.names = [];
  for (let k = 0; k + 2 < before.length; k++) {
    const len = before[k + 1];
    if (before[k] !== 1 || !len || k + 2 + len > before.length) continue;
    const text = before.subarray(k + 2, k + 2 + len).toString("utf8");
    if (!/[\x00-\x1f\ufffd]/.test(text)) p.names.push(text);
  }
  const xs = p.pts.filter((_, k) => k % 2 === 0), ys = p.pts.filter((_, k) => k % 2 === 1);
  p.box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
});

const r1 = (v) => Math.round(v * 10) / 10;
function d(p, close) {
  let s = "";
  p.cmds.forEach((c, k) => {
    s += `${c === 1 ? (k ? "ZM" : "M") : "L"}${r1(p.pts[k * 2])} ${r1(p.pts[k * 2 + 1])}`;
  });
  return close ? s + "Z" : s;
}

const hex = (argb) => (argb && argb[0] ? "#" + argb.slice(1).map((x) => x.toString(16).padStart(2, "0")).join("") : null);
const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const byId = (a, b) => a - b;

const outline = new Map(paths.filter((p) => p.tid != null).map((p) => [p.tid, p]));
const missing = map.territories.filter((t) => !outline.has(t.id));
if (missing.length) throw new Error(`no outline for ${missing.map((t) => t.name).join(", ")}`);
const territories = map.territories.map((t) => ({
  id: t.id,
  name: t.name,
  d: d(outline.get(t.id), true),
  c: [r1(t.center[0]), r1(t.center[1])],
  bonuses: t.bonuses,
  next: t.next.slice().sort(byId),
})).sort((a, b) => a.id - b.id);

const declared = [b.readInt32LE(b.length - 4), b.readInt32LE(0)];
const inside = (p) => p.box[0] < declared[0] && p.box[1] < declared[1];
const drawn = paths.filter((p) => p.tid != null);
const width = Math.ceil(Math.max(declared[0], ...drawn.map((p) => p.box[2])));
const height = Math.ceil(Math.max(declared[1], ...drawn.map((p) => p.box[3])));
const area = (p) => (p.box[2] - p.box[0]) * (p.box[3] - p.box[1]);
const boxes = paths.filter((p) => p.tid == null && p.cmds.length >= 4 && inside(p)).sort((a, c) => area(a) - area(c));
const bonuses = map.bonuses.map((bo) => {
  const box = boxes.find((p) => p.names.some((n) => squash(n) === squash(bo.name)));
  return {
    id: bo.id,
    name: bo.name,
    value: bo.value,
    color: hex(bo.color),
    territories: bo.territories.slice().sort(byId),
    box: box ? [r1(box.box[0]), r1(box.box[1]), r1(box.box[2] - box.box[0]), r1(box.box[3] - box.box[1])] : null,
  };
}).sort((a, b) => a.id - b.id);

const median = (xs) => xs.sort((a, c) => a - c)[Math.floor(xs.length / 2)];
const boxed = bonuses.filter((x) => x.box);
const typical = boxed.length ? [median(boxed.map((x) => x.box[2])), median(boxed.map((x) => x.box[3]))] : null;
for (const x of boxed) if (x.box[2] > 3 * typical[0] || x.box[3] > 3 * typical[1]) x.box = null;

const distributions = map.distributions
  .filter((x) => x.territories)
  .map((x) => ({ id: x.id, name: x.name, territories: x.territories.slice().sort(byId) }));

const lines = paths.filter((p) => p.tid == null && p.cmds.length === 2).map((p) => p.pts.map(r1));
const extras = paths.filter((p) => p.tid == null && p.cmds.length > 5).map((p) => d(p, true));

const out = {
  id: map.family.id,
  name: map.family.name,
  folder: map.id,
  size: [width, height],
  territories,
  bonuses,
  distributions,
  lines,
  extras,
};
console.error(`${territories.length} territories, ${bonuses.length} bonuses (${bonuses.filter((x) => x.box).length} with a box), ${lines.length} lines, ${extras.length} extra shapes, ${width}×${height}`);
console.log(`export const MAP = ${JSON.stringify(out)};`);
