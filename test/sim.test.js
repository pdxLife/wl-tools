import { test } from "node:test";
import assert from "node:assert/strict";
import { attackCost, baseIncome, bonusIncome, bonusesNear, compare, deducedStarts, foldBonuses, payouts, playerRole, readArmies, readPlayers, readTakes, readTurns, simulate, writeTurns, templateArmies, templateRules, territoryIncome, writeTakes } from "../planner/sim.js";

// 1-2-3-4-5 in a row; bonus A (+2) is 1, 2, 3 and bonus B (+3) is 4, 5.
const MAP = {
  territories: [
    { id: 1, next: [2] },
    { id: 2, next: [1, 3] },
    { id: 3, next: [2, 4] },
    { id: 4, next: [3, 5] },
    { id: 5, next: [4] },
  ],
  bonuses: [
    { id: 10, name: "A", value: 2, territories: [1, 2, 3] },
    { id: 11, name: "B", value: 3, territories: [4, 5] },
  ],
};

test("reads the players at turn 1, you first", () => {
  const players = readPlayers(new URLSearchParams("st=1-2,4-5,,3&sn=KKND|Bob||Eve&sc=943E3E-00ff00-zz&sm=0-1-0-1"));
  assert.deepEqual(players.map((p) => p.starts), [[1, 2], [4, 5], [], [3]]);
  assert.deepEqual(players.map((p) => p.name), ["KKND", "Bob", "Player 3", "Eve"]);
  assert.deepEqual(players.map((p) => p.color), ["#943e3e", "#00ff00", null, null]);
  assert.deepEqual(players.map((_, i) => playerRole(players, i)), ["you", "opponent", "teammate", "opponent"]);
  assert.equal(readPlayers(new URLSearchParams("m=2")), null);
  assert.deepEqual(readPlayers(new URLSearchParams("st=1-2,2-3")).map((p) => p.starts), [[1, 2], [3]], "a territory has one owner");
  const noTeams = readPlayers(new URLSearchParams("st=1,2,3"));
  assert.deepEqual(noTeams.map((_, i) => playerRole(noTeams, i)), ["you", "opponent", "opponent"]);
});

test("reads armies and takes, and writes takes back", () => {
  assert.deepEqual([...readArmies("3.5-4.0-x.2-7")], [[3, 5], [4, 0]]);
  assert.deepEqual(readTakes("3-4,,5,3,,"), [[3, 4], [], [5]]);
  assert.equal(writeTakes([[3, 4], [], [5], []]), "3-4,,5");
  assert.equal(writeTakes([[], []]), "");
});

test("an attack costs what the Attack page says, with no luck and straight rounding", () => {
  assert.deepEqual(attackCost(2), { cost: 3, survivors: 2 });
  assert.deepEqual(attackCost(4), { cost: 6, survivors: 3 });
  assert.deepEqual(attackCost(0), { cost: 1, survivors: 1 });
  assert.deepEqual(attackCost(2, { income: 5, offense: 100, defense: 0 }), { cost: 2, survivors: 2 });
});

test("simulates income, deployments and bonuses turn by turn", () => {
  const { turns, owned, income, armies } = simulate({
    map: MAP, starts: [1], takes: [[2], [3], [4]], others: new Set(), defendersOf: () => 2, startArmies: 5,
  });
  assert.deepEqual(turns.map((t) => [t.income, t.spent, t.short, t.free]), [
    [5, 3, 0, 5],
    [5, 3, 0, 3],
    [7, 3, 0, 5],
  ]);
  assert.deepEqual(turns[0].takes.map((r) => [r.from, r.deploy, r.survivors]), [[1, 0, 2]], "the start's 4 spare armies are enough");
  assert.deepEqual(turns[1].deploys, [{ id: 2, armies: 2, forTurn: 2 }], "2 has 1 army to spare, so 2 are deployed there");
  assert.deepEqual(turns[1].finished.map((b) => b.name), ["A"], "bonus A is finished on turn 2 and pays from turn 3");
  assert.deepEqual([...owned].sort(), [1, 2, 3, 4]);
  assert.equal(income, 7);
  assert.deepEqual([armies.get(1), armies.get(2), armies.get(3), armies.get(4)], [2, 1, 1, 2]);
});

