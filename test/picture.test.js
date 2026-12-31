import test from "node:test";
import assert from "node:assert/strict";
import { check } from "../maker/checks.js";
import { measure, nextTo, placeBoxes, placeWords, toSvg } from "../maker/export.js";
import { suggestValue } from "../maker/bonuses.js";
import { LAND, SEA, census, decode, isTerritory, patches, random } from "../maker/grid.js";
import { colourAt, findAreas, planWorld } from "../maker/picture.js";
import { newProject, parse, serialize } from "../maker/store.js";
import { fromWorld } from "../maker/world.js";

const BLUE = [150, 195, 225], WHITE = [250, 250, 248], BLACK = [30, 30, 30], STONE = [225, 215, 195];
const DISTRICTS = [[240, 190, 160], [190, 220, 160], [235, 225, 140], [205, 180, 220]];

function plan(w, h, colour) {
  const data = new Uint8ClampedArray(w * h * 4);
  const set = (x, y, c) => x >= 0 && y >= 0 && x < w && y < h && data.set([...c, 255], (y * w + x) * 4);
  const rect = (x0, y0, x1, y1, c) => {
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) set(x, y, c);
  };
  rect(0, 0, w, h, colour);
  return { w, h, data, rect };
}

function blur(p, noise = 0) {
  const old = p.data.slice(), rand = random(3);
  for (let y = 1; y < p.h - 1; y++) for (let x = 1; x < p.w - 1; x++) for (let c = 0; c < 3; c++) {
    let sum = 0;
    for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) sum += old[((y + v) * p.w + x + u) * 4 + c];
    p.data[(y * p.w + x) * 4 + c] = sum / 9 + (rand() - 0.5) * noise;
  }
  return p;
}

const at = (found, x, y) => found.cells[Math.floor(y / 2) * found.w + Math.floor(x / 2)];

function word(p, x, y, c) {
  for (let k = 0; k < 5; k++) p.rect(x + k * 9, y, x + k * 9 + 2, y + 10, c), p.rect(x + k * 9, y + 4, x + k * 9 + 6, y + 6, c);
}

test("coloured districts become areas, through labels, outlines and soft edges", () => {
  const p = plan(600, 400, BLUE);
  DISTRICTS.forEach((c, k) => {
    const x = 60 + (k % 2) * 240, y = 40 + (k >> 1) * 160;
    p.rect(x, y, x + 240, y + 160, BLACK);
    p.rect(x + 1, y + 1, x + 239, y + 159, c);
    word(p, x + 80, y + 70, BLACK);
  });
  for (const picture of [p, blur({ ...p, data: p.data.slice() }, 8)]) {
    const found = findAreas(picture, { shows: "colours", water: [BLUE] });
    assert.equal(found.count, 4);
    assert.deepEqual(new Set([[100, 80], [400, 80], [100, 300], [400, 300]].map(([x, y]) => at(found, x, y))).size, 4);
    assert.equal(at(found, 150, 115), at(found, 100, 80), "a label belongs to its district");
    assert.equal(at(found, 20, 20), SEA);
    assert.equal(census(found).touching.filter(([, , n]) => n > 20).length, 4, "districts touch where an outline ran");
  }
});

const blocks = (street = 6) => {
  const p = plan(600, 400, WHITE);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) p.rect(x * 100 + street / 2, y * 100 + street / 2, (x + 1) * 100 - street / 2, (y + 1) * 100 - street / 2, STONE);
  return p;
};

test("blocks between streets become areas that touch, without any water", () => {
  for (const p of [blocks(2), blocks(10), blur(blocks(6), 8)]) {
    word(p, 20, 40, BLACK);
    const found = findAreas(p, { shows: "lines", lines: [WHITE], similar: 10 });
    assert.equal(found.count, 24);
    assert.ok(!found.cells.includes(SEA));
    assert.equal(census(found).touching.filter(([, , n]) => n > 10).length, 4 * 5 + 3 * 6);
  }
});

test("a small gap in a line doesn't join areas, and a wide one does", () => {
  for (const [gap, count] of [[4, 24], [40, 23]]) {
    const p = blocks(6);
    p.rect(95, 30, 105, 30 + gap, STONE);
    assert.equal(findAreas(p, { shows: "lines", lines: [WHITE], similar: 10 }).count, count);
  }
});

const canals = (width) => {
  const p = plan(600, 400, BLUE);
  p.rect(60, 60, 540, 340, STONE);
  p.rect(300 - width / 2, 60, 300 + width / 2, 340, BLUE);
  return p;
};

test("narrow water becomes a border and wider water stays", () => {
  for (const [width, wet] of [[10, false], [12, false], [16, true], [30, true]]) {
    const found = findAreas(canals(width), { shows: "land", water: [BLUE], narrow: 12 });
    assert.equal(found.count, 2);
    assert.equal(at(found, 300, 200) === SEA, wet, `${width} pixels`);
    assert.equal(census(found).touching.length, wet ? 0 : 1);
    assert.equal(at(found, 20, 200), SEA);
  }
  assert.equal(at(findAreas(canals(6), { shows: "land", water: [BLUE], narrow: 0 }), 300, 200), SEA);
});

