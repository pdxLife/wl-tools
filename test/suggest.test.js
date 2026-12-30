import { test } from "node:test";
import assert from "node:assert/strict";
import { suggest } from "../planner/suggest.js";
import { simulate } from "../planner/sim.js";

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
const base = { map: MAP, starts: [1], others: new Set(), defendersOf: () => 2, startArmies: 5 };

test("finds the plan with the most income by the chosen turn", () => {
  const r = suggest({ ...base, goal: { kind: "income", turns: 2 } });
  assert.deepEqual(r.takes, [[2], [3]]);
  assert.equal(r.income, 7);
  const sim = simulate({ ...base, takes: r.takes });
  assert.ok(sim.turns.every((t) => t.short === 0 && t.takes.every((x) => !x.problem)), "every take is covered");
});

test("finishes a chosen bonus on the earliest turn", () => {
  const r = suggest({ ...base, goal: { kind: "bonus", bonus: 11, turns: 6 } });
  assert.equal(r.reached, 4, "one step a turn along the row");
  assert.deepEqual(r.takes.flat().slice(-2), [4, 5]);
  assert.equal(suggest({ ...base, goal: { kind: "bonus", bonus: 11, turns: 3 } }).reached, null, "not within 3 turns");
  assert.equal(suggest({ ...base, others: new Set([5]), goal: { kind: "bonus", bonus: 11, turns: 6 } }).error, "blocked");
});

test("keeps the turns before the one it starts from", () => {
  const r = suggest({ ...base, prefix: [[2]], goal: { kind: "income", turns: 2 } });
  assert.deepEqual(r.takes, [[2], [3]]);
  assert.deepEqual(suggest({ ...base, prefix: [[], [2]], goal: { kind: "income", turns: 2 } }).takes, [[], [2]]);
});

test("for the most armies, doesn't attack when it only costs armies before the goal turn", () => {
  const r = suggest({ ...base, goal: { kind: "armies", turns: 1 } });
  assert.deepEqual(r.takes, [[]]);
  assert.equal(r.armies, 10, "5 on the start and 5 income still to place");
});
