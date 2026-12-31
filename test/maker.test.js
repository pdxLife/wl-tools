import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { suggestGroups, suggestValue } from "../maker/bonuses.js";
import { check } from "../maker/checks.js";
import { bendTo, connectionLines, linkName, measure, nextTo, placeBoxes, placeWords, toDetails, toSvg } from "../maker/export.js";
import { CELL, LAND, SEA, WASTE, absorbSpecks, applyDiff, census, centres, createGrid, cut, decode, diff, divide, encode, fill, paint, patches, random } from "../maker/grid.js";
import { SHAPES, generate, mostTerritories } from "../maker/generate.js";
import { settingsFor, snapshot } from "../maker/fantasy.js";
import { STYLE_COUNT, nameLike, namer, namesLike, sharedName } from "../maker/names.js";
import { addIsland, divideDrawn, divideLand, naturalCoast } from "../maker/land.js";
import { newProject, parse, serialize } from "../maker/store.js";
import * as data from "../maker/borders.js";
import { parseWorld, readWorld as fromData } from "../maker/azgaar.js";
import { fromBorders, fromWorld, readBorders } from "../maker/world.js";
import { rasterize, trace } from "../maker/trace.js";

const rect = (grid, x0, y0, x1, y1, value) => {
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) grid.cells[y * grid.w + x] = value;
};
const counter = (from = 1) => () => from++;
const area = (grid, value) => [...grid.cells.keys()].filter((i) => grid.cells[i] === value);

function island(n = 40, seed = 5) {
  const p = newProject({ name: "Test & Isle", width: 1000, height: 800 });
  paint(p.grid, [[130, 160], [340, 200]], 110, LAND);
  paint(p.grid, [[40, 360]], 25, LAND);
  paint(p.grid, [[240, 170]], 20, SEA);
  divide(p.grid, area(p.grid, LAND), n, () => p.nextId++, random(seed));
  return p;
}

function finished() {
  const p = island();
  const shape = measure(p);
  const next = nextTo(p, shape);
  suggestGroups(shape.ids, next, shape.spots, random(2)).forEach((ids, k) => {
    p.bonuses.push({ id: k + 1, name: `Zone ${k + 1}`, value: suggestValue(ids, next), auto: true, color: "#336699", ids, box: null, nameAt: null });
  });
  for (const id of shape.ids) p.names[id] = `Place ${id}`;
  return p;
}

const letter = (text, size) => ({ w: text.length * size * 0.6, h: size, rings: [[[0, 0], [text.length * size * 0.6, 0], [text.length * size * 0.6, size], [0, size]]] });
function outputs(p) {
  const shape = measure(p), boxes = placeBoxes(p, shape), words = placeWords(p, shape, boxes, letter);
  return { shape, boxes, words, svg: toSvg(p, shape, boxes, words.words) };
}
const codes = (p) => {
  const { shape, boxes, words, svg } = outputs(p);
  return check(p, shape, { boxes, words, bytes: svg.length }).map((x) => x.code);
};

test("neighbours share the very same border points", () => {
  const { grid } = island();
  const outlines = trace(grid, { cell: CELL });
  const holders = new Map();
  for (const [id, rings] of outlines) for (const ring of rings) for (const p of ring) {
    const key = p.join();
    holders.set(key, (holders.get(key) ?? new Set()).add(id));
  }
  for (const [a, b, length] of census(grid).touching) {
    if (length < 5) continue;
    const shared = [...holders.values()].filter((s) => s.has(a) && s.has(b)).length;
    assert.ok(shared >= 2, `${a} and ${b} share ${shared} points`);
  }
});

test("outlines drawn back onto the grid match it, holes and islands included", () => {
  const { grid } = island();
  let wrong = 0, total = 0;
  for (const [id, rings] of trace(grid, { cell: CELL })) {
    const back = rasterize(rings, grid.w, grid.h, CELL);
    for (let i = 0; i < back.length; i++) {
      if (grid.cells[i] === id) total++;
      if ((back[i] === 1) !== (grid.cells[i] === id)) wrong++;
    }
  }
  assert.ok(wrong / total < 0.03, `${wrong} of ${total} cells differ`);
});

test("a hole and a second island are extra rings of one outline", () => {
  const grid = createGrid(200, 200);
  rect(grid, 10, 10, 50, 50, 7);
  rect(grid, 20, 20, 35, 35, SEA);
  rect(grid, 70, 70, 80, 80, 7);
  assert.equal(trace(grid).get(7).length, 3);
});

test("smoothing keeps the corners of straight-edged land", () => {
  const grid = createGrid(400, 400);
  rect(grid, 20, 20, 180, 120, 1);
  const back = rasterize(trace(grid, { cell: CELL }).get(1), grid.w, grid.h, CELL);
  assert.ok(16000 - back.reduce((a, b) => a + b, 0) < 12);
});

test("land along the edge of the map keeps its corners", () => {
  const grid = createGrid(100, 100);
  grid.cells.fill(3);
  assert.deepEqual(new Set(trace(grid, { cell: CELL }).get(3)[0].map(String)), new Set(["0,0", "100,0", "100,100", "0,100"]));
});

test("divide makes the asked number of territories, each in one piece and of similar size", () => {
  const p = island(40);
  const { area: sizes } = census(p.grid);
  assert.equal(sizes.size, 40);
  assert.equal(area(p.grid, LAND).length, 0);
  const sorted = [...sizes.values()].sort((a, b) => a - b);
  assert.ok(sorted.at(-1) / sorted[20] < 3);
});

const pieces = (grid, value) => patches(grid, (v) => v === value).list.map((p) => p.cells.length);

test("painted land gets a natural coast, in one piece and about as large", () => {
  for (let seed = 1; seed <= 25; seed++) for (const radius of [8, 25]) {
    const grid = createGrid(800, 600), before = grid.cells.slice();
    paint(grid, [[120, 150], [200, 120], [280, 170]], radius, LAND);
    const drawn = grid.cells.slice(), size = area(grid, LAND).length;
    naturalCoast(grid, before, random(seed));
    assert.equal(pieces(grid, LAND).length, 1, `seed ${seed}, radius ${radius}`);
    assert.equal(pieces(grid, SEA).length, 1);
    const now = area(grid, LAND).length;
    assert.ok(now > size * 0.65 && now < size * 1.45, `${size} became ${now}`);
    assert.ok(drawn.reduce((n, v, i) => n + (v !== grid.cells[i]), 0) > size * 0.08, "the coast isn't smooth");
  }
});