test("income a turn doesn't need is deployed then for a later take", () => {
  const { turns } = simulate({ map: MAP, starts: [1], takes: [[], [2]], others: new Set(), defendersOf: () => 2, startArmies: 1 });
  assert.deepEqual(turns[0].deploys, [{ id: 1, armies: 3, forTurn: 2 }]);
  assert.equal(turns[0].free, 2);
  assert.deepEqual(turns[1].deploys, []);
  assert.equal(turns[1].free, 5);
  assert.equal(turns[1].short, 0);
});

test("a later take can't use income from before its source was held", () => {
  const { turns } = simulate({ map: MAP, starts: [1], takes: [[2], [3]], others: new Set(), defendersOf: () => 2, startArmies: 4 });
  assert.equal(turns[0].free, 5);
  assert.deepEqual(turns[1].deploys, [{ id: 2, armies: 2, forTurn: 2 }], "turn 1's income can't go on 2, taken that turn");
});

test("attacks from the bordering territory with the most armies to spare", () => {
  const { turns } = simulate({ map: MAP, starts: [2, 4], takes: [[3]], others: new Set(), defendersOf: () => 2, startArmies: 2 });
  assert.equal(turns[0].takes[0].from, 2, "a tie goes to the lower ID");
  const after = simulate({ map: MAP, starts: [2, 4], takes: [[1], [3]], others: new Set(), defendersOf: () => 2, startArmies: 2 });
  assert.equal(after.turns[1].takes[0].from, 4, "2 sent its armies to 1 on turn 1");
});

test("flags takes that are too far, already yours or another player's, and armies you don't have", () => {
  const { turns } = simulate({
    map: MAP, starts: [1], takes: [[3, 1, 2], [5, 4]], others: new Set([5]), defendersOf: (id) => (id === 4 ? 10 : 2), startArmies: 1,
  });
  assert.deepEqual(turns[0].takes.map((r) => r.problem), ["far", "yours", null]);
  assert.equal(turns[0].spent, 3);
  assert.deepEqual(turns[0].deploys, [{ id: 1, armies: 3, forTurn: 1 }]);
  assert.deepEqual(turns[1].takes.map((r) => r.problem), ["player", "far"]);
  const short = simulate({ map: MAP, starts: [1], takes: [[2]], others: new Set(), defendersOf: () => 10, startArmies: 1 });
  assert.equal(short.turns[0].short, 11);
  assert.equal(short.turns[0].free, 0);
});

test("compares two plans turn by turn, each as if the other weren't there", () => {
  const run = (starts, takes) => simulate({ map: MAP, starts, takes, others: new Set(), defendersOf: () => 2, startArmies: 5 });
  const mine = run([1], [[2], [3]]);
  const theirs = run([5], [[4], [3]]);
  const c = compare(MAP, mine, theirs);
  assert.deepEqual(c.turns.map((t) => [t.mine, t.theirs]), [[5, 5], [5, 8]]);
  assert.deepEqual(c.turns.map((t) => t.theirsFinished.map((b) => b.name)), [["B"], []]);
  assert.deepEqual(c.bonuses.map((b) => [b.bonus.name, b.mine, b.theirs]), [["A", 2, null]], "B is theirs alone");
  assert.deepEqual(c.territories, [{ id: 3, mine: 2, theirs: 2 }]);
  assert.deepEqual([c.mine, c.theirs], [{ income: 7, territories: 3 }, { income: 8, territories: 3 }]);

  const short = compare(MAP, run([1], [[2]]), run([4, 5], [[3], [2]]));
  assert.deepEqual(short.turns.map((t) => [t.mine, t.minePlanned, t.theirs]), [[5, true, 8], [5, false, 8]], "a plan that ends keeps its income");
  assert.deepEqual(short.bonuses.map((b) => [b.bonus.name, b.mine, b.theirs]), [["A", null, null]]);
  assert.equal(run([4, 5], []).held[0].name, "B", "a bonus held from the start");
  const held = compare(MAP, run([1], [[2], [3], [4]]), run([4, 5], []));
  assert.deepEqual(held.bonuses.map((b) => [b.bonus.name, b.mine, b.theirs]), [["B", null, 0]]);
});