test("labels and thin bridges over water are water, and islands stay", () => {
  const p = canals(40);
  word(p, 100, 20, BLACK);
  p.rect(280, 200, 320, 205, STONE);
  p.rect(560, 180, 590, 220, STONE);
  const found = findAreas(p, { shows: "land", water: [BLUE] });
  assert.equal(found.count, 3);
  assert.ok([[102, 25], [300, 202]].every(([x, y]) => at(found, x, y) === SEA));
  assert.ok(isTerritory(at(found, 575, 200)));
});

const letter = (text, size) => ({ w: text.length * size * 0.6, h: size, rings: [[[0, 0], [text.length * size * 0.6, 0], [text.length * size * 0.6, size], [0, size]]] });

test("a dull, broken canal in a poor scan still divides the land, and dull specks don't", () => {
  const p = plan(600, 400, BLUE), DULL = [150, 172, 178];
  p.rect(60, 60, 540, 340, STONE);
  for (let y = 60; y < 340; y += 26) p.rect(297, y, 303, y + 20, DULL);
  p.rect(120, 120, 126, 128, DULL);
  const found = findAreas(p, { shows: "land", water: [BLUE] });
  assert.equal(found.count, 2);
  assert.notEqual(at(found, 200, 200), at(found, 400, 200));
  assert.equal(at(found, 122, 124), at(found, 200, 200));
});

test("a canal closed off by bridges stays water on the map", () => {
  const p = plan(1000, 800, BLUE);
  p.rect(60, 60, 940, 740, STONE);
  p.rect(300, 390, 700, 420, BLUE);
  const { made } = mapOf(planWorld(findAreas(p, { shows: "land", water: [BLUE] })), { territories: 20 });
  assert.equal(at({ w: 500, cells: made.cells }, 500, 405), SEA);
});

test("a click beside a speck takes the colour around it", () => {
  const p = plan(40, 40, BLUE);
  p.rect(20, 20, 22, 22, BLACK);
  assert.deepEqual(colourAt(p, 20, 20, 3), BLUE);
});

function mapOf(world, options, seed = 4) {
  const made = fromWorld(world, options, random(seed));
  const p = newProject({ name: "Plan", width: made.width, height: made.height });
  p.grid.cells = made.cells;
  Object.assign(p, { names: made.names, links: made.links, nextId: made.count + 1, world });
  const shape = measure(p), next = nextTo(p, shape);
  p.bonuses = made.bonuses.map(({ name, ids }, k) => ({ id: k + 1, name, value: suggestValue(ids, next), auto: true, color: "#336699", ids, box: null, nameAt: null }));
  const boxes = placeBoxes(p, shape), words = placeWords(p, shape, boxes, letter);
  return { made, p, shape, found: check(p, shape, { boxes, words, bytes: toSvg(p, shape, boxes, words.words).length }) };
}

test("a city plan becomes a map that only needs names", () => {
  const p = plan(1400, 1000, BLUE);
  for (let y = 0; y < 14; y++) for (let x = 0; x < 20; x++) {
    if (Math.hypot((x - 9.5) / 10, (y - 6.5) / 7) > 1) continue;
    p.rect(105 + x * 60, 85 + y * 60, 105 + x * 60 + 56, 85 + y * 60 + 56, STONE);
  }
  p.rect(100, 480, 1300, 520, BLUE);
  p.rect(1310, 60, 1380, 130, STONE);
  const found = findAreas(p, { shows: "lines", water: [BLUE], narrow: 12 });
  assert.ok(found.count > 180);
  const { made, found: problems, shape } = mapOf(planWorld(found), { territories: 80 });
  assert.equal(made.count, 80);
  assert.deepEqual(problems.filter((x) => x.level === "rule").map((x) => x.code), ["unnamed"]);
  assert.deepEqual(made.names, {});
  assert.deepEqual(made.bonuses.map((b) => b.name), made.bonuses.map((_, k) => `Bonus ${k + 1}`));
  const pieces = patches({ w: found.w, cells: made.cells, h: found.h }, isTerritory).list;
  assert.equal(pieces.length, shape.ids.length, "nothing is joined across the water");
});

test("areas left out become sea on their own and unused land beside others, and at least one stays", () => {
  const legend = findAreas(canals(30), { shows: "land", water: [BLUE] });
  const alone = planWorld(legend, new Set([at(legend, 100, 200)]));
  assert.equal(at({ ...legend, cells: decode(alone.cells, legend.cells.length) }, 100, 200), SEA);
  const found = findAreas(canals(10), { shows: "land", water: [BLUE], narrow: 12 });
  const world = planWorld(found, new Set([at(found, 100, 200)]));
  assert.equal(world.regions.length, 1);
  const { made } = mapOf(world, { territories: 20 });
  assert.equal(at({ ...found, cells: made.cells }, 100, 200), LAND);
  assert.ok(isTerritory(at({ ...found, cells: made.cells }, 500, 200)));
  assert.throws(() => planWorld(found, new Set([1, 2])), /at least one/);
  assert.throws(() => planWorld(findAreas(plan(200, 200, BLUE), { shows: "land", water: [BLUE] })), /No areas/);
});

test("a saved project made from a picture makes the same map again", () => {
  const { p } = mapOf(planWorld(findAreas(canals(30), { shows: "land", water: [BLUE] })), { territories: 20 });
  p.fit = { mountains: "land", territories: 20, evenness: 50, seed: 4 };
  const again = parse(JSON.parse(JSON.stringify(serialize(p))));
  assert.equal(again.world.nameless, true);
  assert.deepEqual(fromWorld(again.world, { territories: 20 }, random(4)).cells, p.grid.cells);
});