test("a natural coast leaves territories alone, and painted sea stays inside what was painted", () => {
  const grid = createGrid(800, 600);
  rect(grid, 100, 100, 200, 200, 7);
  let before = grid.cells.slice();
  paint(grid, [[200, 150], [260, 150]], 20, LAND, (v) => v === SEA);
  naturalCoast(grid, before, random(3));
  assert.equal(area(grid, 7).length, 10000);
  assert.equal(pieces({ ...grid, cells: grid.cells.map((v) => (v ? 1 : 0)) }, 1).length, 1, "the new land joins the old");
  before = grid.cells.slice();
  paint(grid, [[100, 150], [140, 150]], 15, SEA);
  const painted = grid.cells.slice();
  naturalCoast(grid, before, random(4));
  assert.ok(area(grid, SEA).length < area({ cells: painted }, SEA).length);
  assert.ok(grid.cells.every((v, i) => v === before[i] || (v === SEA && painted[i] === SEA)));
});

test("an island has the size asked for, in one piece, apart from other land and the edge", () => {
  for (let seed = 1; seed <= 25; seed++) for (const radius of [16, 60]) {
    const grid = createGrid(800, 600);
    rect(grid, 0, 0, 120, 300, 7);
    const made = addIsland(grid, [190, 150], radius, random(seed));
    assert.equal(pieces(grid, LAND).length, 1);
    assert.equal(made.length, area(grid, LAND).length);
    assert.equal(area(grid, 7).length, 36000);
    assert.ok(made.every((i) => i % grid.w >= 123 && i % grid.w < 396));
    const share = made.length / (Math.PI * radius * radius);
    assert.ok(share > 0.6 && share < 1.2, `radius ${radius}, seed ${seed}: ${share}`);
  }
  for (let seed = 1; seed <= 25; seed++) {
    const grid = createGrid(800, 600), made = addIsland(grid, [2, 2], 40, random(seed));
    assert.ok(made.length > Math.PI * 1600 * 0.75, "a corner has room for a whole island");
    const edge = (at) => made.filter((i) => at(i) === 4).length;
    assert.ok(Math.max(edge((i) => i % grid.w), edge((i) => Math.floor(i / grid.w))) < 25, "no straight coast along the edge");
  }
  assert.deepEqual(addIsland(createGrid(20, 12), [5, 3], 3, random(1)), []);
});

test("dividing one piece of land leaves the others, in sizes like the map's territories", () => {
  const grid = createGrid(800, 600);
  rect(grid, 10, 10, 40, 40, 1);
  rect(grid, 100, 100, 190, 190, LAND);
  rect(grid, 300, 100, 330, 130, LAND);
  const made = divideLand(grid, 150 * grid.w + 150, counter(2), random(1));
  assert.equal(made.length, 9);
  assert.equal(area(grid, LAND).length, 900);
  assert.equal(area(grid, 1).length, 900);
});

test("dividing what was just drawn leaves other land alone and gives thin strips to their neighbour", () => {
  const grid = createGrid(800, 600);
  rect(grid, 10, 10, 40, 40, 1);
  rect(grid, 100, 70, 190, 100, LAND);
  const before = grid.cells.slice();
  rect(grid, 100, 100, 190, 190, LAND);
  rect(grid, 40, 10, 45, 40, LAND);
  rect(grid, 300, 100, 315, 115, LAND);
  const made = divideDrawn(grid, before, counter(2), random(1));
  assert.equal(made.length, 10, "nine on the large piece and one small island");
  assert.equal(area(grid, LAND).length, 90 * 30, "unused land that was there stays");
  assert.equal(area(grid, 1).length, 35 * 30);
});

test("a border cuts a territory in two and the larger part keeps its number", () => {
  const grid = createGrid(200, 200);
  rect(grid, 10, 10, 90, 60, 4);
  const made = cut(grid, [[30, 14], [30, 35], [30, 55]], counter(9));
  assert.deepEqual(made, [9]);
  const { area: sizes, touching } = census(grid);
  assert.ok(sizes.get(4) > sizes.get(9));
  assert.equal(sizes.get(4) + sizes.get(9), 80 * 50);
  assert.equal(touching.length, 1);
});

test("a border that doesn't cross changes nothing", () => {
  const grid = createGrid(200, 200);
  rect(grid, 10, 10, 90, 90, 4);
  const start = grid.cells.slice();
  assert.deepEqual(cut(grid, [[40, 40], [50, 50]], counter(9)), []);
  assert.deepEqual(grid.cells, start);
});

test("a closed loop cuts out its inside", () => {
  const grid = createGrid(200, 200);
  rect(grid, 5, 5, 95, 95, LAND);
  const loop = Array.from({ length: 30 }, (_, k) => [50 + 20 * Math.cos((k / 30) * 2 * Math.PI), 50 + 20 * Math.sin((k / 30) * 2 * Math.PI)]);
  assert.equal(cut(grid, loop, counter()).length, 2);
  assert.equal(area(grid, LAND).length, 0);
});

test("specks join the neighbour they touch most, and tiny islands stay", () => {
  const grid = createGrid(100, 100);
  rect(grid, 5, 5, 25, 25, 1);
  rect(grid, 10, 10, 12, 12, 2);
  rect(grid, 40, 40, 42, 42, 3);
  absorbSpecks(grid);
  assert.deepEqual([...census(grid).area], [[1, 400], [3, 4]]);
});

test("the centre is the roomiest spot", () => {
  const grid = createGrid(200, 200);
  rect(grid, 10, 10, 30, 30, 1);
  rect(grid, 30, 18, 80, 21, 1);
  const c = centres(grid).get(1);
  assert.ok(Math.abs(c.x - 20) < 2 && Math.abs(c.y - 20) < 2);
  assert.ok(c.room > 8 && c.room < 11);
});

test("fill and undo restore the grid", () => {
  const grid = createGrid(100, 100);
  rect(grid, 5, 5, 20, 20, LAND);
  const start = grid.cells.slice();
  fill(grid, 6 * grid.w + 6, 1);
  const patch = diff(start, grid.cells);
  assert.equal(patch.at.length, 225);
  applyDiff(grid.cells, patch, patch.from);
  assert.deepEqual(grid.cells, start);
});

test("suggested bonuses cover every territory once and hang together", () => {
  const p = island(60);
  const shape = measure(p), next = nextTo(p, shape);
  const groups = suggestGroups(shape.ids, next, shape.spots, random(1));
  assert.deepEqual(groups.flat().sort((a, b) => a - b), shape.ids);
  for (const g of groups) {
    assert.ok(g.length <= 7);
    const reached = new Set([g[0]]);
    for (const id of reached) for (const n of next.get(id)) if (g.includes(n)) reached.add(n);
    assert.equal(reached.size, g.length);
  }
});