test("lists the bonuses near you by armies per income, with other players' last", () => {
  const near = bonusesNear({ map: MAP, mine: new Set([3]), others: new Set([5]), defendersOf: () => 2 });
  assert.deepEqual(near.map((n) => [n.bonus.name, n.left, n.armies, n.blocked]), [["A", 2, 6, 0], ["B", 2, 3, 1]]);
  assert.deepEqual(bonusesNear({ map: MAP, mine: new Set([1, 2, 3]), others: new Set(), defendersOf: () => 2 }).map((n) => n.bonus.name), ["B"]);
});

test("works out other players' starts from the picks above your lowest start", () => {
  assert.deepEqual(deducedStarts([1, 2, 3, 4, 5, 6], [1, 4]), [2, 3]);
  assert.deepEqual(deducedStarts([1, 2, 3, 4], [1, 2]), [], "got the top of the list");
  assert.deepEqual(deducedStarts([1, 2, 3], [9]), [], "random starts only");
  assert.deepEqual(deducedStarts([1, 2, 3], [3, 9]), [1, 2]);
  assert.deepEqual(deducedStarts([], [3]), []);
});

test("reads the base income from a template's strategy line", () => {
  assert.equal(baseIncome("3x6 · neutrals 3/2 · wastelands 35 of 2 · base +5 · 0% WR · cyclic"), 5);
  assert.equal(baseIncome("8x3 · neutrals 2/2 · wastelands 173 of 2 · base 0 · 0% SR · cyclic"), 0);
  assert.equal(baseIncome("4x4 · base -2"), -2);
  assert.equal(baseIncome("4x4 · no base"), null);
  assert.equal(baseIncome(undefined), null);
});

test("reads the armies on starts, neutrals and unpicked starts from a template's strategy line", () => {
  assert.deepEqual(templateArmies("3x6 · neutrals 3/2 · wastelands 35 of 2 · base +5 · 0% WR · cyclic"), { starts: 6, neutral: 3, unpicked: 2 });
  assert.deepEqual(templateArmies("3x4 · neutrals 2/0 · wastelands 7 of 4 · base +5"), { starts: 4, neutral: 2, unpicked: 0 });
  assert.deepEqual(templateArmies("base +5 · cyclic"), { starts: null, neutral: null, unpicked: null });
  assert.deepEqual(templateArmies(undefined), { starts: null, neutral: null, unpicked: null });
});

test("unpicked starts with more armies cost more to take", () => {
  const map = { territories: [1, 2, 3].map((id) => ({ id, next: [1, 2, 3].filter((n) => Math.abs(n - id) === 1), bonuses: [] })), bonuses: [] };
  const run = (unpicked) => simulate({ map, starts: [1], takes: [[2]], others: new Set(), defendersOf: (id) => (id === 2 ? unpicked : 2), startArmies: 6 }).turns[0].takes[0];
  assert.deepEqual([run(0).cost, run(0).deploy], [1, 0]);
  assert.deepEqual([run(2).cost, run(2).deploy], [3, 0]);
  assert.deepEqual([run(4).cost, run(4).deploy], [6, 1]);
});

