import assert from "node:assert/strict";
import test from "node:test";
import { farLinks } from "../planner/links.js";

const square = (id, x, y, next) => ({ id, d: `M${x} ${y}L${x + 10} ${y}L${x + 10} ${y + 10}L${x} ${y + 10}Z`, next });

test("links neighbours that don't touch, from their nearest corners", () => {
  const map = { size: [200, 100], lines: [], territories: [square(1, 0, 0, [2, 3]), square(2, 10, 0, [1]), square(3, 50, 0, [1])] };
  assert.deepEqual(farLinks(map), [{ a: 1, b: 3, ends: [10, 0, 50, 0] }]);
});

test("leaves out pairs the map already joins with a line", () => {
  const map = { size: [200, 100], lines: [[11, 5, 49, 5]], territories: [square(1, 0, 0, [3]), square(3, 50, 0, [1])] };
  assert.deepEqual(farLinks(map), []);
});

test("a link across more than half the map goes round the edges", () => {
  const map = { size: [200, 100], lines: [], territories: [square(1, 5, 20, [2]), square(2, 185, 40, [1])] };
  assert.deepEqual(farLinks(map), [{ a: 1, b: 2, ends: [5, 20, 0, 30] }, { a: 1, b: 2, ends: [195, 40, 200, 30] }]);
});