test("a bonus is worth its territories minus 1, less when it's large and easy to hold", () => {
  const chain = new Map(Array.from({ length: 8 }, (_, i) => [i, new Set([i - 1, i + 1])]));
  assert.equal(suggestValue([1, 2, 3], chain), 2);
  assert.equal(suggestValue([1, 2, 3, 4, 5], chain), 4);
  assert.equal(suggestValue([1, 2, 3, 4, 5, 6], chain), 4);
  const star = new Map(Array.from({ length: 6 }, (_, i) => [i, new Set([i + 100])]));
  assert.equal(suggestValue([0, 1, 2, 3, 4, 5], star), 5);
});

test("bonus link names keep only unaccented letters and digits", () => {
  assert.equal(linkName("Middle East"), "MiddleEast");
  assert.equal(linkName("São Tomé & Príncipe 2"), "SoTomPrncipe2");
});

test("a finished map breaks no rule", () => {
  const p = finished();
  const { shape, boxes, words, svg } = outputs(p);
  const other = shape.ids.find((id) => nextTo(p, shape).get(id).size === 0);
  if (other) p.links.push([other, shape.ids.find((id) => id !== other)]);
  assert.deepEqual(check(p, shape, { boxes, words, bytes: svg.length }).filter((x) => x.level === "rule" && x.code !== "hidden-line"), []);
});

test("each broken rule is found", () => {
  assert.ok(codes(newProject()).includes("few"));
  const unnamed = finished();
  unnamed.names = { 1: "Same", 2: "same" };
  assert.ok(["unnamed", "same-name"].every((c) => codes(unnamed).includes(c)));

  const twins = finished();
  twins.bonuses[0].name = "East Side";
  twins.bonuses[1].name = "East-Side";
  twins.bonuses[2].name = "北";
  assert.ok(["same-bonus", "bonus-name"].every((c) => codes(twins).includes(c)));

  const stacked = finished();
  stacked.bonuses[0].box = [100, 100];
  stacked.bonuses[1].box = [108, 108];
  stacked.bonuses[2].box = [995, 10];
  assert.ok(["boxes-overlap", "outside"].every((c) => codes(stacked).includes(c)));

  const tiny = finished();
  rect(tiny.grid, 450, 20, 454, 24, 500);
  assert.ok(["tiny", "alone"].every((c) => codes(tiny).includes(c)));

  const over = newProject({ width: 600, height: 200 });
  rect(over.grid, 10, 30, 60, 70, 1);
  rect(over.grid, 100, 30, 150, 70, 2);
  rect(over.grid, 200, 30, 250, 70, 3);
  over.links = [[1, 3]];
  over.bends = { "1-3": 0 };
  assert.ok(["hidden-line", "no-bonus", "long"].every((c) => codes(over).includes(c)));
  over.links = [[1, 2], [2, 3]];
  assert.ok(!codes(over).includes("hidden-line"));
  assert.ok(codes(over).includes("dead-end"));
});

test("the drawing uses only what War.app supports", () => {
  const p = finished();
  p.links = [[1, 9]];
  const { svg, shape } = outputs(p);
  assert.deepEqual([...new Set([...svg.matchAll(/<([a-z]+)/g)].map((m) => m[1]))].sort(), ["path", "rect", "svg"]);
  assert.doesNotMatch(svg, /style=|class=|transform=|dasharray|NaN|undefined/);
  assert.match(svg, /width="1000" height="800" viewBox="0 0 1000 800"/);
  const found = [...svg.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(found).size, found.length);
  assert.deepEqual(found.filter((x) => x.startsWith("Territory_")), shape.ids.map((id) => `Territory_${id}`));
  assert.ok(found.includes("BonusLink_Zone1"));
});

test("names and boxes keep clear of territories, each other and connection lines", () => {
  const p = finished();
  const { words, boxes } = outputs(p);
  assert.ok(words.words.length > 1);
  assert.ok(words.words.every((w) => !w.hidden));
  const all = [...boxes.values(), ...words.words];
  all.forEach((a, k) => all.slice(k + 1).forEach((b) => assert.ok(a.x >= b.x + b.w || b.x >= a.x + a.w || a.y >= b.y + b.h || b.y >= a.y + a.h)));
});

test("connection lines can be round, all of them or one by one", () => {
  const p = newProject({ width: 600, height: 400 });
  rect(p.grid, 5, 45, 30, 55, 1);
  rect(p.grid, 100, 45, 125, 55, 2);
  rect(p.grid, 55, 35, 70, 56, 3);
  p.links = [[1, 2]];
  p.bends = { "1-2": 0 };
  const line = () => connectionLines(p, measure(p))[0];
  assert.equal(line().points.length, 2);
  assert.ok(codes(p).includes("hidden-line"));

  p.curved = true;
  p.bends = {};
  const [, y1, , y2] = line().ends, low = Math.max(...line().points.map((q) => q[1]));
  assert.ok(low > Math.max(y1, y2) + 20, "bends down, away from the territory in between");
  assert.ok(!codes(p).includes("hidden-line"));

  p.bends = { "1-2": 1 };
  assert.ok(Math.min(...line().points.map((q) => q[1])) < Math.min(y1, y2) - 20);
  assert.deepEqual([line().points[0], line().points.at(-1)].flat(), line().ends);
  const { svg } = outputs(p);
  assert.match(svg, /<path d="M[\d. ]+(L[\d. ]+){8,}" fill="none" stroke="#e0b800"/);

  const again = parse(JSON.parse(JSON.stringify(serialize(p))));
  assert.deepEqual([again.curved, again.bends], [true, { "1-2": 1 }]);
  const { curved, bends, ...old } = serialize(p);
  assert.deepEqual([parse(old).curved, parse(old).bends], [false, {}]);
  assert.deepEqual(parse({ ...old, bends: { "1-2": 70, "1-9": 1 } }).bends, {});
});

test("a line goes around other territories, and stays where it's put", () => {
  const p = newProject({ width: 600, height: 400 });
  rect(p.grid, 20, 50, 60, 100, 1);
  rect(p.grid, 60, 40, 200, 110, 2);
  rect(p.grid, 200, 50, 240, 100, 3);
  p.links = [[1, 3]];
  const line = () => connectionLines(p, measure(p))[0];
  assert.ok(!codes(p).includes("hidden-line"));
  assert.notEqual(line().bend, 0);

  p.bends = { "1-3": 1 };
  assert.ok(line().bend >= 1 && !codes(p).includes("hidden-line"));
  p.bends = { "1-3": 0 };
  assert.equal(line().bend, 0);
  assert.ok(codes(p).includes("hidden-line"), "a line that has to be straight can't get around it");

  p.ends = { "1-3": [90, 230, 430, 230] };
  p.bends = { "1-3": bendTo(p.ends["1-3"], [260, 300]) };
  const { ends, points } = line();
  assert.ok(Math.abs(ends[1] - 200) < 3 && Math.abs(ends[3] - 200) < 3, "ends snap to the coast");
  assert.ok(Math.abs(Math.max(...points.map((q) => q[1])) - 270) < 6);
  assert.deepEqual(parse(JSON.parse(JSON.stringify(serialize(p)))).ends, p.ends);
  assert.deepEqual(parse({ ...serialize(p), ends: { "1-3": [1, 2, "x", 4] } }).ends, {});
});

