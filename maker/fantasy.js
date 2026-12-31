import { parseWorld, readWorld } from "./azgaar.js";
import { bonusColor } from "./bonuses.js";
import { CELL, LAND, centres, createGrid, decode, isTerritory } from "./grid.js";
import { pathOf, trace } from "./trace.js";
import { LAKE } from "./world.js";

const VERSION = "1.164.0", PATIENCE = 30000;
const $ = (id) => document.getElementById(id);
const svg = (name, attrs, text = "") => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.textContent = text;
  return e;
};
const within = (v, min, max) => Math.min(max, Math.max(min, Math.round(v)));

// With a share of 100, every town gets a province that grows until it meets the next. A lower share leaves gaps, which
// Azgaar fills with provinces of its own. The capitals come on top of the towns asked for.
export function settingsFor({ territories, countries, land, names, sizes }) {
  const states = countries ? within(countries, 2, 30) : within(territories / 7, 3, 20);
  return {
    statesNumber: states, manors: Math.max(states, territories - states), provincesRatio: 100,
    ...(land && { template: land }), ...(names && { culturesSet: names }), ...(sizes && { sizeVariety: { even: 0, mixed: 6 }[sizes] }),
  };
}

export function snapshot({ pack, options }) {
  const { cells, vertices } = pack, { graph, lore } = options.map;
  return {
    info: { mapName: lore.name, width: graph.width, height: graph.height },
    pack: {
      cells: Array.from(cells.i, (i) => ({ v: cells.v[i], f: cells.f[i], h: cells.h[i], state: cells.state[i], province: cells.province[i] })),
      vertices: vertices.p.map((p, i) => ({ i, p })), features: pack.features, states: pack.states, provinces: pack.provinces,
    },
  };
}

let data = null, frame = null, turn = 0, all = 0, wish = 0;
const without = new Set();

function drop() {
  frame?.remove();
  frame = null;
}

async function ready(own) {
  const until = Date.now() + PATIENCE;
  while (Date.now() < until) {
    await new Promise((r) => setTimeout(r, 100));
    if (own !== turn) return false;
    if (frame.contentWindow.worldMade) return true;
  }
  throw new Error("The world didn't appear. Try again, or make one on Azgaar's own page and open its file here.");
}

async function make() {
  const own = ++turn;
  drop();
  const settings = settingsFor({
    territories: within(Number($("newCount").value) || 100, 20, 300), countries: Number($("newStates").value) || 0,
    land: $("newLand").value, names: $("newNames").value, sizes: $("newSizes").value,
  });
  localStorage.setItem("azgaar.version", VERSION);
  localStorage.setItem("azgaar.fmg-disable-click-arrow-tooltip", "true");
  localStorage.setItem("azgaar.fmg-locks", JSON.stringify(settings));
  frame = Object.assign(document.createElement("iframe"), { title: "Azgaar's Fantasy Map Generator" });
  frame.src = `../azgaar/index.html?seed=${crypto.getRandomValues(new Uint32Array(1))[0] % 1e9}&width=1200&height=857`;
  $("worldTools").append(frame);
  busy(true);
  try {
    if (!(await ready(own))) return;
    const style = frame.contentDocument.createElement("style");
    style.textContent = "#assistantBubble, #loading { display: none !important; }";
    frame.contentDocument.head.append(style);
    show(snapshot(frame.contentWindow));
  } finally {
    if (own === turn) busy(false);
  }
}

function busy(on) {
  $("makeWorld").disabled = $("anotherWorld").disabled = $("useWorld").disabled = on;
  $("worldWait").textContent = on ? "Making a world…" : "";
}

function show(next) {
  draw(next);
  data = next;
  if (without.size) $("newCount").value = wish;
  without.clear();
  tell();
  $("changeWorld").hidden = !frame;
  $("worldBox").hidden = $("useWorld").hidden = $("anotherWorld").hidden = false;
  $("makeWorld").hidden = true;
}

