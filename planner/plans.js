export const KEY = "wl-tools.map-plans";
export const KEEP_DAYS = 7;
export const MAX_PLANS = 50;
const KEEP_MS = KEEP_DAYS * 864e5;

const GAME_FACTS = ["m", "g", "s", "pk", "w", "na", "wa", "up", "st", "sn", "sc", "sm", "sa", "ax"];
const PLAYER_MARKS = ["a", "t", "c", "x", "ox", "op", "as", "in", "ko", "kd", "pt", "pc"];

export function planId(params) {
  const gid = params.get("gid");
  if (/^\d{1,12}$/.test(gid || "")) return `g${gid}`;
  const pl = params.get("pl");
  if (/^[a-z0-9]{1,16}$/.test(pl || "")) return `p${pl}`;
  return null;
}

export function newPlanKey() {
  return Math.random().toString(36).slice(2, 10);
}

export function readPlans(storage, now) {
  let plans = [];
  try {
    const raw = JSON.parse(storage.getItem(KEY) || "[]");
    if (Array.isArray(raw)) plans = raw.filter((p) => p && typeof p.id === "string" && typeof p.hash === "string" && Number.isFinite(p.updated));
  } catch {
    return [];
  }
  const kept = plans.filter((p) => now - p.updated < KEEP_MS).sort((a, b) => b.updated - a.updated).slice(0, MAX_PLANS);
  if (kept.length !== plans.length) writePlans(storage, kept);
  return kept;
}

function writePlans(storage, plans) {
  try {
    storage.setItem(KEY, JSON.stringify(plans));
    return true;
  } catch {
    return false;
  }
}

export function getPlan(storage, id, now) {
  return readPlans(storage, now).find((p) => p.id === id) ?? null;
}

export function putPlan(storage, plan, now) {
  const plans = readPlans(storage, now).filter((p) => p.id !== plan.id);
  plans.unshift(plan);
  plans.sort((a, b) => b.updated - a.updated);
  return writePlans(storage, plans.slice(0, MAX_PLANS));
}

export function dropPlan(storage, id, now) {
  const plans = readPlans(storage, now);
  const gone = plans.find((p) => p.id === id) ?? null;
  if (gone) writePlans(storage, plans.filter((p) => p !== gone));
  return gone;
}

// A game link carries the game's facts; the saved plan carries the player's own marks and pick order.
export function mergeWithSaved(link, saved) {
  const out = new URLSearchParams();
  for (const [k, v] of link) if (!PLAYER_MARKS.includes(k) && k !== "p" && !GAME_FACTS.includes(k)) out.append(k, v);
  for (const k of GAME_FACTS) {
    const from = link.has(k) ? link : saved;
    if (from.has(k)) out.set(k, from.get(k));
  }
  const picks = saved.get("p") || link.get("p");
  if (picks) out.set("p", picks);
  for (const k of PLAYER_MARKS) for (const v of saved.getAll(k)) out.append(k, v);
  return out;
}