test("the details file uses the API's commands, with bonuses made before they're filled", () => {
  const p = finished();
  const { shape } = outputs(p);
  const { format, version, commands } = toDetails(p, shape);
  assert.equal(format, "wl-tools-map");
  assert.equal(version, 1);
  const fields = {
    setTerritoryName: ["id", "name"], setTerritoryCenterPoint: ["id", "x", "y"], addTerritoryConnection: ["id1", "id2", "wrap"],
    addBonus: ["name", "armies", "color"], addTerritoryToBonus: ["id", "bonusName"],
  };
  const made = new Set(), pairs = new Set();
  for (const { command, ...rest } of commands) {
    assert.deepEqual(Object.keys(rest), fields[command]);
    if (command === "addBonus") made.add(rest.name);
    if (command === "addTerritoryToBonus") assert.ok(made.has(rest.bonusName));
    if (command === "addTerritoryConnection") pairs.add(`${rest.id1} ${rest.id2}`);
  }
  assert.equal(pairs.size, shape.touching.length);
  assert.equal(commands.filter((c) => c.command === "addTerritoryToBonus").length, shape.ids.length);
});

test("a project comes back the same from its file", () => {
  const p = finished();
  p.links = [[1, 9]];
  const back = parse(JSON.parse(JSON.stringify(serialize(p))));
  assert.deepEqual(back, p);
});

test("damaged and foreign files are refused", () => {
  const good = () => JSON.parse(JSON.stringify(serialize(finished())));
  assert.throws(() => parse({ format: "wl-tools-map", version: 1 }), /details file/);
  assert.throws(() => parse({ ...good(), version: 2 }), /newer version/);
  assert.throws(() => parse({ ...good(), size: [9e9, 10] }), /size/);
  assert.throws(() => parse({ ...good(), sea: "url(x)" }), /colour/);
  assert.throws(() => parse({ ...good(), cells: good().cells.slice(0, 40) }), /damaged/);
  assert.throws(() => parse(null), /unknown/);
});

test("the grid's compact form survives long runs", () => {
  const cells = new Uint16Array(300000).fill(LAND);
  cells[5] = 1;
  assert.deepEqual(decode(encode(cells), cells.length), cells);
});

const generated = (kind, seed, { width = 1000, height = 750, territories = 40, continents = 3 } = {}) => {
  const made = generate({ width, height, kind, territories, continents }, random(seed));
  const p = newProject({ name: made.title, width, height });
  Object.assign(p, { names: made.names, links: made.links, nextId: made.count + 1 });
  p.grid.cells = made.cells;
  const next = nextTo(p, measure(p));
  p.bonuses = made.bonuses.map(({ name, ids }, k) => ({ id: k + 1, name, value: suggestValue(ids, next), auto: true, color: "#336699", ids, box: null, nameAt: null }));
  return { made, p };
};

for (const kind of Object.keys(SHAPES)) {
  test(`a generated map (${kind}) meets every rule, with the asked number of territories`, () => {
    for (const [seed, options] of [[1, {}], [2, { territories: 20 }], [3, { width: 1400, height: 1000, territories: 120 }]]) {
      const { made, p } = generated(kind, seed, options);
      const { shape, boxes, words, svg } = outputs(p);
      const found = check(p, shape, { boxes, words, bytes: svg.length });
      assert.deepEqual(found.filter((x) => x.level === "rule").map((x) => x.text), []);
      assert.ok(!found.some((x) => ["cut-off", "barely", "no-home", "pieces"].includes(x.code)), found.map((x) => x.code).join());
      assert.equal(made.count, options.territories ?? 40);
      assert.deepEqual(shape.ids, Array.from({ length: made.count }, (_, k) => k + 1));
    }
  });
}

test("several continents are as many as asked", () => {
  for (const continents of [2, 3, 4, 5]) {
    const { p } = generated("continents", continents * 7, { width: 1400, height: 1000, territories: 100, continents });
    const large = patchesOf(p.grid).filter((n) => n > p.grid.cells.length * 0.42 / (continents * 3));
    assert.equal(large.length, continents);
  }
});

function patchesOf(grid) {
  const land = { ...grid, cells: grid.cells.map((v) => (v === SEA ? SEA : LAND)) };
  return patches(land, (v) => v === LAND).list.map((x) => x.cells.length);
}

test("the same seed makes the same map, and another a different one", () => {
  const [a, b, c] = [5, 5, 6].map((seed) => generated("islands", seed).made);
  assert.deepEqual(a, b);
  assert.notDeepEqual(a.cells, c.cells);
});

test("more territories than fit are cut to what fits", () => {
  const { made } = generated("islands", 4, { territories: 300 });
  assert.equal(made.count, mostTerritories(1000, 750, "islands"));
});

test("made-up names never repeat, whatever their style", () => {
  const name = namer(random(3), ["Varnholm"]);
  const names = Array.from({ length: 1000 }, (_, k) => name(k % STYLE_COUNT));
  assert.equal(new Set(names.map((n) => n.toLowerCase())).size, 1000);
  assert.ok(names.every((n) => /^[A-Z][a-z]+$/.test(n) && n !== "Varnholm"));
});

test("a random name sounds like the map's own names, and is new", () => {
  const rand = random(5), name = namer(rand), own = Array.from({ length: 60 }, () => name(0));
  const letters = new Set(own.join("").toLowerCase()), pairs = new Set(own.flatMap((n) => [...n.toLowerCase()].map((c, k, all) => c + (all[k + 1] ?? "."))));
  for (let k = 0; k < 200; k++) {
    const made = nameLike([...own, "Bonus 20", `Southwestern ${own[0]}`], rand);
    assert.match(made, /^[A-Z][a-z]{4,9}$/);
    assert.ok(!own.includes(made) && [...made.toLowerCase()].every((c) => letters.has(c)));
    assert.ok([...made.toLowerCase()].slice(0, -1).every((c, i) => pairs.has(c + made[i + 1])), made);
  }
  assert.match(nameLike(["Bonus 1"], rand), /^[A-Z][a-z]+$/);
});

