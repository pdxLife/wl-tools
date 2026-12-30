import { mkdir, writeFile } from "node:fs/promises";
import { readDetails } from "./details.js";

const [dir, ...ids] = process.argv.slice(2);
if (!dir || !ids.length) throw new Error("usage: node planner/dev/fetch.js <folder> <map ID>...");

// The request war.app's own client sends, captured from its map pages. The client version in it
// (v6.09.0) may have to follow war.app updates if the service starts refusing it.
const HEAD = "F40039F1475A02000000";
const TAIL = "000107" + "76362E30392E30" + "00".repeat(24) + "0F000000";
const int = (n) => {
  const b = Buffer.alloc(4);
  b.writeInt32LE(n);
  return b.toString("hex").toUpperCase();
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function service(method, code, body) {
  const res = await fetch(`https://war.app/Services?m=${method}&js=1`, { method: "POST", body: HEAD + int(code) + TAIL + body });
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status}`);
  return res.text();
}

function previewOf(family, hex) {
  const b = Buffer.from(hex, "hex");
  for (let i = 0; i + 17 <= b.length; i++) {
    if (b.readInt32LE(i) === family && b[i + 15] === 0x42 && b[i + 16] === 0) return b.readInt32LE(i + 4);
  }
  throw new Error(`map ${family}: no map version in its family`);
}

await mkdir(dir, { recursive: true });
for (const id of ids.map(Number)) {
  const preview = previewOf(id, await service("GetMapFamilyExtended", 123, "00" + int(id) + "01"));
  const hex = await service("GetMapDetails", 75, int(preview));
  const { revision, family } = readDetails(hex);
  const res = await fetch(`https://warappcdn.com/s3/Data/Maps/${preview}/d2_${revision}.map`);
  if (!res.ok) throw new Error(`map ${id}: drawing HTTP ${res.status}`);
  await writeFile(`${dir}/${id}.hex`, hex);
  await writeFile(`${dir}/${id}.map`, Buffer.from(await res.arrayBuffer()));
  console.log(`${id} ${family.name}: details and d2_${revision}.map from ${preview}`);
  await sleep(500);
}
