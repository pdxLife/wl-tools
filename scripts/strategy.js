import { decode } from "./wlstats.js";

export function parseStrategyLinks(html) {
  const paths = [...html.matchAll(/href="(?:https:\/\/custom\.wl-stats\.com)?(\/(?:ladders\/mtl\/)?templates\/(\d+))#strategy"/g)];
  const seen = new Set();
  const out = [];
  for (const [, path, id] of paths) {
    if (seen.has(path)) continue;
    seen.add(path);
    out.push({ path, id: Number(id), ladder: path.startsWith("/ladders/") });
  }
  return out;
}

function tipText(html) {
  return decode(html.replace(/<a\b[^>]*>([\s\S]*?)<\/a>/g, "$1"));
}

export function parseStrategyCard(html) {
  const card = html.match(/<details\b[^>]*\bid="strategy"[^>]*>([\s\S]*?)<\/details>/);
  if (!card) return null;
  const body = card[1];
  const name = decode(body.match(/<summary><span>([\s\S]*?)<\/span>/)?.[1] ?? "").replace(/^Strategy · /, "");
  const glance = decode(body.match(/<p><b>At a glance:<\/b>([\s\S]*?)<\/p>/)?.[1] ?? "");
  const cards = decode(body.match(/<p class="small-text muted">Cards:([\s\S]*?)<\/p>/)?.[1] ?? "");
  const summary = decode(body.match(/<\/p>\s*<p>([\s\S]*?)<\/p>/)?.[1] ?? "");
  const [beforeGames, afterGames = ""] = body.split(/<h4>\s*Games to study\s*<\/h4>/);
  const tipList = beforeGames.match(/<ul>([\s\S]*?)<\/ul>/)?.[1] ?? "";
  const tips = [...tipList.matchAll(/<li>([\s\S]*?)<\/li>/g)].map(([, li]) => tipText(li)).filter(Boolean);
  const gameList = afterGames.match(/^\s*<ul>([\s\S]*?)<\/ul>/)?.[1] ?? "";
  const games = [];
  for (const [, li] of gameList.matchAll(/<li>([\s\S]*?)<\/li>/g)) {
    const id = li.match(/war\.app\/MultiPlayer\?GameID=(\d+)/)?.[1];
    if (!id) continue;
    const text = decode(li.replace(/<a\b[^>]*>[\s\S]*?<\/a>/, ""));
    games.push({ id: Number(id), text });
  }
  if (!name || !tips.length) return null;
  return { name, glance, cards, summary, tips, games };
}

const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export function matchTemplates(cards, templates) {
  const out = new Map();
  for (const c of cards) if (!c.ladder && templates.some((t) => t.id === c.id)) out.set(c.id, c);
  for (const c of cards) {
    if (!c.ladder && templates.some((t) => t.id === c.id)) continue;
    const fits = templates.filter((t) => t.game === "1v1" && !out.has(t.id) && fold(t.name.replace(/^1v1\s+/, "")) === fold(c.name));
    if (fits.length === 1) out.set(fits[0].id, c);
  }
  return out;
}