test("names for many territories at once are all new and different", () => {
  const rand = random(8), name = namer(rand), own = Array.from({ length: 30 }, () => name(1));
  for (const names of [own, [], ["Alpha", ""]]) {
    const made = namesLike(names, 300, rand);
    assert.equal(made.length, 300);
    assert.equal(new Set([...made, ...names].map((n) => n.toLowerCase())).size, 300 + names.length);
  }
  assert.deepEqual(namesLike(own, 0, rand), []);
});

test("a bonus can take the name most of its territories share", () => {
  assert.equal(sharedName(["Northern Wuthgolt", "Southern Wuthgolt"]), "Wuthgolt");
  assert.equal(sharedName(["Northwestern Kreinlein 2", "Kreinlein", "Nir'zhar"]), "Kreinlein");
  assert.equal(sharedName(["North Dakota", "South Dakota"]), "Dakota");
  assert.equal(sharedName(["Northern Wuthgolt", "Drungolt"]), "");
  assert.equal(sharedName(["Northern Wuthgolt", "Southern Wuthgolt", "Drungolt", "Kosilein"]), "");
  assert.equal(sharedName(["Northern Wuthgolt"]), "");
  assert.equal(sharedName(["Northern", "Westeros", "", ""]), "");
});

test("a fantasy map keeps each territory in one piece, unless it has islands", () => {
  const grid = createGrid(600, 400);
  for (let k = 0; k < 6; k++) rect(grid, 20 + k * 40, 20, 60 + k * 40, 120, k + 1);
  rect(grid, 230, 90, 250, 110, 1);
  rect(grid, 20, 150, 40, 170, 2);
  rect(grid, 40, 150, 70, 170, 5);
  rect(grid, 150, 150, 170, 170, 3);
  const world = { width: 600, height: 400, title: "T", countries: ["East", "West"], regions: ["Aa", "Bb", "Cc", "Dd", "Ee", "Ff"].map((name, k) => [name, k < 3 ? 0 : 1]), cells: encode(grid.cells), ranges: encode(new Uint16Array(grid.cells.length)) };
  const made = fromWorld(world, { territories: 6, evenness: 0 }, random(1));
  const at = (x, y) => made.cells[y * grid.w + x];
  assert.equal(made.count, 6);
  assert.equal(at(240, 100), at(230, 30), "the loose part joins the territory around it");
  assert.equal(at(30, 160), at(55, 160), "a shared island gets one owner");
  assert.equal(made.names[at(160, 160)], "Cc", "an island of its own stays");
  const p = newProject({ width: 600, height: 400 });
  p.grid.cells = made.cells;
  assert.ok(!codes(p).includes("pieces"));
});

test("a project from before generated maps counts as exported", () => {
  const { exported, ...old } = serialize(island());
  assert.equal(exported, false);
  assert.equal(parse(old).exported, true);
});

const borders = readBorders(data);
const country = (code) => borders.countries.find((c) => c.code === code);
const real = (options, seed = 7) => {
  const made = fromBorders(borders, options, random(seed));
  const p = newProject({ name: made.title, width: made.width, height: made.height });
  Object.assign(p, { names: made.names, links: made.links, nextId: made.count + 1 });
  p.grid.cells = made.cells;
  const next = nextTo(p, measure(p));
  p.bonuses = made.bonuses.map(({ name, ids }, k) => ({ id: k + 1, name, value: suggestValue(ids, next), auto: true, color: "#336699", ids, box: null, nameAt: null }));
  const { shape, boxes, words, svg } = outputs(p);
  return { made, p, shape, found: check(p, shape, { boxes, words, bytes: svg.length }) };
};
const idOf = (made, name) => Number(Object.keys(made.names).find((id) => made.names[id] === name));
const touch = ({ made, shape }, a, b) => shape.touching.some((t) => t.includes(idOf(made, a)) && t.includes(idOf(made, b)));

test("countries follow recognised borders, and far parts are chosen on their own", () => {
  const regions = (code) => country(code).regions.map((r) => r.name);
  for (const name of ["Crimea", "Sevastopol"]) assert.ok(regions("UKR").includes(name) && !regions("RUS").includes(name));
  assert.equal(new Set(borders.countries.map((c) => c.code)).size, borders.countries.length);
  assert.ok(!regions("USA").includes("Alaska") && !regions("FRA").some((n) => /Guyane|Réunion/.test(n)));
  assert.ok(borders.countries.every((c) => c.regions.length && c.regions.every((r) => r.name && r.rings.length && r.rings.every((ring) => ring.length > 2))));
});

test("every inland border is one line shared by two regions", () => {
  const used = new Map();
  const edges = (ring) => ring.map((p, i) => [p.join(), ring[(i + 1) % ring.length].join()].sort().join(" "));
  const each = (countries, visit) => countries.forEach((c) => c.regions.forEach((r) => r.rings.forEach((ring) => edges(ring).forEach(visit))));
  each(borders.countries, (e) => used.set(e, (used.get(e) ?? 0) + 1));
  assert.ok([...used.values()].every((n) => n <= 2));
  each(["CHE", "AUT", "CZE", "HUN", "BOL", "MLI", "LAO"].map(country), (e) => assert.equal(used.get(e), 2));
});

test("regions fitted to a number give a map that meets every rule", () => {
  for (const [codes, territories] of [[["FRA", "ESP", "PRT"], 100], [["BEL", "NLD", "LUX"], 40], [["JPN"], 60], [["KAZ", "KGZ", "TJK", "UZB", "TKM"], 50]]) {
    const { made, found } = real({ codes, mode: "fitted", territories });
    assert.deepEqual(found.filter((x) => x.level === "rule").map((x) => x.text), []);
    assert.equal(made.count, territories);
    assert.ok(!found.some((x) => ["cut-off", "no-home"].includes(x.code)));
  }
});

test("regions as they are keep their names and neighbours", () => {
  const map = real({ codes: ["USA"], mode: "regions" });
  assert.equal(map.made.count, 49);
  assert.ok(touch(map, "California", "Nevada") && touch(map, "Texas", "Oklahoma"));
  assert.ok(!touch(map, "California", "Utah") && !touch(map, "Texas", "Colorado"));
});

test("whole countries keep their neighbours, and repeated region names say which country", () => {
  const map = real({ codes: ["FRA", "ESP", "PRT", "DEU", "ITA", "CHE", "AUT", "GBR"], mode: "countries" });
  assert.equal(map.made.count, 8);
  assert.ok(touch(map, "France", "Spain") && touch(map, "Switzerland", "Austria") && !touch(map, "Portugal", "France"));
  assert.ok(map.made.links.some((l) => l.includes(idOf(map.made, "United Kingdom"))));
  const names = Object.values(real({ codes: ["BEL", "NLD"], mode: "regions" }).made.names);
  assert.deepEqual(names.filter((n) => n.startsWith("Limburg")).sort(), ["Limburg (Belgium)", "Limburg (Netherlands)"]);
});