const inss = () => {
  const piece = (id, name, value, territories) => ({ id, name, value, color: null, territories, box: null });
  return {
    territories: [1, 2, 3, 4].map((id) => ({ id, d: "", c: [0, 0], next: [id - 1, id + 1].filter((n) => n >= 1 && n <= 4), bonuses: id < 4 ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : [10] })),
    bonuses: [
      { id: 1, name: "Marbrand", value: 1, color: null, territories: [1, 2, 3], box: [0, 0, 10, 10] },
      piece(2, "Marbrand Neg", -1, [1, 2, 3]),
      piece(3, "1T A", -2, [1]),
      piece(4, "1T B", -2, [2]),
      piece(5, "1T C", -2, [3]),
      piece(6, "2T AB", 5, [1, 2]),
      piece(7, "2T AC", 5, [1, 3]),
      piece(8, "2T BC", 5, [2, 3]),
      piece(9, "3T ABC", -8, [1, 2, 3]),
      { id: 10, name: "Solo", value: 2, color: null, territories: [4], box: [0, 0, 10, 10] },
    ],
  };
};

test("an INSS bonus's hidden pieces fold into it and pay by how many of its territories are held", () => {
  const map = foldBonuses(inss());
  assert.deepEqual(map.bonuses.map((b) => [b.name, b.value]), [["Marbrand", 1], ["Solo", 2]]);
  assert.deepEqual(map.territories[0].bonuses, [1]);
  const marbrand = map.bonuses[0];
  assert.deepEqual([[], [1], [1, 2], [1, 2, 3]].map((own) => bonusIncome(marbrand, new Set(own))), [0, -2, 1, 1]);
  assert.deepEqual(payouts(marbrand), [[-2, -2], [1, 1], [1, 1]]);
  assert.equal(payouts(map.bonuses[1]), null);
});

test("income and each turn's pay changes count bonuses held in part", () => {
  const map = foldBonuses(inss());
  const sim = simulate({ map, starts: [4], takes: [[3], [2], [1]], others: new Set(), defendersOf: () => 1, startArmies: 20, settings: { income: 5, offense: 60, defense: 70 } });
  assert.deepEqual(sim.turns.map((t) => t.income), [7, 5, 8]);
  assert.equal(sim.income, 8);
  assert.deepEqual(sim.turns.map((t) => t.changes.map((c) => [c.bonus.name, c.held, c.change, c.finished])), [[["Marbrand", 1, -2, false]], [["Marbrand", 2, 3, false]], []]);
});

test("bonuses near you count what finishing an INSS bonus adds to what it pays now", () => {
  const map = foldBonuses(inss());
  const near = (owned) => bonusesNear({ map, mine: new Set(owned), others: new Set(), defendersOf: () => 2 }).map((n) => [n.bonus.name, n.gain]);
  assert.deepEqual(near([4]), [["Marbrand", 1]]);
  assert.deepEqual(near([4, 3]), [["Marbrand", 3]]);
  assert.deepEqual(near([4, 3, 2]), [], "finishing it from 2 of 3 adds nothing");
});

test("maps without INSS pieces are left as they are", () => {
  const plain = inss();
  plain.bonuses = plain.bonuses.filter((b) => b.territories.length !== 2);
  plain.bonuses = plain.bonuses.filter((b) => b.box || b.territories.length === 1);
  assert.equal(foldBonuses(plain), plain, "single-territory pieces only, like World of Earthsea's castles");
});

test("reads kill rates and an army per territories from a template's strategy line", () => {
  assert.deepEqual(templateRules("6x3 · neutrals 2/2 · base +4 · 0% SR · cyclic · light fog · +1 per 2 territories"), { offense: null, defense: null, per: 2 });
  assert.deepEqual(templateRules("5x3 · base +3 · 0% SR · cyclic · kill rates 75%/50%"), { offense: 75, defense: 50, per: null });
  assert.deepEqual(templateRules(undefined), { offense: null, defense: null, per: null });
});

