import { readFileSync } from "node:fs";

const [mapFile, dumpFile, standingFile] = process.argv.slice(2);
const b = readFileSync(mapFile);
const dv = new DataView(b.buffer, b.byteOffset, b.length);
const dump = JSON.parse(readFileSync(dumpFile, "utf8"));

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
  const at = before.indexOf(Buffer.from([1, 4, 0, 0, 0]));
  const nameAt = at - 1;
  p.name = null;
  for (let len = 1; len < 64 && nameAt - len - 2 >= 0; len++) {
    if (before[nameAt - len] === len && before[nameAt - len - 1] === 1) {
      p.name = before.subarray(nameAt - len + 1, nameAt + 1).toString("utf8");
      break;
    }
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

const values = (dict) => Object.entries(dict.store.v).filter(([k]) => k !== "$c").map(([, v]) => v);
const map = dump.map;
const hex = (argb) => (argb[0] ? "#" + argb.slice(1).map((x) => x.toString(16).padStart(2, "0")).join("") : null);
const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const outline = new Map(paths.filter((p) => p.tid != null).map((p) => [p.tid, p]));
const territories = values(map.Ja).map((t) => ({
  id: t.W,
  name: t.Va,
  d: d(outline.get(t.W), true),
  c: [r1(t.jz), r1(t.kz)],
  bonuses: t.wk,
  next: t.we.keys.slice().sort((a, b) => a - b),
})).sort((a, b) => a.id - b.id);

const boxes = paths.filter((p) => p.tid == null && p.cmds.length === 5);
const bonuses = values(map.qd).map((bo) => {
  const box = boxes.find((p) => p.name && squash(p.name) === squash(bo.Va));
  return {
    id: bo.W,
    name: bo.Va,
    value: bo.Qk,
    color: hex(bo.Yc.b.data),
    territories: bo.Ja.slice().sort((a, b) => a - b),
    box: box ? [r1(box.box[0]), r1(box.box[1]), r1(box.box[2] - box.box[0]), r1(box.box[3] - box.box[1])] : null,
  };
}).sort((a, b) => a.id - b.id);

const lines = paths.filter((p) => p.tid == null && p.cmds.length === 2).map((p) => p.pts.map(r1));
const extras = paths.filter((p) => p.tid == null && p.cmds.length > 5).map((p) => d(p, true));

let armies = null;
if (standingFile) {
  const s = JSON.parse(readFileSync(standingFile, "utf8"));
  armies = findArmies(s.game, new Set(territories.map((t) => t.id)));
}

function findArmies(root, ids) {
  let best = null;
  const walk = (v, depth) => {
    if (!v || typeof v !== "object" || depth > 12) return;
    if (v.store && v.store.v && Array.isArray(v.keys) && v.keys.length >= ids.size * 0.8 && v.keys.every((k) => ids.has(k))) {
      const rows = v.keys.map((k) => v.store.v[k]).filter((x) => x && typeof x === "object");
      if (rows.length && (!best || rows.length > best.length)) best = rows;
    }
    for (const k of Object.keys(v)) walk(v[k], depth + 1);
  };
  walk(root, 0);
  return best;
}

const width = Math.ceil(Math.max(...paths.map((p) => p.box[2])));
const height = Math.ceil(Math.max(...paths.map((p) => p.box[3])));
const info = Object.values(map).find((v) => v && typeof v === "object" && Array.isArray(v.Tags) && typeof v.Va === "string");
if (!info) throw new Error("no map info (name and Tags) in the dump");
const out = {
  id: info.W,
  name: info.Va,
  folder: map.W,
  size: [width, height],
  territories,
  bonuses,
  lines,
  extras,
};
console.error(`${territories.length} territories, ${bonuses.length} bonuses (${bonuses.filter((x) => x.box).length} with a box), ${lines.length} lines, ${extras.length} extra shapes, ${width}×${height}`);
if (armies) console.error("standing rows:", armies.length, JSON.stringify(armies[0]).slice(0, 400));
console.log(`export const MAP = ${JSON.stringify(out)};`);