test("a map across the date line stays in one piece, and the world fits", () => {
  const siberia = real({ codes: ["RUS-1"], mode: "regions", context: false });
  const far = idOf(siberia.made, "Chukchi Autonomous Okrug");
  assert.ok(siberia.shape.spots.get(far).x > siberia.p.size[0] / 2);
  const world = real({ codes: borders.countries.filter((c) => c.continent && c.km2 > 1500).map((c) => c.code), mode: "countries", size: 3e6 });
  assert.ok(world.made.count > 130);
  assert.deepEqual(world.found.filter((x) => x.level === "rule").map((x) => x.text), []);
});

test("small countries join a neighbour only when asked", () => {
  const options = { codes: ["BEL", "LUX", "NLD", "FRA", "DEU", "CHE", "LIE", "AUT", "ITA", "SMR", "GBR"], mode: "countries" };
  const apart = real(options), joined = real({ ...options, join: true });
  assert.ok(idOf(apart.made, "Luxembourg") && idOf(apart.made, "Belgium"));
  const names = Object.values(joined.made.names);
  assert.ok(names.includes("Belgium and Luxembourg") && names.includes("Italy and San Marino") && names.includes("United Kingdom"));
  assert.equal(names.length, 8);
  assert.deepEqual(joined.found.filter((x) => x.level === "rule" && !/at least 20/.test(x.text)).map((x) => x.text), []);
});

test("joining countries lets a fitted map go below the number of countries", () => {
  const options = { codes: borders.countries.filter((c) => c.continent === "Africa" && c.km2 > 1500).map((c) => c.code), mode: "fitted", territories: 35 };
  assert.ok(real(options).made.count > 45);
  const { made, found } = real({ ...options, join: true });
  assert.equal(made.count, 35);
  assert.deepEqual(found.filter((x) => x.level === "rule").map((x) => x.text), []);
});

const wall = (name, pass) => ({ index: borders.wastes.findIndex((w) => w.name === name), pass });
const overWaste = ({ p, shape }) => connectionLines(p, shape).filter(({ ends: [x, y, u, v] }) => Array.from({ length: 41 }, (_, k) => p.grid.cells[Math.floor((y + ((v - y) * k) / 40) / CELL) * p.grid.w + Math.floor((x + ((u - x) * k) / 40) / CELL)]).filter((c) => c === WASTE).length > 3);

test("wastelands are off unless chosen, and block the way or leave one pass", () => {
  const options = { codes: ["IND", "CHN", "NPL", "BTN", "BGD", "PAK", "MMR"], mode: "fitted", territories: 90 };
  assert.ok(!real(options).p.grid.cells.includes(WASTE));
  const closed = real({ ...options, wastes: [wall("Himalayas", false)] }), open = real({ ...options, wastes: [wall("Himalayas", true)] });
  assert.equal(overWaste(closed).length, 0);
  assert.equal(overWaste(open).length, 1);
  for (const map of [closed, open]) {
    assert.ok(map.p.grid.cells.includes(WASTE));
    assert.deepEqual(map.found.filter((x) => x.level === "rule" || x.code === "cut-off").map((x) => x.text), []);
    assert.ok(map.made.count > 80);
  }
});

test("large territories beside a wasteland still get their pass", () => {
  const codes = "AFG PAK IND NPL BTN BGD LKA CHN MNG PRK KOR JPN TWN MMR THA LAO KHM VNM".split(" ");
  for (const territories of [70, 78]) {
    const map = real({ codes, mode: "fitted", territories, join: true, wastes: [wall("Himalayas", true)] });
    assert.equal(overWaste(map).length, 1);
    assert.deepEqual(map.made.noPass, []);
  }
});

test("a wasteland where no pass is possible is reported, a closed one isn't", () => {
  const options = { codes: ["CHN", "MNG"], mode: "countries" };
  assert.deepEqual(real({ ...options, wastes: [wall("Gobi Desert", true)] }).made.noPass, ["Gobi Desert"]);
  assert.deepEqual(real({ ...options, wastes: [wall("Gobi Desert", false)] }).made.noPass, []);
});

test("land cut off by a closed wasteland can still be reached", () => {
  const map = real({ codes: borders.countries.filter((c) => c.continent === "South America" && c.km2 > 1500).map((c) => c.code), mode: "countries", wastes: [wall("Andes", false)] });
  assert.ok(!map.found.some((x) => x.code === "cut-off"));
});

test("bonus names keep apart and stay readable on wasteland, and a pass is drawn thicker", () => {
  const codes = "AFG PAK IND NPL BTN BGD LKA CHN MNG PRK KOR JPN TWN MMR THA LAO KHM VNM".split(" ");
  const { p, shape } = real({ codes, mode: "fitted", territories: 78, join: true, wastes: [wall("Himalayas", true)] });
  const { boxes, words: { words }, svg } = outputs(p);
  const under = ({ x, y, w, h }) => {
    const found = new Set();
    for (let v = Math.floor(y / CELL); v <= Math.floor((y + h) / CELL); v++) for (let u = Math.floor(x / CELL); u <= Math.floor((x + w) / CELL); u++) found.add(p.grid.cells[v * p.grid.w + u]);
    return found;
  };
  for (const word of words) {
    const ground = under(word);
    assert.ok(!ground.has(WASTE) || ground.size === 1, word.text);
    assert.equal(word.ink, ground.has(WASTE) ? "#f3f4f6" : "#1f2937");
  }
  const names = words.filter((w) => w.key !== "title");
  names.forEach((a, k) => names.slice(k + 1).forEach((b) => assert.ok(a.x + a.w + 13 <= b.x || b.x + b.w + 13 <= a.x || a.y + a.h + 13 <= b.y || b.y + b.h + 13 <= a.y, `${a.text} and ${b.text}`)));
  assert.equal(connectionLines(p, shape).filter((l) => l.pass).length, 1);
  assert.equal(svg.match(/stroke-width="5"/g).length, 1);
  assert.equal(boxes.size, p.bonuses.length);
});

const manyCountries = "AFG PAK IND NPL BTN BGD CHN MNG MMR THA LAO KHM VNM".split(" ");

