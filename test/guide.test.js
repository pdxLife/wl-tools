import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (name) => readFileSync(new URL(`../maker/${name}`, import.meta.url), "utf8");
const page = read("index.html"), from = page.indexOf('<aside id="guide"'), to = page.indexOf("</aside>", from);
const guide = page.slice(from, to), rest = page.slice(0, from) + page.slice(to) + read("app.js");

test("every More link has a part of the guide to open", () => {
  const steps = [...page.matchAll(/data-step="(\w+)"/g)].map((m) => m[1]);
  const links = [...page.matchAll(/data-guide="(\w+)"/g)].map((m) => m[1]);
  assert.equal(steps.length, 6);
  assert.ok(links.length);
  for (const name of [...steps, ...links]) assert.ok(guide.includes(`id="guide-${name}"`), name);
});

test("the guide only names buttons and fields that exist", () => {
  const names = [...guide.matchAll(/<b>(.*?)<\/b>/g)].map((m) => m[1]);
  assert.ok(names.length > 20);
  assert.deepEqual(names.filter((name) => !rest.includes(name)), []);
});