test("an army per territories pays when it beats the base income, as on French Brawl", () => {
  const brawl = { income: 4, per: 2 };
  assert.deepEqual([6, 9, 10, 11, 12, 13].map((n) => territoryIncome(brawl, n)), [4, 4, 5, 5, 6, 6]);
  assert.deepEqual([4, 5, 10, 15].map((n) => territoryIncome({ income: 0, per: 5 }, n)), [0, 1, 2, 3]);
  assert.equal(territoryIncome({ income: 5, per: 0 }, 40), 5);
});

test("a turn's takes share out the sources so no take is left short by an earlier one", () => {
  const map = {
    territories: [
      { id: 1, next: [3, 4], bonuses: [] },
      { id: 2, next: [3], bonuses: [] },
      { id: 3, next: [1, 2], bonuses: [] },
      { id: 4, next: [1], bonuses: [] },
    ],
    bonuses: [],
  };
  const turn = simulate({ map, starts: [1, 2], takes: [[3, 4]], others: new Set(), defendersOf: () => 2, startArmies: 3, settings: { income: 2, offense: 60, defense: 70 } }).turns[0];
  assert.equal(turn.short, 0);
  assert.deepEqual(turn.takes.map((r) => [r.id, r.from, r.deploy]), [[3, 2, 1], [4, 1, 1]]);
});

test("turns written as orders read and write back, beside turns of takes", () => {
  const v = "3-4,o-d1.2-a1.5.4-a2.1.1,7";
  const { takes, orders } = readTurns(v);
  assert.deepEqual(takes, [[3, 4], [], [7]]);
  assert.deepEqual(orders, [null, [{ kind: "deploy", id: 1, armies: 2 }, { kind: "move", from: 1, to: 5, armies: 4 }, { kind: "move", from: 2, to: 1, armies: 1 }], null]);
  assert.equal(writeTurns(takes, orders), v);
  assert.deepEqual(readTurns("o").orders, [[]]);
  assert.equal(writeTurns([[]], [[]]), "o");
  assert.deepEqual(readTurns("o-d1.0-a1.1.3-x-a1.2.0").orders, [[]]);
});

test("orders deploy, attack and move as war.app does, and a failed attack leaves the neutral hurt", () => {
  const map = {
    territories: [
      { id: 1, next: [2, 3, 4], bonuses: [] },
      { id: 2, next: [1], bonuses: [] },
      { id: 3, next: [1], bonuses: [] },
      { id: 4, next: [1, 5], bonuses: [] },
      { id: 5, next: [4], bonuses: [] },
    ],
    bonuses: [],
  };
  const settings = { income: 5, offense: 60, defense: 70 };
  const orders = [
    { kind: "deploy", id: 1, armies: 4 },
    { kind: "move", from: 1, to: 2, armies: 3 },
    { kind: "move", from: 1, to: 3, armies: 2 },
    { kind: "move", from: 2, to: 1, armies: 1 },
    { kind: "move", from: 1, to: 5, armies: 1 },
    { kind: "deploy", id: 4, armies: 2 },
  ];
  const sim = simulate({ map, starts: [1], takes: [{ orders }, [3]], others: new Set(), defendersOf: () => 2, startArmies: 3, settings });
  const [first, second] = sim.turns;
  assert.deepEqual(first.orders.map((o) => o.problem ?? o.result), [undefined, "taken", "failed", "justTaken", "far", "notHeld"]);
  assert.deepEqual([first.orders[1].survivors, first.orders[2].left, first.orders[2].back], [2, 1, 1]);
  assert.equal(first.undeployed, 1);
  assert.deepEqual(first.takes.map((r) => r.id), [2]);
  assert.deepEqual(second.takes.map((r) => [r.id, r.defenders]), [[3, 1]]);
  assert.equal(sim.armies.get(1), 3 + 4 - 3 - 2 + 1 - 2 + 0);
});
