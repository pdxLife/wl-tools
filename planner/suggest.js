import { attackCost, clonePlay, context, incomeOf, newPlay, playTurn } from "./sim.js";

export const GOALS = ["income", "armies", "bonus"];
export const SEARCH = { beam: 120, atoms: 8, most: 5 };

function setup({ map, others, defendersOf, settings, goal }) {
  const ctx = context({ map, others, defendersOf, settings, track: false });
  ctx.cost = new Map(map.territories.map((t) => [t.id, others.has(t.id) ? null : attackCost(defendersOf(t.id), settings)?.cost ?? null]));
  ctx.bonusesOf = new Map(map.territories.map((t) => [t.id, []]));
  for (const b of map.bonuses) if (b.value > 0) for (const t of b.territories) ctx.bonusesOf.get(t)?.push(b);
  ctx.open = map.bonuses.filter((b) => b.value > 0 && b.territories.length && b.territories.every((t) => ctx.cost.get(t) !== null));
  if (goal.kind === "bonus") {
    ctx.target = map.bonuses.find((b) => b.id === goal.bonus) ?? null;
    ctx.dist = distances(ctx, ctx.target?.territories ?? []);
  }
  return ctx;
}

function distances(ctx, from) {
  const dist = new Map(from.map((id) => [id, 0]));
  let edge = [...from];
  while (edge.length) {
    const next = [];
    for (const id of edge) for (const n of ctx.byId.get(id)?.next ?? []) if (!dist.has(n)) dist.set(n, dist.get(id) + 1), next.push(n);
    edge = next;
  }
  return dist;
}

function left(ctx, b, owned) {
  return b.territories.reduce((sum, t) => sum + (owned.has(t) ? 0 : ctx.cost.get(t)), 0);
}

// How much a take is worth before it pays: the best bonus it helps finish, by income per army still to spend there.
function rank(ctx, id, owned) {
  let best = 0;
  for (const b of ctx.bonusesOf.get(id)) {
    if (!ctx.open.includes(b)) continue;
    best = Math.max(best, b.value / Math.max(1, left(ctx, b, owned)));
  }
  if (ctx.target?.territories.includes(id)) best += 10;
  else if (ctx.target) best += 1 / (1 + (ctx.dist.get(id) ?? 99));
  return best;
}

function* subsets(atoms, budget, most) {
  const pick = [];
  function* walk(from, spent) {
    yield [...pick];
    if (pick.length === most) return;
    for (let i = from; i < atoms.length; i++) {
      if (spent + atoms[i].cost > budget) continue;
      pick.push(atoms[i].id);
      yield* walk(i + 1, spent + atoms[i].cost);
      pick.pop();
    }
  }
  yield* walk(0, 0);
}

function candidates(ctx, play, search) {
  const { owned, armies, pools } = play;
  const frontier = new Map();
  for (const id of owned) {
    for (const n of ctx.byId.get(id)?.next ?? []) {
      if (owned.has(n) || frontier.has(n) || ctx.cost.get(n) == null) continue;
      frontier.set(n, ctx.cost.get(n));
    }
  }
  let budget = incomeOf(ctx, owned) + pools.reduce((sum, p) => sum + p.left, 0);
  for (const id of owned) if (ctx.byId.get(id)?.next.some((n) => frontier.has(n))) budget += armies.get(id) - 1;
  const atoms = [...frontier]
    .map(([id, cost]) => ({ id, cost, rank: rank(ctx, id, owned) }))
    .sort((a, b) => b.rank - a.rank || a.cost - b.cost || a.id - b.id)
    .slice(0, search.atoms);
  return subsets(atoms, budget, search.most);
}

function totalArmies(play) {
  let sum = 0;
  for (const [id, n] of play.armies) if (play.owned.has(id)) sum += n;
  return sum + play.pools.reduce((s, p) => s + p.left, 0);
}

function potential(ctx, owned) {
  let sum = 0;
  for (const b of ctx.open) {
    const have = b.territories.filter((t) => owned.has(t)).length;
    if (have && have < b.territories.length) sum += b.value * (have / b.territories.length) ** 2;
  }
  return sum;
}

function targetGap(ctx, owned) {
  const b = ctx.target;
  let near = Infinity;
  for (const id of owned) near = Math.min(near, ctx.dist.get(id) ?? Infinity);
  return left(ctx, b, owned) + 4 * Math.max(0, near - 1);
}

// The position's worth for the goal: exact once the plan's last turn is played, a guess at what it leads to before.
function score(ctx, play, goal, last) {
  const income = incomeOf(ctx, play.owned);
  const armies = totalArmies(play);
  const ahead = goal.turns - play.turn;
  if (goal.kind === "armies") return last ? armies + income * 1e-3 : armies + (income + potential(ctx, play.owned)) * ahead;
  if (goal.kind === "bonus") return -targetGap(ctx, play.owned) * 100 + income + armies * 1e-2;
  return last ? income + armies * 1e-3 : income + potential(ctx, play.owned) + armies * 1e-2;
}

function keyOf(play) {
  return [...play.owned].sort((a, b) => a - b).join("-");
}

// Beam search over whole turns against neutrals. Positions are kept by the territories held, the best of each, and
// every turn's takes must be covered in full by the deployment model (playTurn), so a found plan is one you can play.
export function suggest({ map, starts, prefix = [], others, defendersOf, startArmies, settings, goal, search = SEARCH }) {
  const ctx = setup({ map, others, defendersOf, settings, goal });
  if (goal.kind === "bonus" && (!ctx.target || !ctx.open.includes(ctx.target))) return { takes: prefix, reached: null, error: "blocked" };
  const root = newPlay(starts, startArmies);
  for (const list of prefix) playTurn(root, list, ctx);
  const done = (play) => goal.kind === "bonus" && ctx.target.territories.every((t) => play.owned.has(t));
  if (done(root)) return { takes: prefix, reached: root.turn };
  let beam = [{ play: root, takes: prefix.map((t) => (Array.isArray(t) ? [...t] : t)), score: 0, key: keyOf(root) }];
  let plays = 0;
  while (beam[0].play.turn < goal.turns) {
    const last = beam[0].play.turn + 1 === goal.turns;
    const next = new Map();
    for (const node of beam) {
      for (const list of candidates(ctx, node.play, search)) {
        const play = clonePlay(node.play);
        const turn = playTurn(play, list, ctx);
        plays++;
        if (turn.short > 0) continue;
        const key = keyOf(play);
        const value = score(ctx, play, goal, last || done(play));
        const seen = next.get(key);
        if (seen && seen.score >= value) continue;
        next.set(key, { play, takes: [...node.takes, list], score: value, key });
      }
    }
    beam = [...next.values()].sort((a, b) => b.score - a.score || (a.key < b.key ? -1 : a.key > b.key ? 1 : 0)).slice(0, search.beam);
    const finished = beam.filter((n) => done(n.play));
    if (finished.length) return { takes: finished[0].takes, reached: finished[0].play.turn, plays };
  }
  const best = beam[0];
  return { takes: best.takes, reached: goal.kind === "bonus" ? null : best.play.turn, plays, income: incomeOf(ctx, best.play.owned), armies: totalArmies(best.play) };
}