function draw(next) {
  const { width, height, countries, regions, cells } = readWorld(next, 7e5);
  const provinces = createGrid(width, height), states = createGrid(width, height);
  provinces.cells = decode(cells, provinces.cells.length).map((v) => (v === LAKE ? 0 : v));
  states.cells = provinces.cells.map((v) => (v === LAND || !v ? (v ? countries.length + 1 : 0) : regions[v - 1][1] + 1));
  const outlines = trace(states, { cell: CELL }), spots = centres(states), map = $("fantasyWorld");
  map.setAttribute("viewBox", `0 0 ${width} ${height}`);
  const shapes = [], words = [];
  for (const [id, outline] of outlines) {
    if (!isTerritory(id) || id < 1) continue;
    const e = svg("path", { d: pathOf(outline), "fill-rule": "evenodd", fill: id > countries.length ? "#8d9486" : bonusColor(id) });
    shapes.push(e);
    if (id > countries.length) continue;
    e.dataset.country = id - 1;
    for (const [k, v] of [["tabindex", 0], ["role", "button"], ["aria-label", countries[id - 1]]]) e.setAttribute(k, v);
    e.append(svg("title", {}, countries[id - 1]));
    words.push(svg("text", { x: spots.get(id).x * CELL, y: spots.get(id).y * CELL }, countries[id - 1]));
  }
  const lines = [...trace(provinces, { cell: CELL })].filter(([id]) => isTerritory(id) && id > 0).map(([, outline]) => pathOf(outline)).join("");
  map.replaceChildren(...shapes, svg("path", { d: lines, class: "province-lines" }), ...words);
}

// Leaving countries out lowers the number of territories by the same share.
function tell(resize = false) {
  const { countries, regions } = readWorld(data, 1e5, without), left = without.size;
  if (!left) all = regions.length;
  if (resize) $("newCount").value = left ? within((wish * regions.length) / all, 20, 300) : wish;
  else wish = Math.round((Number($("newCount").value) * all) / regions.length);
  for (const e of $("fantasyWorld").querySelectorAll("[data-country]")) {
    const out = without.has(Number(e.dataset.country));
    e.classList.toggle("out", out);
    e.setAttribute("aria-pressed", !out);
  }
  $("worldCount").textContent = `${countries.length} ${countries.length === 1 ? "country" : "countries"} with ${regions.length} provinces${left ? `, ${left} left out` : ""}. They'll make ${$("newCount").value} territories.`;
}

export function setupFantasy(toast) {
  const attempt = async (act) => {
    try {
      await act();
    } catch (err) {
      drop();
      $("changeWorld").hidden = true;
      toast(err.message);
    }
  };
  $("makeWorld").onclick = $("anotherWorld").onclick = () => attempt(make);
  $("fantasyWorld").addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    e.target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  $("fantasyWorld").addEventListener("click", (e) => {
    const { country } = e.target.closest("[data-country]")?.dataset ?? {};
    if (country === undefined) return;
    const k = Number(country), was = new Set(without);
    if (!without.delete(k)) without.add(k);
    try {
      tell(true);
    } catch (err) {
      without.clear();
      for (const id of was) without.add(id);
      toast(err.message);
    }
  });
  $("changeWorld").onclick = () => $("worldTools").classList.add("open");
  $("doneWorld").onclick = () => {
    if (frame.contentWindow.options.app.mode) return toast("Finish or cancel what you're editing in Azgaar's tools first.");
    try {
      show(snapshot(frame.contentWindow));
      $("worldTools").classList.remove("open");
      $("changeWorld").focus();
    } catch (err) {
      toast(err.message);
    }
  };
  $("newCount").addEventListener("input", () => data && tell());
  $("newFile").onchange = () => $("newFile").files[0] && attempt(async () => {
    turn++;
    drop();
    busy(false);
    show(parseWorld(await $("newFile").files[0].text()));
  });
}

export function chosenWorld(size) {
  if (!data) throw new Error("Make a world first.");
  return readWorld(data, size, without);
}

export function forgetWorld() {
  turn++;
  drop();
  data = null;
  $("newFile").value = "";
  $("worldBox").hidden = $("useWorld").hidden = $("anotherWorld").hidden = $("changeWorld").hidden = true;
  $("makeWorld").hidden = false;
}