test("fitted maps have no territory far larger than the rest", () => {
  for (const territories of [80, 150]) {
    const { shape, made } = real({ codes: manyCountries, mode: "fitted", territories });
    const sizes = [...shape.ids.map((id) => shape.area.get(id))].sort((a, b) => a - b);
    assert.ok(sizes.at(-1) < sizes[sizes.length >> 1] * 3.5, `${sizes.at(-1)} against ${sizes[sizes.length >> 1]}`);
    assert.ok(made.count >= territories - 1 && made.count <= territories);
  }
});

test("evenness trades real regions for similar sizes", () => {
  const regions = new Set(borders.countries.flatMap((c) => c.regions.map((r) => r.name)));
  const [real0, middle, even] = [0, 50, 100].map((evenness) => {
    const { shape, made, found } = real({ codes: manyCountries, mode: "fitted", territories: 80, evenness });
    assert.deepEqual(found.filter((x) => x.level === "rule"), []);
    assert.ok(made.count >= 79 && made.count <= 80);
    const sizes = shape.ids.map((id) => shape.area.get(id)).sort((a, b) => a - b);
    return { largest: sizes.at(-1) / sizes[sizes.length >> 1], names: Object.values(made.names).filter((n) => regions.has(n)).length };
  });
  assert.ok(real0.largest > middle.largest && middle.largest > even.largest);
  assert.ok(real0.names > middle.names && middle.names > even.names);
  assert.deepEqual(real({ codes: manyCountries, mode: "fitted", territories: 80 }).made.cells, real({ codes: manyCountries, mode: "fitted", territories: 80, evenness: 50 }).made.cells);
});

test("a project keeps what it was made from, and opens without it when it's missing or damaged", () => {
  const p = newProject({ name: "Fit" });
  assert.equal(parse(JSON.parse(JSON.stringify(serialize(p)))).fit, null);
  const fit = { codes: ["FRA", "RUS-1"], territories: 80, evenness: 50, context: true, join: false, wastes: [{ index: 3, pass: true }], size: 1.4e6, seed: 4294967295 };
  const again = (change) => parse(JSON.parse(JSON.stringify(serialize({ ...p, fit: { ...fit, ...change } })))).fit;
  assert.deepEqual(again({}), fit);
  for (const change of [{ codes: [] }, { codes: ["<b>"] }, { territories: 5000 }, { evenness: -1 }, { wastes: [{ index: "x" }] }, { size: 1e12 }, { seed: 0.5 }]) assert.equal(again(change), null);
  const { fit: _, ...older } = serialize(p);
  assert.equal(parse(JSON.parse(JSON.stringify(older))).fit, null);
});

test("small countries share a bonus with a neighbour, and every bonus hangs together", () => {
  const { p, shape, made } = real({ codes: manyCountries, mode: "fitted", territories: 80, wastes: [wall("Himalayas", true)] });
  const next = nextTo(p, shape);
  for (const { name, ids } of made.bonuses) {
    assert.ok(ids.length >= 3 && ids.length <= 9, `${name}: ${ids.length}`);
    const reached = new Set([ids[0]]);
    for (const a of reached) for (const b of next.get(a)) if (ids.includes(b)) reached.add(b);
    assert.equal(reached.size, ids.length, name);
  }
  assert.equal(new Set(made.bonuses.flatMap((b) => b.ids)).size, made.count);
});

test("a bonus shared by countries is never named after only one of them", () => {
  const codes = "FRA ESP PRT DEU ITA CHE AUT BEL NLD LUX GBR IRL".split(" ");
  const { made } = real({ codes, mode: "fitted", territories: 80, wastes: [wall("Alps", true)] }, 1);
  const irish = new Set(borders.countries.find((c) => c.code === "IRL").regions.map((r) => r.name));
  const shared = made.bonuses.filter(({ ids }) => ids.some((id) => irish.has(made.names[id])) && !ids.every((id) => irish.has(made.names[id])));
  assert.ok(shared.length);
  for (const { name } of shared) assert.match(name, /Ireland|Isles|Europe/);
});

test("bonus names stay close to their own land", () => {
  const { p, shape } = real({ codes: manyCountries, mode: "fitted", territories: 80, wastes: [wall("Himalayas", true)] });
  const { words: { words } } = outputs(p);
  for (const { key, text, x, y, w, h } of words.filter((word) => word.key !== "title")) {
    const points = p.bonuses.find((b) => b.id === key).ids.flatMap((id) => shape.outlines.get(id).flat());
    assert.ok(points.some(([u, v]) => Math.hypot(Math.max(0, x - u, u - x - w), Math.max(0, y - v, v - y - h)) <= 50), text);
  }
});

test("a name dragged onto wasteland gets light lettering", () => {
  const p = finished();
  paint(p.grid, [[420, 350]], 40, WASTE);
  p.bonuses[0].nameAt = [810, 690];
  const { words: { words } } = outputs(p);
  assert.equal(words.find((w) => w.key === p.bonuses[0].id).ink, "#f3f4f6");
  assert.equal(words.find((w) => w.key === "title").ink, "#1f2937");
});

test("wasteland survives saving and is drawn in its own colour, never as a territory", () => {
  const { p, shape } = real({ codes: ["FRA", "ESP", "PRT"], mode: "fitted", territories: 60, wastes: [wall("Pyrenees", true)] });
  const again = parse(JSON.parse(JSON.stringify(serialize(p))));
  assert.deepEqual(again.grid.cells, p.grid.cells);
  assert.equal(again.waste, p.waste);
  const { waste, ...older } = serialize(p);
  assert.match(parse(JSON.parse(JSON.stringify(older))).waste, /^#/);
  assert.ok(!shape.ids.includes(WASTE));
  const { svg } = outputs(p);
  assert.ok(svg.includes(`fill="${p.waste}"`) && !svg.includes(`Territory_${WASTE}"`));
});

const readWorld = (text, size, without) => fromData(parseWorld(text), size, without);
function azgaar(change = () => {}) {
  const W = 60, H = 40, S = 10, cells = [], vertices = [];
  for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) vertices.push({ i: vertices.length, p: [x * S, y * S] });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const land = x > 3 && x < 56 && y > 3 && y < 36, lake = x > 40 && x < 47 && y > 10 && y < 17;
    const column = Math.floor((x - 4) / 6.5), row = Math.floor((y - 4) / 8), wild = x > 50 && y > 29, a = y * (W + 1) + x;
    const state = land && !lake && !wild ? 1 + (column >> 1) : 0;
    cells.push({ i: cells.length, v: [a, a + 1, a + W + 2, a + W + 1], f: lake ? 3 : land ? 2 : 1, h: !land || lake ? 10 : x > 8 && x < 40 && (y === 19 || y === 20) ? 80 : 30, state, province: state && 1 + column + row * 8 });
  }
  const world = {
    info: { mapName: "Testland", width: W * S, height: H * S },
    pack: {
      cells, vertices, features: [0, { i: 1, type: "ocean" }, { i: 2, type: "island" }, { i: 3, type: "lake" }],
      states: [{ i: 0, name: "Neutrals" }, ...["Ardia", "Borland", "Cestria", "Dunmark"].map((name, k) => ({ i: k + 1, name }))],
      provinces: [0, ...Array.from({ length: 32 }, (_, k) => ({ i: k + 1, name: `Shire ${String.fromCharCode(65 + (k % 26))}${k}`, state: 1 + ((k % 8) >> 1) }))],
    },
  };
  change(world);
  return JSON.stringify(world);
}

