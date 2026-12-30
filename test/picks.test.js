import { test } from "node:test";
import assert from "node:assert/strict";
import { GAMES, combinations, listLengths, lostTogether, maskOf, maxStarts, regionReport, resultFor, slotOrder } from "../picks/picks.js";

const key = (picks) => picks.join("-");
const onlySeat = (r, seat) => r.seats.every((p, i) => !p === (i !== seat));

function byPicks(rows) {
  return new Map(rows.filter((r) => !r.randoms).map((r) => [key(r.picks), r]));
}

test("1v1 slots go first, second, second, first, first, ...", () => {
  assert.deepEqual(slotOrder(4), [0, 1, 1, 0, 0, 1, 1, 0]);
});

test("slots snake back and forth with more players", () => {
  assert.deepEqual(slotOrder(2, 4), [0, 1, 2, 3, 3, 2, 1, 0]);
  assert.deepEqual(slotOrder(3, 6), [0, 1, 2, 3, 4, 5, 5, 4, 3, 2, 1, 0, 0, 1, 2, 3, 4, 5]);
});

test("3 starts of 6: which results tell who picked first", () => {
  const rows = byPicks(combinations(3, 6));
  assert.ok(onlySeat(rows.get("1-4-5"), 0));
  for (const k of ["1-2-6", "1-3-6", "2-3-4", "2-3-5", "2-3-6"]) assert.ok(onlySeat(rows.get(k), 1), k);
  const onlyOne = [...rows.values()].filter((r) => !r.seats[0] !== !r.seats[1]).map((r) => key(r.picks)).sort();
  assert.deepEqual(onlyOne, ["1-2-6", "1-3-6", "1-4-5", "2-3-4", "2-3-5", "2-3-6"]);
});

test("4 starts: losing 2 and 3 gives 1, 4, 5 and means you picked first", () => {
  const rows = combinations(4, 8).filter((r) => r.picks.includes(1) && !r.picks.includes(2) && !r.picks.includes(3));
  assert.ok(rows.length > 0);
  for (const r of rows) {
    assert.deepEqual(r.picks.slice(0, 3), [1, 4, 5]);
    assert.ok(onlySeat(r, 0));
  }
});

test("4 starts: losing 3, 4 and 5 gives 1, 2, 6, 7 and means you picked second", () => {
  const rows = combinations(4, 8).filter((r) => [1, 2].every((p) => r.picks.includes(p)) && ![3, 4, 5].some((p) => r.picks.includes(p)));
  assert.equal(rows.length, 1);
  assert.deepEqual(rows[0].picks, [1, 2, 6, 7]);
  assert.ok(onlySeat(rows[0], 1));
});

test("4 starts: losing just 3 and 4 gives 1, 2 and 5", () => {
  const rows = combinations(4, 8).filter((r) => r.picks.slice(0, 3).join() === "1,2,5");
  assert.ok(rows.length > 0);
});

test("3 starts: losing pick 1 can give you 2 and 3", () => {
  const rows = combinations(3, 6).filter((r) => !r.picks.includes(1));
  assert.ok(rows.some((r) => r.picks[0] === 2 && r.picks[1] === 3));
});

for (const starts of [3, 4, 5, 6]) {
  test(`${starts} starts: the only three of the first five you can lose together`, () => {
    const lost = lostTogether(combinations(starts, 2 * starts), 5, 3);
    assert.deepEqual(lost.map((l) => key(l.picks)), ["1-4-5", "2-4-5", "3-4-5"]);
    for (const l of lost) assert.deepEqual(l.seats, [false, true]);
  });
}

test("picks 2, 3 and 4 in one region always give you one there", () => {
  for (const starts of [3, 4, 5]) {
    const rows = combinations(starts, 2 * starts);
    for (const region of [[2, 3, 4], [2, 3, 5]]) {
      const rep = regionReport(rows, maskOf(region));
      assert.ok(rep.every((r) => r.min >= 1), `${starts} ${region}`);
    }
  }
});

test("a short list can run out and give a random start", () => {
  const rows = combinations(3, 3);
  assert.ok(rows.some((r) => r.randoms > 0));
});

test("4 players: seat 1 always gets pick 1", () => {
  for (const r of combinations(3, 12, 4)) if (r.seats[0]) assert.equal(r.picks[0], 1);
});

test("4 players: seat 4 picks twice in a row and always gets two of the first five", () => {
  for (const r of combinations(3, 12, 4)) {
    if (r.seats[3]) assert.ok(r.picks.filter((p) => p <= 5).length >= 2, key(r.picks));
  }
});

test("4 players, 2 starts: 1 and 8 means seat 1, 1 and 2 can come from any seat", () => {
  const rows = byPicks(combinations(2, 8, 4));
  assert.ok(onlySeat(rows.get("1-8"), 0));
  assert.ok(rows.get("1-2").seats.every(Boolean));
});

test("6 players, 2 starts: from the last seat your two picks always come from the first seven", () => {
  for (const r of combinations(2, 12, 6)) if (r.seats[5]) assert.ok(r.picks.every((p) => p <= 7), key(r.picks));
});

for (const players of [3, 4, 6]) {
  test(`${players} players: some results tell you that you picked first`, () => {
    const rows = combinations(2, 2 * players, players);
    assert.ok(rows.some((r) => onlySeat(r, 0)));
  });
}

test("every format at its largest setting finishes quickly", () => {
  for (const players of new Set(GAMES.map((g) => g.players))) {
    const starts = maxStarts(players);
    const lengths = listLengths(starts, players);
    const t = performance.now();
    combinations(starts, lengths[lengths.length - 1], players);
    const ms = performance.now() - t;
    assert.ok(ms < 6000, `${players} players took ${Math.round(ms)} ms`);
  }
});

test("finds the result for the picks you got", () => {
  const rows = combinations(4, 8);
  assert.ok(resultFor(rows, [1, 2, 3, 4], 4).seats.every(Boolean));
  const second = resultFor(rows, [2, 3, 4, 5], 4);
  assert.ok(onlySeat(second, 1));
  assert.equal(resultFor(rows, [1, 2], 4), undefined);
  const short = combinations(2, 3);
  assert.equal(resultFor(short, [1], 2).randoms, 1);
});
