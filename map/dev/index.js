import { readdirSync } from "node:fs";

const dir = new URL("../maps/", import.meta.url);
const maps = [];
for (const file of readdirSync(dir).filter((f) => /^\d+\.js$/.test(f))) {
  const { MAP } = await import(new URL(file, dir));
  maps.push([MAP.id, MAP.name]);
}
maps.sort((a, b) => a[0] - b[0]);
console.log(`export const MAPS = new Map(${JSON.stringify(maps)});`);