test("an Azgaar world keeps its provinces, countries, lake and unclaimed land", () => {
  const world = readWorld(azgaar(), 1.4e6);
  assert.deepEqual([world.title, world.countries, world.regions.length], ["Testland", ["Ardia", "Borland", "Cestria", "Dunmark"], 32]);
  const made = fromWorld(world, { territories: 32, evenness: 0 }, random(1));
  assert.equal(made.count, 32);
  assert.ok(Object.values(made.names).filter((n) => /^Shire [A-Z]\d+$/.test(n)).length >= 28);
  assert.ok(made.bonuses.some((b) => /Ardia/.test(b.name)));
  assert.ok(made.cells.includes(LAND));
  const w = world.width / CELL, k = Math.min(w / 572, world.height / CELL / 372);
  assert.equal(made.cells[Math.round(world.height / CELL / 2 + (140 - 200) * k) * w + Math.round(w / 2 + (435 - 300) * k)], SEA);
});

test("a world read from Azgaar's page is the same as its file", () => {
  const file = JSON.parse(azgaar()), { cells, vertices, ...rest } = file.pack;
  const column = (key) => cells.map((c) => c[key]);
  const live = {
    pack: { ...rest, cells: Object.fromEntries(["i", "v", "f", "h", "state", "province"].map((key) => [key, column(key)])), vertices: { p: vertices.map((v) => v.p) } },
    options: { map: { lore: { name: file.info.mapName }, graph: { width: file.info.width, height: file.info.height } } },
  };
  assert.deepEqual(fromData(snapshot(live), 1.4e6), readWorld(azgaar(), 1.4e6));
});

test("countries can be left out of a world, but not all of them", () => {
  const all = readWorld(azgaar(), 1.4e6), some = readWorld(azgaar(), 1.4e6, new Set([0, 3]));
  assert.deepEqual([some.countries, some.regions.length], [["Borland", "Cestria"], 16]);
  assert.ok(some.width / some.height < all.width / all.height, "the map zooms in on the rest");
  assert.ok(decode(some.cells, (some.width / CELL) * (some.height / CELL)).includes(LAND), "the others are unused land");
  assert.equal(fromWorld(some, { territories: 30 }, random(1)).count, 30);
  assert.throws(() => readWorld(azgaar(), 1.4e6, new Set([0, 1, 2, 3])), /at least one/);
});

test("the answers become Azgaar's settings, with a town for each territory", () => {
  assert.deepEqual(settingsFor({ territories: 80, countries: 0, land: "", names: "", sizes: "" }), { statesNumber: 11, manors: 69, provincesRatio: 100 });
  const picked = settingsFor({ territories: 40, countries: 15, land: "pangea", names: "antique", sizes: "even" });
  assert.deepEqual(picked, { statesNumber: 15, manors: 25, provincesRatio: 100, template: "pangea", culturesSet: "antique", sizeVariety: 0 });
  assert.equal(settingsFor({ territories: 20, countries: 0 }).statesNumber, 3);
  assert.equal(settingsFor({ territories: 300, countries: 0 }).statesNumber, 20);
});

test("the copy of Azgaar keeps its licence, stays apart and contacts no other site", () => {
  const file = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
  assert.match(file("azgaar/LICENSE"), /MIT License/);
  assert.equal(file("azgaar/frame.js"), file("maker/dev/azgaar-frame.js"));
  const page = file("azgaar/index.html");
  assert.match(page, /<head>\s*<meta http-equiv="Content-Security-Policy"[^>]*connect-src 'self' data: blob:;[^>]*>\s*<script src="frame.js">/);
  assert.doesNotMatch(page, /googletagmanager|gtag/);
});

test("an Azgaar world fits any number, and its mountains block the way or leave one pass", () => {
  const world = readWorld(azgaar(), 1.4e6);
  for (const territories of [20, 60, 120]) assert.equal(fromWorld(world, { territories }, random(2)).count, territories);
  const count = (mountains) => {
    const made = fromWorld(world, { territories: 60, mountains }, random(2));
    return [made.cells.includes(WASTE), made.links.length];
  };
  assert.deepEqual([count("land"), count("closed"), count("pass")], [[false, 0], [true, 0], [true, 1]]);
});

test("files that aren't a whole Azgaar world say what to choose instead", () => {
  assert.throws(() => readWorld("a .map file|1|2", 1e6), /Export to JSON/);
  assert.throws(() => readWorld("null", 1e6), /Export to JSON/);
  assert.throws(() => readWorld('{"type":"FeatureCollection","features":[]}', 1e6), /Export to JSON/);
  assert.throws(() => readWorld(azgaar((w) => (w.pack.cells[500].v = [1, 2, 999999])), 1e6), /damaged/);
  assert.throws(() => readWorld(azgaar((w) => (w.pack.states = [])), 1e6), /no countries/);
  const bare = readWorld(azgaar((w) => (w.pack.provinces = [0])), 1.4e6);
  assert.deepEqual(bare.regions.map(([name]) => name), ["Ardia", "Borland", "Cestria", "Dunmark"]);
  assert.equal(fromWorld(bare, { territories: 40 }, random(3)).count, 40);
});

test("a project keeps its Azgaar world, and drops the sliders when it's damaged", () => {
  const world = readWorld(azgaar(), 1e6);
  const p = { ...newProject({ width: world.width, height: world.height }), world, fit: { mountains: "pass", territories: 60, evenness: 50, seed: 7 } };
  const file = () => JSON.parse(JSON.stringify(serialize(p)));
  assert.deepEqual([parse(file()).world, parse(file()).fit], [world, p.fit]);
  for (const damage of [{ cells: "AAAA" }, { width: 10 }, { countries: [] }, { regions: [["X", 0]] }, { ranges: null }]) {
    const back = parse({ ...file(), world: { ...world, ...damage } });
    assert.deepEqual([back.world, back.fit], [null, null]);
  }
});

test("the page's own script has no syntax errors", () => {
  execFileSync(process.execPath, ["--check", fileURLToPath(new URL("../maker/app.js", import.meta.url))]);
});
