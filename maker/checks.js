import { BOX, connectionLines, linkName, nextTo, onTerritory } from "./export.js";
import { CELL, isTerritory, lineCells, patches } from "./grid.js";

// 98% of the territories on the 81 published maps in planner/maps/ have at least this much room around their centre.
export const ROOM = 7;
export const MAX_BYTES = 3_000_000;

const many = (n, one, more = `${one}s`) => `${n} ${n === 1 ? one : more}`;

export function check(project, shape, { boxes, words, bytes }) {
  const found = [];
  const rule = (code, step, text, ids = []) => found.push({ level: "rule", code, step, text, ids });
  const advice = (code, step, text, ids = []) => found.push({ level: "advice", code, step, text, ids });
  const { ids, spots } = shape;
  const [width, height] = project.size;
  const next = nextTo(project, shape);

  if (ids.length < 20) rule("few", "territories", `${many(ids.length, "territory", "territories")} so far. A public map needs at least 20.`);
  if (ids.length > 4000) rule("too-many", "territories", "War.app allows at most 4,000 territories.");
  else if (ids.length > 300) advice("many", "territories", `${ids.length} territories: the editor may slow down past 300, and games get long.`);
  if (width > 3500 || height > 2500) rule("size", "land", "War.app shrinks maps larger than 3500 × 2500.");

  const unnamed = ids.filter((id) => !project.names[id]?.trim());
  if (unnamed.length) rule("unnamed", "territories", `${many(unnamed.length, "territory has", "territories have")} no name.`, unnamed);
  const named = new Map();
  for (const id of ids) {
    const key = project.names[id]?.trim().toLowerCase();
    if (key) named.set(key, [...(named.get(key) ?? []), id]);
  }
  const repeated = [...named.values()].filter((g) => g.length > 1).flat();
  if (repeated.length) rule("same-name", "territories", `${repeated.length} territories share a name with another.`, repeated);

  const tiny = ids.filter((id) => spots.get(id).room < ROOM);
  if (tiny.length) rule("tiny", "territories", `${many(tiny.length, "territory is", "territories are")} too small for a two-digit army number.`, tiny);

  const alone = ids.filter((id) => !next.get(id).size);
  if (alone.length) rule("alone", "connections", `${many(alone.length, "territory has", "territories have")} no connection, so nobody can reach ${alone.length === 1 ? "it" : "them"}.`, alone);
  const seen = new Set(), regions = [];
  for (const id of ids) {
    if (seen.has(id)) continue;
    const region = [id];
    seen.add(id);
    for (let k = 0; k < region.length; k++) for (const n of next.get(region[k])) if (!seen.has(n)) seen.add(n), region.push(n);
    regions.push(region);
  }
  regions.sort((a, b) => b.length - a.length);
  const cutOff = regions.slice(1).filter((r) => r.length > 1).flat();
  if (cutOff.length) advice("cut-off", "connections", `${cutOff.length} territories can't be reached from the rest of the map. Connect them over water or wasteland.`, cutOff);

  const bonuses = project.bonuses.filter((b) => b.ids.length);
  if (!bonuses.length && ids.length) rule("no-bonus", "bonuses", "The map has no bonuses yet.");
  const nameless = bonuses.filter((b) => !linkName(b.name));
  if (nameless.length) rule("bonus-name", "bonuses", `${many(nameless.length, "bonus needs", "bonuses need")} a name with unaccented letters or digits, or War.app can't link ${nameless.length === 1 ? "its box" : "their boxes"}.`, nameless.flatMap((b) => b.ids));
  const byLink = new Map();
  for (const b of bonuses) if (linkName(b.name)) byLink.set(linkName(b.name), [...(byLink.get(linkName(b.name)) ?? []), b]);
  for (const same of byLink.values()) if (same.length > 1) {
    rule("same-bonus", "bonuses", `War.app can't tell these bonuses apart: ${same.map((b) => b.name.trim()).join(", ")}. It ignores spaces, accents and punctuation.`, same.flatMap((b) => b.ids));
  }
  const boxless = bonuses.filter((b) => !boxes.has(b.id));
  if (boxless.length) rule("no-box", "bonuses", `No room for the box of ${boxless.map((b) => b.name).join(", ")}.`, boxless.flatMap((b) => b.ids));
  const placed = bonuses.filter((b) => boxes.has(b.id)).map((b) => ({ b, ...boxes.get(b.id) }));
  const crossing = new Set(), hiding = new Set(), outside = new Set();
  placed.forEach((p, k) => {
    for (const q of placed.slice(k + 1)) if (Math.abs(p.x - q.x) < BOX && Math.abs(p.y - q.y) < BOX) crossing.add(p.b).add(q.b);
    if (p.x < 0 || p.y < 0 || p.x + BOX > width || p.y + BOX > height) outside.add(p.b);
    if ([...spots.values()].some((c) => c.x > p.x - 3 && c.x < p.x + BOX + 3 && c.y > p.y - 3 && c.y < p.y + BOX + 3)) hiding.add(p.b);
  });
  const list = (set) => [...set].map((b) => b.name).join(", ");
  if (crossing.size) rule("boxes-overlap", "bonuses", `Bonus boxes overlap: ${list(crossing)}.`);
  if (outside.size) rule("outside", "bonuses", `Bonus boxes stick out of the map: ${list(outside)}.`);
  if (hiding.size) advice("box-hides", "bonuses", `The box covers an army number: ${list(hiding)}.`);
  if (bytes > MAX_BYTES) rule("bytes", "export", `The drawing is ${(bytes / 1e6).toFixed(1)} MB. War.app allows 3 MB.`);

  const inBonus = new Set(bonuses.flatMap((b) => b.ids));
  const outsideBonus = ids.filter((id) => !inBonus.has(id));
  if (bonuses.length && outsideBonus.length) advice("no-home", "bonuses", `${many(outsideBonus.length, "territory is", "territories are")} in no bonus.`, outsideBonus);
  const small = bonuses.filter((b) => b.ids.length < 3);
  if (small.length) advice("small-bonus", "bonuses", `${many(small.length, "bonus has", "bonuses have")} fewer than 3 territories, which War.app's guide advises against.`, small.flatMap((b) => b.ids));
  const large = bonuses.filter((b) => b.ids.length > 10);
  if (large.length) advice("large-bonus", "bonuses", `Hard to complete, with more than 10 territories: ${large.map((b) => b.name).join(", ")}.`, large.flatMap((b) => b.ids));
  const off = bonuses.filter((b) => b.ids.length > 1 && (b.value > b.ids.length || b.value < Math.floor(b.ids.length / 2)));
  if (off.length) advice("value", "bonuses", `Unusual income for the size: ${off.map((b) => `${b.name} (+${b.value} for ${b.ids.length})`).join(", ")}.`, off.flatMap((b) => b.ids));

  const ends = ids.filter((id) => next.get(id).size === 1);
  if (ends.length && ids.length > 2) advice("dead-end", "connections", `${many(ends.length, "dead end")}: only one way in or out. Fine in small numbers.`, ends);
  const barely = shape.touching.filter(([, , length]) => length < 3);
  if (barely.length) advice("barely", "territories", `${many(barely.length, "pair")} of territories barely touch, so it's hard to see that they connect.`, [...new Set(barely.flatMap(([a, b]) => [a, b]))]);
  const areas = ids.map((id) => shape.area.get(id)).sort((a, b) => a - b);
  const middle = areas[areas.length >> 1];
  const huge = ids.filter((id) => shape.area.get(id) > middle * 6);
  if (huge.length) advice("uneven", "territories", `${many(huge.length, "territory is", "territories are")} over 6 times the usual size, which makes distances hard to judge.`, huge);

  const { cells, w } = project.grid;
  const long = new Set(), hidden = new Set();
  for (const { a, b, ends: [x1, y1, x2, y2] } of connectionLines(project, shape)) {
    if (Math.hypot(x1 - x2, y1 - y2) > width / 4) long.add(a).add(b);
    const under = [...lineCells(project.grid, [[x1 / CELL, y1 / CELL], [x2 / CELL, y2 / CELL]])].filter((i) => isTerritory(cells[i]) && cells[i] !== a && cells[i] !== b);
    if (under.length > 2) hidden.add(a).add(b);
  }
  if (long.size) advice("long", "connections", "Some connections span over a quarter of the map. Shorter ones are easier to follow.", [...long]);
  if (hidden.size) rule("hidden-line", "connections", "A connection line passes under another territory, so players can't see it.", [...hidden]);

  const pieces = new Map();
  for (const p of patches(project.grid, isTerritory).list) pieces.set(p.value, [...(pieces.get(p.value) ?? []), p.cells]);
  const broken = [...pieces].filter(([, list]) => list.length > 1 && list.every((piece) => piece.some((i) => [i - 1, i + 1, i - w, i + w].some((j) => cells[j] !== undefined && isTerritory(cells[j]) && cells[j] !== cells[i])))).map(([id]) => id);
  if (broken.length) advice("pieces", "territories", `${many(broken.length, "territory is", "territories are")} split into pieces by others.`, broken);
  const under = words.words.filter((x) => x.hidden || onTerritory(project.grid, x));
  if (under.length) advice("words-hidden", "bonuses", `War.app draws territories over lettering, hiding part of: ${under.map((x) => x.text).join(", ")}.`);
  return found;
}
