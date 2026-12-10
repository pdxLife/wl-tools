export const LISTS = { awp: "AWP", mtl: "MTL", s4: "CL" };

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

export function decode(s) {
  return s
    .replace(/<[^>]*>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => {
      if (e[0] === "#") return String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
      return ENTITIES[e.toLowerCase()] ?? m;
    })
    .replace(/\s+/g, " ")
    .trim();
}

export function parseTemplateList(html) {
  const out = [];
  const row = /<tr\b[^>]*\bdata-list="([^"]*)"[^>]*>\s*<td[^>]*>\s*<a href="\/templates\/(-?\d+)">([\s\S]*?)<\/a>/g;
  for (const [, list, id, name] of html.matchAll(row)) {
    const lists = list.split("|").filter((k) => k in LISTS).map((k) => LISTS[k]);
    out.push({ id: Number(id), name: decode(name), lists });
  }
  return out;
}

export function parseTemplateSettings(html) {
  const table = html.match(/<table class="settings-table">([\s\S]*?)<\/table>/);
  if (!table) return null;
  const settings = {};
  for (const [, label, value] of table[1].matchAll(/<tr><td class="muted">([\s\S]*?)<\/td><td>([\s\S]*?)<\/td><\/tr>/g)) {
    settings[decode(label)] = decode(value);
    const map = value.match(/war\.app\/Map\/(\d+)/);
    if (map) settings.mapId = Number(map[1]);
  }
  return settings;
}

const GAME_OF_SIZE = { "1v1": "1v1", "2v2": "2v2", "3v3": "3v3" };
const MOVE_ORDER = { Cycle: "cyclic", "No-luck cycle": "cyclic", Random: "random" };

export function toTemplate(entry, settings, maxStarts) {
  if (!settings) return { skip: "no settings table" };
  if (settings.Distribution !== "Players pick") return { skip: `distribution: ${settings.Distribution ?? "none"}` };
  const game = GAME_OF_SIZE[settings.Size];
  if (!game) return { skip: `size: ${settings.Size ?? "none"}` };
  const starts = Number((settings["Starts × initial armies"] || "").match(/\d+/)?.[0]);
  if (!(starts >= 1 && starts <= maxStarts(game))) return { skip: `starts: ${starts || "none"}` };
  const moveOrder = MOVE_ORDER[settings["Move order"]];
  if (!moveOrder) return { skip: `move order: ${settings["Move order"] ?? "none"}` };
  const template = { id: entry.id, name: entry.name, game, starts, moveOrder, lists: entry.lists };
  if (settings.mapId) template.map = settings.mapId;
  return { template };
}
