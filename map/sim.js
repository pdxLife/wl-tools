import { DEFAULTS, needed } from "../attack/attack.js";
import { roundHalfUp } from "../blockade/blockade.js";

export const SIM_DEFAULTS = { income: 5, offense: 60, defense: 70 };
export const MAX_TURNS = 10;
const HEX = /^[0-9a-f]{6}$/i;

const ids = (v) => (v || "").split("-").map(Number).filter((n) => Number.isInteger(n) && n > 0);

// The game's players at turn 1, you first: st their starts (players joined with ",", IDs with "-"), sn their names
// (joined with "|"), sc their colours (hex, joined with "-"), sm their teams (joined with "-", left out without teams).
export function readPlayers(h) {
  if (!h.has("st")) return null;
  const starts = h.get("st").split(",").map(ids);
  const names = (h.get("sn") || "").split("|");
  const colors = (h.get("sc") || "").split("-");
  const teams = h.has("sm") ? h.get("sm").split("-").map(Number) : [];
  const seen = new Set();
  return starts.slice(0, 40).map((list, i) => ({
    starts: list.filter((id) => !seen.has(id) && seen.add(id)),
    name: (names[i] || "").trim().slice(0, 40) || (i === 0 ? "You" : `Player ${i + 1}`),
    color: HEX.test(colors[i] || "") ? `#${colors[i].toLowerCase()}` : null,
    team: Number.isInteger(teams[i]) && teams[i] >= 0 ? teams[i] : null,
  }));
}

// The base income in a template's strategy line ("… · base +5 · …"), or null.
export function baseIncome(glance) {
  const m = /(?:^|·)\s*base ([+-]?\d+)\s*(?:·|$)/.exec(glance || "");
  return m ? Number(m[1]) : null;
}

// The armies in a template's strategy line ("3x6 · neutrals 3/2 · …"): on each start, on neutrals, and on starts
// nobody picks.
export function templateArmies(glance) {
  const s = /^\s*\d+x(\d+)\s*(?:·|$)/.exec(glance || "");
  const n = /(?:^|·)\s*neutrals (\d+)\/(\d+)\s*(?:·|$)/.exec(glance || "");
  return { starts: s ? Number(s[1]) : null, neutral: n ? Number(n[1]) : null, unpicked: n ? Number(n[2]) : null };
}

export function playerRole(players, i) {
  if (i === 0) return "you";
  const team = players[0].team;
  return team !== null && players[i].team === team ? "teammate" : "opponent";
}

// Armies that differ from the usual neutrals and wastelands at turn 1, as id.armies pairs joined with "-".
export function readArmies(v) {
  const out = new Map();
  for (const pair of (v || "").split("-")) {
    const [id, n] = pair.split(".").map(Number);
    if (Number.isInteger(id) && id > 0 && Number.isInteger(n) && n >= 0) out.set(id, n);
  }
  return out;
}

// Takes per turn: turns joined with ",", IDs with "-"; a territory counts once, in its first turn.
export function readTakes(v) {
  const seen = new Set();
  const turns = (v || "").split(",").slice(0, MAX_TURNS).map((t) => ids(t).filter((id) => !seen.has(id) && seen.add(id)));
  while (turns.length && !turns[turns.length - 1].length) turns.pop();
  return turns;
}

export function writeTakes(turns) {
  const out = turns.map((t) => t.join("-"));
  while (out.length && !out[out.length - 1]) out.pop();
  return out.join(",");
}

// Each player gets the highest free pick on their list, so a pick ranked above your lowest start that you didn't get
// was already another player's when you got that start.
export function deducedStarts(picks, mine) {
  const got = new Set(mine);
  let last = -1;
  picks.forEach((id, i) => {
    if (got.has(id)) last = i;
  });
  return picks.slice(0, last + 1).filter((id) => !got.has(id));
}

function killSettings(s) {
  return { ...DEFAULTS, offense: s.offense / 100, defense: s.defense / 100 };
}

