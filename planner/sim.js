import { DEFAULTS, needed } from "../attack/attack.js";
import { roundHalfUp } from "../blockade/blockade.js";

export const SIM_DEFAULTS = { income: 5, offense: 60, defense: 70, per: 0 };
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

// The rules in a template's strategy line that change expansion: kill rates ("kill rates 75%/50%") and an army for
// every few territories ("+1 per 2 territories").
export function templateRules(glance) {
  const k = /(?:^|·)\s*kill rates (\d+)%\/(\d+)%\s*(?:·|$)/.exec(glance || "");
  const p = /(?:^|·)\s*\+1 per (\d+) territor(?:y|ies)\s*(?:·|$)/.exec(glance || "");
  return { offense: k ? Number(k[1]) : null, defense: k ? Number(k[2]) : null, per: p ? Number(p[1]) : null };
}

// With an army for every few territories, the base income is a floor: 10 territories at one per 2 pay 5, not 4 + 5.
export function territoryIncome(settings, territories) {
  return settings.per > 0 ? Math.max(settings.income, Math.floor(territories / settings.per)) : settings.income;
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

export const MAX_ORDERS = 60;
const ORDER = /^(?:d(\d+)\.(\d+)|a(\d+)\.(\d+)\.(\d+))$/;

// Turns written as takes, or as orders: "o", then deploys ("d" territory "." armies) and attacks or transfers ("a"
// from "." to "." armies), joined with "-". A turn of orders has no takes of its own: the page works them out.
export function readTurns(v) {
  const takes = [], orders = [];
  const seen = new Set();
  for (const turn of (v || "").split(",").slice(0, MAX_TURNS)) {
    const tokens = turn.split("-").filter(Boolean);
    if (tokens[0] === "o") {
      const list = [];
      for (const token of tokens.slice(1, MAX_ORDERS + 1)) {
        const m = ORDER.exec(token);
        if (!m) continue;
        const n = (i) => Number(m[i]);
        if (m[1]) n(2) >= 1 && list.push({ kind: "deploy", id: n(1), armies: Math.min(n(2), 10000) });
        else if (n(3) !== n(4) && n(5) >= 1) list.push({ kind: "move", from: n(3), to: n(4), armies: Math.min(n(5), 10000) });
      }
      takes.push([]);
      orders.push(list);
    } else {
      takes.push(ids(turn).filter((id) => !seen.has(id) && seen.add(id)));
      orders.push(null);
    }
  }
  while (takes.length && !takes[takes.length - 1].length && !orders[orders.length - 1]) takes.pop(), orders.pop();
  return { takes, orders };
}

export function writeTurns(takes, orders = []) {
  const out = takes.map((t, i) => {
    const list = orders[i];
    if (!list) return t.join("-");
    return ["o", ...list.map((o) => (o.kind === "deploy" ? `d${o.id}.${o.armies}` : `a${o.from}.${o.to}.${o.armies}`))].join("-");
  });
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

// INSS maps pay by how many of a bonus's territories you hold, through unlabelled bonuses for its combinations of one,
// two or more territories. Those are folded into the labelled bonus they sit in, which then pays the sum of the pieces
// held in full, as war.app adds them up; its value is what holding all of it pays.
export function foldBonuses(map) {
  const labelled = map.bonuses.filter((b) => b.box).map((b) => ({ b, set: new Set(b.territories) }));
  const groups = new Map();
  for (const b of map.bonuses) {
    if (b.box || !b.territories.length) continue;
    const home = labelled.filter((r) => b.territories.every((t) => r.set.has(t))).sort((x, y) => x.set.size - y.set.size)[0];
    if (home) groups.set(home.b.id, [...(groups.get(home.b.id) ?? []), b]);
  }
  const folded = new Map([...groups].filter(([, ps]) => new Set(ps.map((p) => p.territories.length)).size > 1));
  if (!folded.size) return map;
  const gone = new Set([...folded.values()].flat().map((p) => p.id));
  const bonuses = map.bonuses
    .filter((b) => !gone.has(b.id))
    .map((b) => {
      if (!folded.has(b.id)) return b;
      const pieces = [b, ...folded.get(b.id)].map((p) => ({ territories: p.territories, value: p.value }));
      return { ...b, value: pieces.reduce((sum, p) => sum + p.value, 0), pieces };
    });
  const territories = map.territories.map((t) => ({ ...t, bonuses: t.bonuses.filter((id) => !gone.has(id)) }));
  return { ...map, bonuses, territories };
}

export function bonusIncome(b, owned) {
  if (!b.pieces) return b.territories.length && b.territories.every((t) => owned.has(t)) ? b.value : 0;
  return b.pieces.reduce((sum, p) => sum + (p.territories.every((t) => owned.has(t)) ? p.value : 0), 0);
}

function bonusesIncome(map, owned) {
  return map.bonuses.reduce((sum, b) => sum + bonusIncome(b, owned), 0);
}

// What a folded bonus pays for each number of its territories held, as [lowest, highest] over which ones they are.
export function payouts(b) {
  const n = b.territories.length;
  if (!b.pieces || n > 12) return null;
  const out = Array.from({ length: n }, () => [Infinity, -Infinity]);
  for (let mask = 1; mask < 1 << n; mask++) {
    const owned = new Set(b.territories.filter((_, i) => mask & (1 << i)));
    const v = bonusIncome(b, owned);
    const row = out[owned.size - 1];
    row[0] = Math.min(row[0], v);
    row[1] = Math.max(row[1], v);
  }
  return out;
}

export function context({ map, others, defendersOf, settings = SIM_DEFAULTS, track = true }) {
  return { map, others, defendersOf, settings, track, byId: new Map(map.territories.map((t) => [t.id, t])) };
}

export function newPlay(starts, startArmies) {
  return { owned: new Set(starts), armies: new Map(starts.map((id) => [id, startArmies])), pools: [], turn: 0, hurt: new Map() };
}

export function clonePlay(p) {
  return {
    owned: new Set(p.owned),
    armies: new Map(p.armies),
    pools: p.pools.map((q) => ({ left: q.left, held: q.held, deploys: q.deploys && new Map([...q.deploys].map(([k, v]) => [k, { ...v }])) })),
    turn: p.turn,
    hurt: new Map(p.hurt),
  };
}

export function incomeOf(ctx, owned) {
  return territoryIncome(ctx.settings, owned.size) + bonusesIncome(ctx.map, owned);
}

// Each take attacks from a bordering territory held as the turn started; one army stays behind, and what it lacks is
// deployed there. Income a turn doesn't need stays unplaced until a later take can use it: it can go on any territory
// held as that turn started. Where a take could come from several territories, the turn's sources are chosen together
// so the armies already standing cover as much as they can.
export function playTurn(play, list, ctx) {
  if (!Array.isArray(list)) return playOrders(play, list.orders, ctx);
  const { byId, map, others, defendersOf, settings } = ctx;
  const { owned, armies, pools } = play;
  const turn = ++play.turn;
  const before = new Set(owned);
  const holding = finishedBonuses(map, before);
  const income = territoryIncome(settings, before.size) + bonusesIncome(map, before);
  const pool = { left: Math.max(0, income), held: before, deploys: ctx.track ? new Map() : null };
  pools.push(pool);
  const planned = list.map((id) => {
    const t = byId.get(id);
    const defenders = play.hurt.get(id) ?? defendersOf(id);
    let problem = null;
    if (!t) problem = "unknown";
    else if (before.has(id)) problem = "yours";
    else if (others.has(id)) problem = "player";
    else if (!t.next.some((n) => before.has(n))) problem = "far";
    const attack = problem ? null : attackCost(defenders, settings);
    if (!problem && !attack) problem = "huge";
    const options = problem ? [] : t.next.filter((n) => before.has(n)).sort((a, b) => armies.get(b) - armies.get(a) || a - b);
    return { id, defenders, attack, problem, options };
  });
  const sources = chooseSources(planned, armies, pools);
  let short = 0;
  const rows = planned.map(({ id, defenders, attack, problem }, i) => {
    if (problem) return { id, defenders, cost: 0, survivors: 0, from: null, deploy: 0, problem };
    const from = sources[i];
    let need = Math.max(0, attack.cost - (armies.get(from) - 1));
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
    play.hurt.delete(id);
    return { id, defenders, cost: attack.cost, survivors: attack.survivors, from, deploy, problem };
  });
  for (const r of rows) if (!r.problem) owned.add(r.id);
  const done = new Set(holding.map((b) => b.id));
  const finished = finishedBonuses(map, owned).filter((b) => !done.has(b.id));
  const spent = rows.reduce((sum, r) => sum + r.cost, 0);
  const changes = ctx.track ? payChanges(map, before, owned) : null;
  return { turn, income, spent, short, takes: rows, finished, changes, pool };
}

// What a choice of sources costs: armies short (income can't cover them), then armies deployed.
function sourcesCost(planned, sources, armies, pools) {
  const left = pools.map((p) => p.left);
  const spare = new Map();
  let short = 0, deploy = 0;
  planned.forEach(({ attack, problem }, i) => {
    if (problem) return;
    const from = sources[i];
    const has = spare.get(from) ?? armies.get(from) - 1;
    let need = Math.max(0, attack.cost - has);
    deploy += need;
    spare.set(from, has + need - attack.cost);
    for (let k = 0; k < pools.length && need; k++) {
      if (!left[k] || !pools[k].held.has(from)) continue;
      const d = Math.min(need, left[k]);
      left[k] -= d;
      need -= d;
    }
    short += need;
  });
  return short * 1e6 + deploy;
}

const MAX_SOURCE_TRIES = 4096;

// The best sources for a turn's takes: the one with the most armies for each, unless another choice covers more. Every
// choice is tried when there are few enough; ties keep the earlier choice in each take's order.
function chooseSources(planned, armies, pools) {
  const first = planned.map((p) => p.options[0] ?? null);
  const open = planned.map((p, i) => (p.options.length > 1 ? i : -1)).filter((i) => i >= 0);
  if (!open.length) return first;
  const tries = open.reduce((n, i) => n * planned[i].options.length, 1);
  if (tries > MAX_SOURCE_TRIES) return first;
  let best = first, bestCost = sourcesCost(planned, first, armies, pools);
  if (!bestCost) return first;
  const pick = [...first];
  const walk = (k) => {
    if (k === open.length) {
      const cost = sourcesCost(planned, pick, armies, pools);
      if (cost < bestCost) [best, bestCost] = [[...pick], cost];
      return;
    }
    for (const from of planned[open[k]].options) {
      pick[open[k]] = from;
      walk(k + 1);
      if (!bestCost) return;
    }
  };
  walk(0);
  return best;
}

// The bonuses whose pay changed between two sets of territories: finished ones, and folded ones held in part.
function payChanges(map, before, after) {
  const out = [];
  for (const b of map.bonuses) {
    const change = bonusIncome(b, after) - bonusIncome(b, before);
    if (!change) continue;
    const held = b.territories.filter((t) => after.has(t)).length;
    out.push({ bonus: b, change, held, finished: held === b.territories.length });
  }
  return out;
}

// A turn written as war.app orders: deploys first, on territories held as the turn starts and within its income; then
// attacks and transfers in order. Armies that moved this turn can't move again, one army stays behind, and a failed
// attack leaves the neutral with what survived.
function playOrders(play, orders, ctx) {
  const { byId, map, others, defendersOf, settings } = ctx;
  const { owned, armies, pools } = play;
  const turn = ++play.turn;
  const before = new Set(owned);
  const holding = finishedBonuses(map, before);
  const income = territoryIncome(settings, before.size) + bonusesIncome(map, before);
  const pool = { left: 0, held: before, deploys: ctx.track ? new Map() : null };
  pools.push(pool);
  const k = killSettings(settings);
  let deployed = 0;
  const rows = orders.map((o) => ({ ...o }));
  for (const r of rows) {
    if (r.kind !== "deploy") continue;
    const room = Math.max(0, income) - deployed;
    if (!before.has(r.id)) r.problem = "notHeld";
    else if (room < r.armies) r.problem = "overIncome";
    r.used = r.problem === "notHeld" ? 0 : Math.min(r.armies, room);
    if (!r.used) continue;
    deployed += r.used;
    armies.set(r.id, armies.get(r.id) + r.used);
    if (pool.deploys) {
      const entry = pool.deploys.get(r.id) ?? { id: r.id, armies: 0, forTurn: turn };
      entry.armies += r.used;
      pool.deploys.set(r.id, entry);
    }
  }
  const free = new Map([...before].map((id) => [id, armies.get(id)]));
  const spare = (id) => Math.min(free.get(id) ?? 0, (armies.get(id) ?? 0) - 1);
  const takes = [];
  for (const r of rows) {
    if (r.kind !== "move") continue;
    const from = byId.get(r.from);
    if (!owned.has(r.from)) r.problem = "notHeld";
    else if (!from?.next.includes(r.to)) r.problem = "far";
    else if (others.has(r.to)) r.problem = "player";
    r.used = r.problem ? 0 : Math.min(r.armies, spare(r.from));
    if (!r.problem && r.used < 1) r.problem = before.has(r.from) ? "noArmies" : "justTaken";
    if (r.problem) continue;
    armies.set(r.from, armies.get(r.from) - r.used);
    free.set(r.from, free.get(r.from) - r.used);
    if (owned.has(r.to)) {
      armies.set(r.to, armies.get(r.to) + r.used);
      r.result = "moved";
      continue;
    }
    const defenders = play.hurt.get(r.to) ?? defendersOf(r.to);
    const kills = roundHalfUp(r.used * k.offense), lost = Math.min(r.used, roundHalfUp(defenders * k.defense));
    r.defenders = defenders;
    if (kills >= defenders && lost < r.used) {
      owned.add(r.to);
      armies.set(r.to, r.used - lost);
      play.hurt.delete(r.to);
      r.result = "taken";
      r.survivors = r.used - lost;
      takes.push({ id: r.to, defenders, cost: r.used, survivors: r.survivors, from: r.from, deploy: 0, problem: null });
    } else {
      r.result = "failed";
      r.left = Math.max(0, defenders - kills);
      r.back = r.used - lost;
      play.hurt.set(r.to, r.left);
      armies.set(r.from, armies.get(r.from) + r.back);
    }
  }
  const done = new Set(holding.map((b) => b.id));
  const finished = finishedBonuses(map, owned).filter((b) => !done.has(b.id));
  const changes = ctx.track ? payChanges(map, before, owned) : null;
  const spent = takes.reduce((sum, r) => sum + r.cost, 0);
  const out = { turn, income, spent, short: 0, takes, finished, changes, pool, orders: rows, undeployed: Math.max(0, income - deployed) };
  if (ctx.track) Object.assign(out, { start: before, owned: new Set(owned), spare: new Map([...before].map((id) => [id, Math.max(0, spare(id))])) });
  return out;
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
    .filter((b) => b.territories.some(near) && !b.territories.every((t) => mine.has(t)))
    .map((b) => ({ b, gain: b.value - (b.pieces ? bonusIncome(b, mine) : 0) }))
    .filter(({ gain }) => gain > 0)
    .map(({ b, gain }) => {
      const left = b.territories.filter((t) => !mine.has(t));
      const blocked = left.filter((t) => others.has(t));
      const armies = left.filter((t) => !others.has(t)).reduce((sum, t) => sum + (attackCost(defendersOf(t), settings)?.cost ?? 0), 0);
      return { bonus: b, gain, left: left.length, armies, blocked: blocked.length, perIncome: armies / gain };
    })
    .sort((a, c) => (a.blocked > 0) - (c.blocked > 0) || a.perIncome - c.perIncome || a.bonus.name.localeCompare(c.bonus.name));
}
