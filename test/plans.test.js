import { test } from "node:test";
import assert from "node:assert/strict";
import { KEY, MAX_PLANS, dropPlan, getPlan, mergeWithSaved, planId, putPlan, readPlans } from "../planner/plans.js";

const DAY = 864e5;
const NOW = Date.UTC(2026, 11, 10);

function memory() {
  const data = new Map();
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
    data,
  };
}

const plan = (id, updated, extra = {}) => ({ id, name: "", title: id, hash: `m=7224&pl=${id}`, updated, ...extra });

test("names a plan by its game, else by its own key", () => {
  assert.equal(planId(new URLSearchParams("m=7224&gid=45879467")), "g45879467");
  assert.equal(planId(new URLSearchParams("m=7224&pl=ab12")), "pab12");
  assert.equal(planId(new URLSearchParams("m=7224&gid=45879467&pl=ab12")), "g45879467");
  assert.equal(planId(new URLSearchParams("m=7224")), null);
  assert.equal(planId(new URLSearchParams("m=7224&gid=x1&pl=A!")), null);
});

test("saves, reads and deletes plans, newest first", () => {
  const s = memory();
  putPlan(s, plan("a", NOW - 2 * DAY), NOW);
  putPlan(s, plan("b", NOW - DAY), NOW);
  assert.deepEqual(readPlans(s, NOW).map((p) => p.id), ["b", "a"]);
  putPlan(s, plan("a", NOW, { name: "vs Juan" }), NOW);
  assert.deepEqual(readPlans(s, NOW).map((p) => p.id), ["a", "b"]);
  assert.equal(getPlan(s, "a", NOW).name, "vs Juan");
  assert.equal(dropPlan(s, "a", NOW).name, "vs Juan");
  assert.equal(dropPlan(s, "a", NOW), null);
  assert.deepEqual(readPlans(s, NOW).map((p) => p.id), ["b"]);
});

test("drops plans 7 days after their last change", () => {
  const s = memory();
  putPlan(s, plan("old", NOW - 7 * DAY), NOW);
  putPlan(s, plan("fresh", NOW - 7 * DAY + 60000), NOW);
  assert.deepEqual(readPlans(s, NOW).map((p) => p.id), ["fresh"]);
  assert.deepEqual(JSON.parse(s.data.get(KEY)).map((p) => p.id), ["fresh"]);
});

test("keeps the newest plans when there are too many", () => {
  const s = memory();
  for (let i = 0; i < MAX_PLANS + 5; i++) putPlan(s, plan(`p${i}`, NOW - i * 1000), NOW);
  const ids = readPlans(s, NOW).map((p) => p.id);
  assert.equal(ids.length, MAX_PLANS);
  assert.equal(ids[0], "p0");
  assert.ok(!ids.includes(`p${MAX_PLANS}`));
});

test("survives broken or missing storage", () => {
  const s = memory();
  s.setItem(KEY, "{not json");
  assert.deepEqual(readPlans(s, NOW), []);
  const full = { getItem: () => null, setItem: () => { throw new Error("quota"); } };
  assert.equal(putPlan(full, plan("a", NOW), NOW), false);
});

test("a game link keeps the game's facts and the plan keeps the player's marks", () => {
  const link = new URLSearchParams("m=7224&gid=1&g=1v1&s=3&pk=3-21&w=9-31&na=2&wa=10&p=3");
  const saved = new URLSearchParams("m=7224&gid=1&g=1v1&s=3&pk=3-21-27&w=9&na=2&wa=8&p=21-3&a=3_21&t=3:go here&t=21:then here&c=1");
  const out = mergeWithSaved(link, saved);
  assert.equal(out.get("pk"), "3-21");
  assert.equal(out.get("w"), "9-31");
  assert.equal(out.get("wa"), "10");
  assert.equal(out.get("p"), "21-3");
  assert.equal(out.get("a"), "3_21");
  assert.deepEqual(out.getAll("t"), ["3:go here", "21:then here"]);
  assert.equal(out.get("c"), "1");
  assert.equal(out.get("gid"), "1");
});

test("a game link's picks are used when the plan has none", () => {
  const out = mergeWithSaved(new URLSearchParams("m=7224&gid=1&p=3-21"), new URLSearchParams("m=7224&gid=1&t=3:x"));
  assert.equal(out.get("p"), "3-21");
  assert.equal(out.get("t"), "3:x");
});

test("facts the link leaves out come from the plan", () => {
  const out = mergeWithSaved(new URLSearchParams("m=7224&gid=1"), new URLSearchParams("m=7224&gid=1&g=2v2&s=4&w=9"));
  assert.equal(out.get("g"), "2v2");
  assert.equal(out.get("s"), "4");
  assert.equal(out.get("w"), "9");
});

test("the armies on unpicked starts are a game fact the plan keeps when the link leaves them out", () => {
  assert.equal(mergeWithSaved(new URLSearchParams("m=7224&gid=1&na=2"), new URLSearchParams("m=7224&gid=1&up=4")).get("up"), "4");
  assert.equal(mergeWithSaved(new URLSearchParams("m=7224&gid=1&up=0"), new URLSearchParams("m=7224&gid=1&up=4")).get("up"), "0");
});

test("a game link's starts are game facts, and both plans' takes and the expansion settings are kept", () => {
  const link = new URLSearchParams("m=7224&gid=1&st=3-21,9&sn=KKND|ake&sc=943e3e-ff00b1&sa=2&ax=5.4");
  const saved = new URLSearchParams("m=7224&gid=1&st=3,9&sn=old|old&sa=5&x=4-5,6&ox=10,11-12&op=3&as=7-8&in=3&ko=75&kd=60&pt=2&pc=-00ff00");
  const out = mergeWithSaved(link, saved);
  assert.equal(out.get("st"), "3-21,9");
  assert.equal(out.get("sn"), "KKND|ake");
  assert.equal(out.get("sc"), "943e3e-ff00b1");
  assert.equal(out.get("sa"), "2");
  assert.equal(out.get("ax"), "5.4");
  assert.equal(out.get("x"), "4-5,6");
  assert.equal(out.get("as"), "7-8");
  assert.deepEqual([out.get("ox"), out.get("op")], ["10,11-12", "3"]);
  assert.deepEqual([out.get("in"), out.get("ko"), out.get("kd"), out.get("pt")], ["3", "75", "60", "2"]);
  assert.equal(out.get("pc"), "-00ff00");
});