// Attackers that take a territory for sure (no luck, straight rounding), and the ones left standing on it.
export function attackCost(defenders, s = SIM_DEFAULTS) {
  const k = killSettings(s);
  const cost = defenders <= 0 ? 1 : needed(defenders, 1, k);
  return cost === null ? null : { cost, survivors: cost - roundHalfUp(defenders * k.defense) };
}

export function finishedBonuses(map, owned) {
  return map.bonuses.filter((b) => b.territories.length && b.territories.every((t) => owned.has(t)));
}

export function context({ map, others, defendersOf, settings = SIM_DEFAULTS, track = true }) {
  return { map, others, defendersOf, settings, track, byId: new Map(map.territories.map((t) => [t.id, t])) };
}

export function newPlay(starts, startArmies) {
  return { owned: new Set(starts), armies: new Map(starts.map((id) => [id, startArmies])), pools: [], turn: 0 };
}

export function clonePlay(p) {
  return {
    owned: new Set(p.owned),
    armies: new Map(p.armies),
    pools: p.pools.map((q) => ({ left: q.left, held: q.held, deploys: q.deploys && new Map([...q.deploys].map(([k, v]) => [k, { ...v }])) })),
    turn: p.turn,
  };
}

export function incomeOf(ctx, owned) {
  return ctx.settings.income + finishedBonuses(ctx.map, owned).reduce((sum, b) => sum + b.value, 0);
}

// Each take attacks from the bordering territory, held as the turn started, with the most armies to spare (one stays
// behind); what it lacks is deployed there. Income a turn doesn't need stays unplaced until a later take can use it:
// it can go on any territory held as that turn started.
export function playTurn(play, list, ctx) {
  const { byId, map, others, defendersOf, settings } = ctx;
  const { owned, armies, pools } = play;
  const spare = (id) => armies.get(id) - 1;
  const turn = ++play.turn;
  const before = new Set(owned);
  const holding = finishedBonuses(map, before);
  const income = settings.income + holding.reduce((sum, b) => sum + b.value, 0);
  const pool = { left: Math.max(0, income), held: before, deploys: ctx.track ? new Map() : null };
  pools.push(pool);
  let short = 0;
  const rows = list.map((id) => {
    const t = byId.get(id);
    const defenders = defendersOf(id);
    let problem = null;
    if (!t) problem = "unknown";
    else if (before.has(id)) problem = "yours";
    else if (others.has(id)) problem = "player";
    else if (!t.next.some((n) => before.has(n))) problem = "far";
    const attack = problem ? null : attackCost(defenders, settings);
    if (!problem && !attack) problem = "huge";
    if (problem) return { id, defenders, cost: 0, survivors: 0, from: null, deploy: 0, problem };
    const from = t.next.filter((n) => before.has(n)).sort((a, b) => spare(b) - spare(a) || a - b)[0];
    let need = Math.max(0, attack.cost - spare(from));
    const deploy = need;
    for (const p of pools) {
      if (!need || !p.left || !p.held.has(from)) continue;
      const d = Math.min(need, p.left);
      p.left -= d;
      need -= d;
      if (!p.deploys) continue;
      const key = `${from}:${turn}`;
      const entry = p.deploys.get(key) ?? { id: from, armies: 0, forTurn: turn };
      entry.armies += d;
      p.deploys.set(key, entry);
    }
    short += need;
    armies.set(from, armies.get(from) + deploy - attack.cost);
    armies.set(id, attack.survivors);
    return { id, defenders, cost: attack.cost, survivors: attack.survivors, from, deploy, problem };
  });
  for (const r of rows) if (!r.problem) owned.add(r.id);
  const done = new Set(holding.map((b) => b.id));
  const finished = finishedBonuses(map, owned).filter((b) => !done.has(b.id));
  const spent = rows.reduce((sum, r) => sum + r.cost, 0);
  return { turn, income, spent, short, takes: rows, finished, pool };
}

