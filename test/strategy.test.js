import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { matchTemplates, parseStrategyCard, parseStrategyLinks } from "../scripts/strategy.js";
import { STRATEGY } from "../picks/strategy.js";
import { TEMPLATES } from "../picks/templates.js";

const fixture = (name) => readFileSync(new URL(`fixtures/${name}`, import.meta.url), "utf8");

test("lists each template's strategy card once", () => {
  assert.deepEqual(parseStrategyLinks(fixture("strategy-list.html")), [
    { path: "/ladders/mtl/templates/1524816", id: 1524816, ladder: true },
    { path: "/templates/1006748", id: 1006748, ladder: false },
    { path: "/templates/1525284", id: 1525284, ladder: false },
    { path: "/templates/940673", id: 940673, ladder: false },
  ]);
});

test("reads a strategy card", () => {
  const c = parseStrategyCard(fixture("strategy-ladder-card.html"));
  assert.equal(c.name, "Aseridith Islands");
  assert.equal(c.glance, "8x3 · neutrals 2/2 · wastelands 173 of 2 · base 0 · 0% SR · cyclic");
  assert.equal(c.cards, "reinforcement +3 in 1 piece, 2 at the start · order priority · sanctions · blockade 200%");
  assert.match(c.summary, /^An INSS template with no base income/);
  assert.equal(c.tips.length, 6);
  assert.equal(c.tips[3], "You get 8 picks of 3 armies, and almost everything else is wastelands of 2.");
  assert.deepEqual(c.games, [
    { id: 37108411, text: "The example game the template's maker showed when proposing it." },
    { id: 44849224, text: "Game 41 of Rufus and Octane's best-of-51 series, won by Octane." },
  ]);
});

test("leaves the top games and sources on the site", () => {
  const c = parseStrategyCard(fixture("strategy-ladder-card.html"));
  const all = JSON.stringify(c);
  assert.ok(!all.includes("Eraserhead"));
  assert.ok(!all.includes("PapaMarsh"));
});

test("reads a card with only one kind of card", () => {
  const c = parseStrategyCard(fixture("strategy-card.html"));
  assert.equal(c.name, "Battle for Middle Earth");
  assert.equal(c.cards, "blockade 350%");
  assert.ok(c.tips.length > 5);
  assert.ok(c.tips.every((t) => !/[<>]/.test(t)));
});

test("matches ladder cards to the picks list by name", () => {
  const cards = [
    { id: 940673, ladder: false, name: "Battle for Middle Earth" },
    { id: 1524816, ladder: true, name: "Aseridith Islands" },
    { id: 1, ladder: true, name: "Nowhere" },
  ];
  const templates = [
    { id: 940673, name: "1v1 Battle for Middle Earth", game: "1v1" },
    { id: 1574560, name: "1v1 Aseridith Islands", game: "1v1" },
  ];
  const m = matchTemplates(cards, templates);
  assert.deepEqual([...m.keys()], [940673, 1574560]);
});

test("every saved strategy belongs to a template on the picks list", () => {
  const ids = new Set(TEMPLATES.map((t) => t.id));
  assert.ok(STRATEGY.size >= 40);
  for (const [id, s] of STRATEGY) {
    assert.ok(ids.has(id), `${id} ${s.name}`);
    assert.match(s.url, /^https:\/\/custom\.wl-stats\.com\/(ladders\/mtl\/)?templates\/\d+#strategy$/);
    assert.ok(s.tips.length && s.glance && s.summary, s.name);
  }
});
