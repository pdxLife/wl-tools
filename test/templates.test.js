import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { GAMES, maxStarts } from "../picks/picks.js";
import { TEMPLATES } from "../picks/templates.js";
import { decode, parseTemplateList, parseTemplateSettings, toTemplate } from "../scripts/wlstats.js";

const fixture = (name) => readFile(new URL(`./fixtures/${name}`, import.meta.url), "utf8");
const playersOf = (game) => GAMES.find((g) => g.id === game).players;
const maxStartsOf = (game) => maxStarts(playersOf(game));

test("every bundled template can be computed", () => {
  assert.ok(TEMPLATES.length > 0);
  for (const t of TEMPLATES) {
    assert.ok(GAMES.some((g) => g.id === t.game), `${t.id} game`);
    assert.ok(t.starts >= 1 && t.starts <= maxStartsOf(t.game), `${t.id} starts`);
    assert.ok(["cyclic", "random"].includes(t.moveOrder), `${t.id} move order`);
    assert.ok(t.lists.length > 0 && t.lists.every((l) => ["AWP", "MTL", "CL"].includes(l)), `${t.id} lists`);
  }
  assert.equal(new Set(TEMPLATES.map((t) => t.id)).size, TEMPLATES.length);
});

test("reads a template row from the wl-stats list", async () => {
  assert.deepEqual(parseTemplateList(await fixture("list-row.html")), [{ id: 989118, name: "1v1 Atlantis", lists: ["AWP", "MTL"] }]);
});

test("reads a template's pick settings", async () => {
  const settings = parseTemplateSettings(await fixture("settings-989118.html"));
  assert.equal(settings.Distribution, "Players pick");
  assert.equal(settings.Map, "Atlantis");
  assert.equal(settings.mapId, 7276);
  const { template } = toTemplate({ id: 989118, name: "1v1 Atlantis", lists: ["AWP", "MTL"] }, settings, maxStartsOf);
  assert.deepEqual(template, { id: 989118, name: "1v1 Atlantis", game: "1v1", starts: 4, moveOrder: "cyclic", lists: ["AWP", "MTL"], map: 7276 });
});

test("skips templates the page cannot compute", () => {
  const entry = { id: 1, name: "x", lists: ["CL"] };
  const base = { Size: "3v3", "Starts × initial armies": "4 × 5", Distribution: "Players pick", "Move order": "Cycle" };
  assert.ok(toTemplate(entry, base, maxStartsOf).template);
  assert.match(toTemplate(entry, { ...base, Distribution: "Random" }, maxStartsOf).skip, /distribution/);
  assert.match(toTemplate(entry, { ...base, "Starts × initial armies": "6 × 5" }, maxStartsOf).skip, /starts/);
  assert.match(toTemplate(entry, { ...base, Size: undefined }, maxStartsOf).skip, /size/);
  assert.equal(toTemplate(entry, { ...base, "Move order": "No-luck cycle" }, maxStartsOf).template.moveOrder, "cyclic");
});

test("decodes names", () => {
  assert.equal(decode("Deadman&#39;s RoR &amp; <b>more</b>"), "Deadman's RoR & more");
});