export function simulate({ map, starts, takes, others, defendersOf, startArmies, settings = SIM_DEFAULTS }) {
  const ctx = context({ map, others, defendersOf, settings });
  const play = newPlay(starts, startArmies);
  const turns = takes.map((list) => playTurn(play, list, ctx));
  for (const t of turns) {
    t.deploys = [...t.pool.deploys.values()];
    t.free = t.pool.left;
    delete t.pool;
  }
  return { turns, owned: play.owned, income: incomeOf(ctx, play.owned), armies: play.armies, held: finishedBonuses(map, new Set(starts)) };
}

function finishTurns(sim) {
  const out = new Map(sim.held.map((b) => [b.id, 0]));
  for (const t of sim.turns) for (const b of t.finished) if (!out.has(b.id)) out.set(b.id, t.turn);
  return out;
}

function takeTurns(sim) {
  const out = new Map();
  for (const t of sim.turns) for (const r of t.takes) if (!r.problem) out.set(r.id, t.turn);
  return out;
}

// Two plans side by side, each made as if the other weren't there: incomes turn by turn, the bonuses both reach into
// and when each finishes them (0: held from the start, null: not within its plan), and the territories both take.
export function compare(map, mine, theirs) {
  const length = Math.max(mine.turns.length, theirs.turns.length);
  const turns = Array.from({ length }, (_, i) => ({
    turn: i + 1,
    mine: mine.turns[i]?.income ?? mine.income,
    theirs: theirs.turns[i]?.income ?? theirs.income,
    mineFinished: mine.turns[i]?.finished ?? [],
    theirsFinished: theirs.turns[i]?.finished ?? [],
    minePlanned: i < mine.turns.length,
    theirsPlanned: i < theirs.turns.length,
  }));
  const mineDone = finishTurns(mine), theirsDone = finishTurns(theirs);
  const first = (b) => Math.min(mineDone.get(b.id) ?? Infinity, theirsDone.get(b.id) ?? Infinity);
  const bonuses = map.bonuses
    .filter((b) => b.value > 0 && b.territories.some((t) => mine.owned.has(t)) && b.territories.some((t) => theirs.owned.has(t)))
    .map((b) => ({ bonus: b, mine: mineDone.get(b.id) ?? null, theirs: theirsDone.get(b.id) ?? null }))
    .sort((a, c) => first(a.bonus) - first(c.bonus) || a.bonus.name.localeCompare(c.bonus.name));
  const theirTakes = takeTurns(theirs);
  const territories = [...takeTurns(mine)]
    .filter(([id]) => theirTakes.has(id))
    .map(([id, turn]) => ({ id, mine: turn, theirs: theirTakes.get(id) }))
    .sort((a, c) => Math.min(a.mine, a.theirs) - Math.min(c.mine, c.theirs) || a.id - c.id);
  return { turns, bonuses, territories, mine: { income: mine.income, territories: mine.owned.size }, theirs: { income: theirs.income, territories: theirs.owned.size } };
}

// Bonuses you hold part of or border: what's left to take, what it costs, and whether another player is in it.
export function bonusesNear({ map, mine, others, defendersOf, settings = SIM_DEFAULTS }) {
  const byId = new Map(map.territories.map((t) => [t.id, t]));
  const near = (id) => mine.has(id) || byId.get(id)?.next.some((n) => mine.has(n));
  return map.bonuses
    .filter((b) => b.value > 0 && b.territories.some(near) && !b.territories.every((t) => mine.has(t)))
    .map((b) => {
      const left = b.territories.filter((t) => !mine.has(t));
      const blocked = left.filter((t) => others.has(t));
      const armies = left.filter((t) => !others.has(t)).reduce((sum, t) => sum + (attackCost(defendersOf(t), settings)?.cost ?? 0), 0);
      return { bonus: b, left: left.length, armies, blocked: blocked.length, perIncome: armies / b.value };
    })
    .sort((a, c) => (a.blocked > 0) - (c.blocked > 0) || a.perIncome - c.perIncome || a.bonus.name.localeCompare(c.bonus.name));
}
