import { bonusColor, suggestGroups, suggestValue } from "./bonuses.js";
import { check } from "./checks.js";
import { BOX, bendTo, connectionLines, inkOn, linkKey, linkName, measure, nameOf, nextTo, onOutline, placeBoxes, placeWords, shift, toDetails, toSvg } from "./export.js";
import { CELL, LAND, SEA, WASTE, absorbSpecks, applyDiff, cut, diff, divide, fill, isTerritory, paint, random, replaceAll } from "./grid.js";
import { generate, mostTerritories } from "./generate.js";
import { addIsland, divideDrawn, divideLand, naturalCoast } from "./land.js";
import { chosenPlan, forgetPlan, setupConvert } from "./convert.js";
import { letter } from "./lettering.js";
import { chosenBorders, loadBorders, loadPicker, setupPicker, showMode } from "./picker.js";
import { setupGuide } from "./guide.js";
import { nameLike, namesLike, sharedName } from "./names.js";
import { deleteProject, fitSize, listProjects, loadProject, newProject, parse, restoreProject, saveProject, serialize } from "./store.js";
import { pathOf, rasterize, trace } from "./trace.js";
import { chosenWorld, forgetWorld, setupFantasy } from "./fantasy.js";
import { fromBorders, fromWorld, listed } from "./world.js";

const $ = (id) => document.getElementById(id);
const STEPS = {
  land: {
    tip: "Outline, paint or add islands.\nCoasts come out natural.\nTracing? Add your picture first and turn off Natural coast.",
    tools: [["outline", "Outline land", "Draw around an area and let go: everything inside becomes land, or territories if you tick Divide into territories."], ["outlineSea", "Outline sea", "Draw around an area and let go: everything inside becomes sea."], ["island", "Add island", "Click the sea for a small island, or drag from its middle for a larger one. Undo and try again for another shape."], ["paintLand", "Paint land", "Drag to add land."], ["paintSea", "Paint sea", "Drag to turn land into sea. This also removes territories."], ["fill", "Fill", "Click an enclosed stretch of sea to turn it into land, or unused land to turn it into sea."]],
  },
  territories: {
    tip: "Divide the land, or draw borders yourself.\nWar.app needs at least 20.\n80 to 150 is usual for competitive maps.",
    tools: [["border", "Draw border", "Draw a line from edge to edge to cut the land in two. Click unused land to make it one territory."], ["divideLand", "Divide land", "Click unused land to divide that piece into territories. Undo and click again for a different result."], ["grow", "Extend", "Start in a territory and drag over its neighbours to extend it."], ["new", "Paint new", "Drag over land to paint a new territory."], ["merge", "Merge", "Click a territory, then the one to add to it."], ["unuse", "Paint unused", "Drag to turn territory into unused land."], ["waste", "Paint wasteland", "Drag to make mountains or desert nobody can cross. Leave a gap, or use Connect in step 3, for a pass."], ["select", "Select", "Click a territory to name, split or remove it."]],
  },
  connections: {
    tip: "Territories that touch are already connected.\nClick two others to connect them over water.\nClick a line to move or bend it.",
    tools: [["link", "Connect", "Click two territories to connect them. Click the same two again to remove the connection. Click a line to move it or change its shape."]],
  },
  bonuses: {
    tip: "Hold every territory in a bonus to earn its income.\n3 to 7 territories works best.\nMix small and large ones.",
    tools: [["bonus", "Edit bonuses", "Click a territory to choose its bonus, then others to add or remove them. Drag boxes and names to move them."]],
  },
  check: {
    tip: "Red: must be fixed before going public.\nYellow: only advice.\n88 shows whether army numbers fit.",
    tools: [["look", "Look around", "Click a problem to show the territories it's about."]],
  },
  export: {
    tip: "Download both files.\nFollow the steps on the right.\nYour map stays private until you make it public.",
    tools: [["look", "Look around", "The map as it's exported. In a game, War.app colours the territories by player."]],
  },
};
const BRUSHES = ["paintLand", "paintSea", "grow", "new", "unuse", "waste"];
const LINES = ["outline", "outlineSea", "border"];
const COASTS = ["outline", "outlineSea", "paintLand", "paintSea"];

let P = null, picture = null;
let step = "land", tool = "outline";
let shape = null, boxes = new Map(), words = { words: [], missing: [] }, problems = [];
let view = { x: 0, y: 0, w: 1, h: 1 };
let undos = [], redos = [];
let selected = null, activeBonus = null, first = null, activeLine = null, lit = new Set();
let space = false;

function el(name, attrs = {}, parent) {
  const e = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  parent?.appendChild(e);
  return e;
}

function html(name, props = {}, ...children) {
  const e = Object.assign(document.createElement(name), props);
  e.append(...children);
  return e;
}

const meta = () => {
  const { grid, id, nextId, exported, world, ...rest } = P;
  return JSON.stringify(rest);
};
const newId = () => P.nextId++;

function dropMissing() {
  const there = new Set(P.grid.cells);
  for (const id of Object.keys(P.names)) if (!there.has(Number(id))) delete P.names[id];
  P.links = P.links.filter((l) => l.every((id) => there.has(id)));
  const keys = new Set(P.links.map(([a, b]) => linkKey(a, b)));
  for (const own of [P.bends, P.ends]) for (const key of Object.keys(own)) if (!keys.has(key)) delete own[key];
  for (const b of P.bonuses) b.ids = b.ids.filter((id) => there.has(id));
}

let before = null;
function begin(cells = false) {
  before = { meta: meta(), cells: cells ? P.grid.cells.slice() : null };
}

function commit() {
  const start = before;
  before = null;
  if (start.cells) {
    shape = null;
    dropMissing();
  }
  const patch = start.cells ? diff(start.cells, P.grid.cells) : null;
  updateValues();
  const after = meta();
  if (after === start.meta && !patch?.at.length) return refresh();
  undos.push({ from: start.meta, to: after, patch });
  if (undos.length > 100) undos.shift();
  redos = [];
  refresh();
  save();
}

function change(act, { cells = false } = {}) {
  begin(cells);
  act();
  commit();
}

function travel(from, to, back) {
  const entry = from.pop();
  if (!entry) return;
  if (entry.patch) {
    applyDiff(P.grid.cells, entry.patch, back ? entry.patch.from : entry.patch.to);
    shape = null;
  }
  Object.assign(P, JSON.parse(back ? entry.from : entry.to));
  to.push(entry);
  first = null;
  refresh();
  save();
}

function updateValues() {
  if (!P.bonuses.some((b) => b.auto)) return;
  const next = nextTo(P, shapeNow());
  for (const b of P.bonuses) if (b.auto) b.value = suggestValue(b.ids, next);
}

function shapeNow() {
  shape ??= measure(P);
  return shape;
}

function refresh() {
  shapeNow();
  if (selected && !shape.outlines.has(selected)) selected = null;
  if (first && !shape.outlines.has(first)) first = null;
  if (activeBonus !== null && !P.bonuses.some((b) => b.id === activeBonus)) activeBonus = null;
  boxes = placeBoxes(P, shape);
  words = placeWords(P, shape, boxes, letter);
  drawAll();
  renderPanels();
  clearTimeout(refresh.timer);
  refresh.timer = setTimeout(renderChecks, 120);
}

const pastel = (id) => `hsl(${(235 + ((id * 137.5) % 310)) % 360} 45% ${70 + (id % 3) * 5}%)`;
const paths = new Map();
function drawOutlines(outlines) {
  const land = outlines.has(LAND) ? pathOf(outlines.get(LAND)) : "";
  $("unused").setAttribute("d", land);
  $("wasteland").setAttribute("d", outlines.has(WASTE) ? pathOf(outlines.get(WASTE)) : "");
  for (const [id, p] of paths) if (!outlines.has(id)) p.remove(), paths.delete(id);
  for (const [id, rings] of outlines) {
    if (!isTerritory(id)) continue;
    let p = paths.get(id);
    if (!p) {
      p = el("path", { class: "terr", "fill-rule": "evenodd", "data-id": id }, $("lands"));
      p.style.fill = pastel(id);
      paths.set(id, p);
    }
    const d = pathOf(rings);
    if (p.d0 !== d) p.setAttribute("d", d), (p.d0 = d);
  }
}

function drawLines() {
  $("links").textContent = "";
  for (const { points, pass } of connectionLines(P, shape)) el("polyline", { points: points.join(" "), class: pass ? "link pass" : "link" }, $("links"));
  drawHandles();
}

function drawHandles() {
  $("handles").textContent = "";
  const line = step === "connections" && shape && connectionLines(P, shape).find((l) => linkKey(l.a, l.b) === activeLine);
  if (!line) return;
  const { ends: [x1, y1, x2, y2], points } = line, middle = points.length > 2 ? points[points.length >> 1] : [(x1 + x2) / 2, (y1 + y2) / 2];
  const r = (7 * view.w) / $("map").clientWidth;
  for (const [part, [cx, cy]] of [["middle", middle], ["from", [x1, y1]], ["to", [x2, y2]]]) el("circle", { cx, cy, r, class: `handle ${part}`, "data-part": part }, $("handles"));
}

function moveLine(part, p) {
  const line = connectionLines(P, shape).find((l) => linkKey(l.a, l.b) === activeLine), ends = [...line.ends];
  if (part === "from") ends.splice(0, 2, ...onOutline(shape.outlines.get(line.a), p));
  if (part === "to") ends.splice(2, 2, ...onOutline(shape.outlines.get(line.b), p));
  P.ends = { ...P.ends, [activeLine]: ends };
  P.bends = { ...P.bends, [activeLine]: part === "middle" ? bendTo(ends, p) : line.bend };
  drawLines();
}

function drawAll() {
  const [w, h] = P.size;
  for (const id of ["sea", "picture"]) $(id).setAttribute("width", w), $(id).setAttribute("height", h);
  $("sea").setAttribute("fill", P.sea);
  $("unused").setAttribute("fill", P.land);
  $("wasteland").setAttribute("fill", P.waste);
  drawOutlines(shape.outlines);
  const byBonus = !["land", "territories"].includes(step);
  const bonusOf = new Map(P.bonuses.flatMap((b) => b.ids.map((id) => [id, b])));
  const on = new Set(step === "bonuses" ? P.bonuses.find((b) => b.id === activeBonus)?.ids : [selected, first]);
  for (const [id, p] of paths) {
    const b = bonusOf.get(id);
    p.style.fill = byBonus ? (b ? `color-mix(in srgb, ${b.color} 45%, #f1f1ee)` : "#d9d9d6") : pastel(id);
    p.classList.toggle("on", on.has(id));
    p.classList.toggle("lit", lit.has(id));
    if (on.has(id) || lit.has(id)) $("lands").append(p);
  }

  drawLines();

  $("labels").textContent = "";
  for (const [id, c] of shape.spots) {
    const text = byBonus ? (step === "connections" ? "" : "88") : step === "territories" ? P.names[id]?.trim() : "";
    if (text) el("text", { x: c.x, y: c.y, class: byBonus ? "label army" : "label" }, $("labels")).textContent = text;
  }

  $("boxes").textContent = $("words").textContent = "";
  if (!byBonus || step === "connections") return;
  for (const b of P.bonuses) {
    const at = boxes.get(b.id);
    if (!at) continue;
    const g = el("g", { class: "bonus-box", "data-bonus": b.id, transform: `translate(${at.x} ${at.y})` }, $("boxes"));
    g.classList.toggle("light", inkOn(b.color) === "#1f2937");
    g.classList.toggle("on", b.id === activeBonus);
    el("rect", { width: BOX, height: BOX, fill: b.color }, g);
    el("text", { x: BOX / 2, y: BOX / 2 + 0.5 }, g).textContent = b.value;
    el("title", {}, g).textContent = b.name;
  }
  for (const word of words.words) {
    const g = el("g", { class: "word", "data-key": word.key, transform: `translate(${word.x} ${word.y})` }, $("words"));
    el("rect", { width: word.w, height: word.h }, g);
    el("path", { d: pathOf(shift(word.rings, 0, 0)), fill: word.ink, "fill-rule": "evenodd" }, g);
  }
}

function showPicture() {
  const img = $("picture");
  const visible = picture && ["land", "territories"].includes(step);
  if (picture && img.getAttribute("href") !== picture) img.setAttribute("href", picture);
  if (!picture) img.removeAttribute("href");
  img.style.display = visible ? "" : "none";
  $("frame").style.setProperty("--fill", visible ? 1 - $("see").value / 100 : 1);
  $("pictureOn").hidden = !picture;
  $("pictureOff").hidden = !!picture;
}

function setStep(name) {
  step = name;
  lit = new Set();
  selected = first = activeLine = null;
  for (const b of $("steps").children) {
    b.classList.toggle("on", b.dataset.step === name);
    if (b.dataset.step === name) b.setAttribute("aria-current", "step");
    else b.removeAttribute("aria-current");
  }
  $("stepTip").textContent = STEPS[name].tip;
  $("stepMore").dataset.guide = name;
  $("stepMore").setAttribute("aria-label", `More about ${name}`);
  $("tools").replaceChildren(...STEPS[name].tools.map(([id, label]) => {
    const b = html("button", { type: "button", textContent: label });
    b.dataset.tool = id;
    return b;
  }));
  $("tools").hidden = STEPS[name].tools.length < 2;
  setTool(STEPS[name].tools[0][0]);
  showPicture();
  drawAll();
  renderPanels();
}

function setTool(name) {
  tool = name;
  if (tool !== "select") selected = null;
  first = null;
  for (const b of $("tools").children) b.classList.toggle("on", b.dataset.tool === name), b.setAttribute("aria-pressed", b.dataset.tool === name);
  $("brushRow").hidden = !BRUSHES.includes(name);
  $("naturalRow").hidden = !COASTS.includes(name);
  $("divideNewRow").hidden = !["outline", "island"].includes(name);
  $("frame").classList.toggle("draws", BRUSHES.includes(name) || LINES.includes(name) || ["fill", "island", "divideLand"].includes(name));
  $("frame").classList.toggle("placing", name === "bonus");
  $("cursor").setAttribute("r", 0);
  hint();
}

function hint(text, warn = false) {
  clearTimeout(hint.timer);
  $("hint").textContent = text ?? STEPS[step].tools.find(([id]) => id === tool)[2];
  $("hint").classList.toggle("warn", warn);
  if (text) hint.timer = setTimeout(hint, 5000);
}

function renderPanels() {
  for (const card of document.querySelectorAll("[data-panel]")) card.hidden = !card.dataset.panel.split(" ").includes(step);
  $("selectedCard").hidden = step !== "territories" || !selected;
  if (selected) $("selectedTitle").textContent = nameOf(P, selected);
  $("fitCard").hidden = step !== "territories" || !P.fit;
  if (P.fit) renderFit();
  $("undo").disabled = !undos.length;
  $("redo").disabled = !redos.length;
  for (const [id, value] of [["mapName", P.name], ["seaColor", P.sea], ["landColor", P.land], ["wasteColor", P.waste]]) if (document.activeElement !== $(id)) $(id).value = value;
  $("showTitle").checked = P.showTitle;
  $("showNames").checked = P.showNames;
  if (step === "territories") renderNames();
  if (step === "connections") renderLinks();
  if (step === "bonuses") renderBonuses();
  if (step === "export") renderExport();
}

function renderFit() {
  $("fitCount").value = $("fitCountOut").textContent = P.fit.territories;
  $("fitEven").value = P.fit.evenness;
  $("fitReal").textContent = P.fit.mountains ? "Azgaar's provinces" : "Real regions";
  const n = shape.ids.length;
  $("fitResult").textContent = n === P.fit.territories ? "" : `The map has ${n} now.`;
}

const DICE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/></svg>';
const namesInUse = () => [...Object.values(P.names), ...P.bonuses.map((b) => b.name)];
const unnamed = () => shape.ids.filter((id) => !P.names[id]?.trim());

function renderNames() {
  const list = $("names");
  const key = shape.ids.join();
  if (list.dataset.key !== key) {
    list.dataset.key = key;
    list.replaceChildren(...shape.ids.map((id) => {
      const input = html("input", { type: "text", maxLength: 80, autocomplete: "off", spellcheck: false });
      input.setAttribute("aria-label", `Name of territory ${id}`);
      const dice = html("button", { type: "button", className: "icon-btn dice", title: "Random name", innerHTML: DICE });
      dice.setAttribute("aria-label", `Random name for territory ${id}`);
      const li = html("li", {}, html("span", { className: "no", textContent: id }), input, dice);
      li.dataset.id = id;
      return li;
    }));
  }
  for (const li of list.children) {
    const id = Number(li.dataset.id), input = li.querySelector("input");
    if (document.activeElement !== input || input.value.trim() === (P.names[id] ?? "")) input.value = P.names[id] ?? "";
    li.classList.toggle("on", id === selected);
  }
  const left = unnamed().length, named = shape.ids.length - left;
  $("nameRest").hidden = !left;
  $("nameRest").textContent = left === 1 ? "Name the last one at random" : `Name ${named ? "the other" : "all"} ${left} at random`;
  $("nameCount").textContent = shape.ids.length ? `${named} of ${shape.ids.length} named` : "";
  $("nameHelp").textContent = shape.ids.length ? "Press Enter to go to the next one." : "Territories appear here once you've made some.";
}

const bendNames = ([x1, y1, x2, y2]) => {
  const flat = Math.abs(x2 - x1) >= Math.abs(y2 - y1), first = flat ? x2 > x1 : y2 < y1;
  const [one, other] = flat ? ["Round, up", "Round, down"] : ["Round, left", "Round, right"];
  return [[0, "Straight"], [1, first ? one : other], [-1, first ? other : one]];
};
const setBend = (a, b, bend) => change(() => (P.bends = { ...P.bends, [linkKey(a, b)]: bend }));
const letGo = (a, b) => change(() => {
  P.bends = { ...P.bends };
  P.ends = { ...P.ends };
  delete P.bends[linkKey(a, b)];
  delete P.ends[linkKey(a, b)];
});
const LINE_HELP = "Drag its ends along the coast, or its middle to bend it. Click it again for the next shape.";

function pickLine(a, b) {
  activeLine = linkKey(a, b);
  light([a, b]);
  hint(LINE_HELP);
}

function nextShape(p) {
  const reach = (8 * view.w) / $("map").clientWidth;
  const off = ({ points }) => Math.min(...points.slice(1).map(([x2, y2], i) => {
    const [x1, y1] = points[i], dx = x2 - x1, dy = y2 - y1;
    const t = Math.min(1, Math.max(0, ((p[0] - x1) * dx + (p[1] - y1) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(p[0] - x1 - t * dx, p[1] - y1 - t * dy);
  }));
  const [near] = connectionLines(P, shape).map((l) => ({ ...l, off: off(l) })).filter((l) => l.off <= reach).sort((a, b) => a.off - b.off);
  if (!near) return false;
  const { a, b, ends, bend } = near, shapes = bendNames(ends);
  if (activeLine !== linkKey(a, b)) return pickLine(a, b), true;
  const [next, name] = shapes[(shapes.findIndex(([v]) => v === Math.sign(bend)) + 1) % 3];
  setBend(a, b, next);
  hint(`${nameOf(P, a)} – ${nameOf(P, b)}: ${name.toLowerCase()}. Click again for the next shape.`);
  return true;
}

function renderLinks() {
  const lines = new Map(connectionLines(P, shape).map((l) => [linkKey(l.a, l.b), l]));
  const kinds = new Set([...lines.keys()].map((key) => (key in P.bends ? P.bends[key] !== 0 : P.curved)));
  $("allLines").value = kinds.size > 1 ? "" : (kinds.size ? kinds.has(true) : P.curved) ? "round" : "straight";
  $("linkCount").textContent = P.links.length || "";
  $("linkList").replaceChildren(...P.links.map(([a, b]) => {
    const remove = html("button", { type: "button", className: "icon-btn", textContent: "×", title: "Remove" });
    remove.setAttribute("aria-label", `Remove the connection between ${nameOf(P, a)} and ${nameOf(P, b)}`);
    remove.onclick = () => change(() => (P.links = P.links.filter((l) => !(l[0] === a && l[1] === b))));
    const show = html("button", { type: "button", className: "link-btn text", textContent: `${nameOf(P, a)} – ${nameOf(P, b)}` });
    show.onclick = () => pickLine(a, b);
    const { ends, bend } = lines.get(linkKey(a, b));
    const look = html("select", {}, ...[["auto", "Automatic"], ...bendNames(ends)].map(([value, textContent]) => html("option", { value, textContent })));
    look.value = linkKey(a, b) in P.bends ? Math.sign(bend) : "auto";
    look.setAttribute("aria-label", `Line between ${nameOf(P, a)} and ${nameOf(P, b)}`);
    look.onchange = () => {
      activeLine = linkKey(a, b);
      if (look.value === "auto") letGo(a, b);
      else setBend(a, b, Number(look.value));
    };
    return html("li", {}, show, look, remove);
  }));
  if (!P.links.length) $("linkList").replaceChildren(html("li", { className: "muted", textContent: "None yet." }));
}

function ownName(b) {
  const [largest] = [...b.ids].sort((x, y) => shape.area.get(y) - shape.area.get(x));
  const free = (name) => linkName(name) && P.bonuses.every((x) => linkName(x.name) !== linkName(name));
  const shared = sharedName(b.ids.map((id) => P.names[id] ?? ""));
  if (free(shared)) return shared;
  if (linkName(shared) && linkName(shared) === linkName(b.name)) return "";
  if (b.ids.length !== 1 && !/^(Bonus \d+)?$/.test(b.name)) return "";
  const name = P.names[largest]?.trim() ?? "";
  return free(name) ? name : "";
}

function renderBonuses() {
  const next = nextTo(P, shape);
  const list = $("bonusList");
  const key = P.bonuses.map((b) => b.id).join();
  if (list.dataset.key !== `${P.id} ${key}`) {
    list.dataset.key = `${P.id} ${key}`;
    list.replaceChildren(...P.bonuses.map(({ id }) => {
      const field = (type, prop, label) => {
        const input = html("input", { type, title: label, autocomplete: "off" });
        input.setAttribute("aria-label", label);
        input.dataset.prop = prop;
        return input;
      };
      const remove = html("button", { type: "button", className: "icon-btn", textContent: "×", title: "Delete bonus" });
      remove.setAttribute("aria-label", "Delete bonus");
      const li = html("li", {}, field("color", "color", "Colour"), field("text", "name", "Bonus name"), field("number", "value", "Income"), remove, html("span", { className: "sub" }));
      li.dataset.id = id;
      return li;
    }));
  }
  P.bonuses.forEach((b, k) => {
    const li = list.children[k];
    for (const input of li.querySelectorAll("input")) if (document.activeElement !== input || input.type !== "text") input.value = b[input.dataset.prop];
    li.classList.toggle("on", b.id === activeBonus);
    const wanted = suggestValue(b.ids, next);
    const sub = li.querySelector(".sub");
    sub.replaceChildren(`${b.ids.length} ${b.ids.length === 1 ? "territory" : "territories"}`);
    const random = html("button", { type: "button", className: "link-btn", textContent: "Random name", title: "A made-up name that sounds like the others on this map" });
    random.dataset.random = 1;
    const own = ownName(b);
    if (own) {
      const take = html("button", { type: "button", className: "link-btn", textContent: `Use “${own}”`, title: "Name it after its territories" });
      take.dataset.own = own;
      sub.append(" · ", take);
    }
    sub.append(" · ", random);
    if (b.value !== wanted) {
      const use = html("button", { type: "button", className: "link-btn", textContent: `Use suggested +${wanted}` });
      use.dataset.use = 1;
      sub.append(" · ", use);
    }
  });
  const held = new Set(P.bonuses.flatMap((b) => b.ids));
  const left = shape.ids.length - held.size;
  $("bonusCount").textContent = !shape.ids.length ? "" : left ? `${left} ${left === 1 ? "territory" : "territories"} left` : "Every territory has one";
  $("suggest").disabled = !left;
  const lost = words.missing.length;
  $("wordNote").textContent = `War.app draws territories over lettering, so names go on the sea, unused land or wasteland.${lost ? ` No room nearby for ${lost} ${lost === 1 ? "name" : "names"}.` : ""}`;
}

function renderChecks() {
  if (!P) return;
  const svg = toSvg(P, shape, boxes, words.words);
  problems = check(P, shape, { boxes, words, bytes: new Blob([svg]).size });
  const rules = problems.filter((p) => p.level === "rule");
  $("problems").hidden = !rules.length;
  $("problems").textContent = rules.length;
  $("problems").title = `${rules.length} to fix`;
  for (const [id, list, fine] of [["ruleList", rules, "Everything War.app asks for is in place."], ["adviceList", problems.filter((p) => p.level === "advice"), "Nothing to point out."]]) {
    $(id).replaceChildren(...list.map((p) => {
      const go = html("button", { type: "button", className: "link-btn", textContent: p.text });
      go.onclick = () => {
        if (p.ids.length) light(p.ids);
        else if (p.step !== "check") setStep(p.step);
      };
      return html("li", {}, go);
    }));
    if (!list.length) $(id).replaceChildren(html("li", { className: "ok", textContent: fine }));
  }
  if (step === "export") renderExport();
}

function renderExport() {
  const n = problems.filter((p) => p.level === "rule").length;
  $("exportState").textContent = n ? `${n} ${n === 1 ? "problem" : "problems"} to fix before the map can go public. You can still upload it to try it out.` : "The map meets War.app's written rules.";
  $("getSvg").disabled = $("getDetails").disabled = !shape.ids.length;
}

function light(ids) {
  lit = new Set(ids);
  drawAll();
}

function applyView() {
  $("map").setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
  if (P) drawHandles();
}

function fit() {
  view = { x: 0, y: 0, w: P.size[0], h: P.size[1] };
  applyView();
}

function clampView() {
  view.x = Math.min(Math.max(view.x, 0), P.size[0] - view.w);
  view.y = Math.min(Math.max(view.y, 0), P.size[1] - view.h);
}

function zoom(factor, cx = view.x + view.w / 2, cy = view.y + view.h / 2) {
  const nw = Math.min(P.size[0], Math.max(P.size[0] / 16, view.w / factor)), k = nw / view.w;
  view = { x: cx - (cx - view.x) * k, y: cy - (cy - view.y) * k, w: nw, h: view.h * k };
  clampView();
  applyView();
}

function toMap(e) {
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform($("map").getScreenCTM().inverse());
  return [p.x, p.y];
}

const toCell = ([x, y]) => [x / CELL, y / CELL];
const indexAt = ([x, y]) => {
  const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
  return cx < 0 || cy < 0 || cx >= P.grid.w || cy >= P.grid.h ? -1 : cy * P.grid.w + cx;
};
const valueAt = (p) => P.grid.cells[indexAt(p)] ?? SEA;

const chance = () => random(Math.random() * 2 ** 32);
const roughen = (from) => COASTS.includes(tool) && $("natural").checked && naturalCoast(P.grid, from, chance());

let action = null;
function startStroke(p) {
  if (tool === "island") return (action = { kind: "island", points: [p] });
  if (BRUSHES.includes(tool)) {
    let value = { paintLand: LAND, paintSea: SEA, unuse: LAND, waste: WASTE }[tool], allowed = (v) => v !== SEA;
    if (tool === "paintLand") allowed = (v) => v === SEA;
    if (tool === "paintSea") allowed = (v) => v !== SEA;
    if (tool === "grow") {
      value = valueAt(p);
      if (!isTerritory(value)) return hint("Start inside the territory you want to extend.", true);
    }
    if (tool === "grow" || tool === "new") allowed = (v) => v !== SEA;
    begin(true);
    const from = P.grid.cells.slice();
    if (tool === "new") value = newId();
    action = { kind: "brush", value, allowed, from, last: toCell(p) };
    brush(p);
  } else action = { kind: "line", points: [p] };
}

let frameAsked = false;
function brush(p) {
  const at = toCell(p);
  paint(P.grid, [action.last, at], $("brush").value / 2 / CELL, action.value, action.allowed);
  action.last = at;
  if (frameAsked) return;
  frameAsked = true;
  requestAnimationFrame(() => {
    frameAsked = false;
    if (action?.kind === "brush") drawOutlines(trace(P.grid, { cell: CELL }));
  });
}

function endStroke() {
  const { kind, points, from } = action;
  action = null;
  $("stroke").setAttribute("d", "");
  if (kind === "island") return endIsland(points);
  if (kind === "brush") {
    roughen(from);
    absorbSpecks(P.grid);
    return commit();
  }
  if (tool === "border") return endBorder(points);
  if (points.length < 3) return;
  const { cells } = P.grid, before = cells.slice();
  const land = tool === "outline";
  change(() => {
    const inside = rasterize([points], P.grid.w, P.grid.h, CELL);
    for (let i = 0; i < cells.length; i++) if (inside[i] && (!land || cells[i] === SEA)) cells[i] = land ? LAND : SEA;
    roughen(before);
    absorbSpecks(P.grid);
  }, { cells: true });
  if (land && $("divideNew").checked) divideOutlined(before);
}

// A step of its own, so Undo takes back the borders and keeps the drawing.
function divideOutlined(before) {
  if (!P.grid.cells.some((v, i) => v === LAND && before[i] === SEA)) return hint("You drew no new land. To divide unused land that's there, use Divide land in step 2.", true);
  let made = [];
  change(() => (made = divideDrawn(P.grid, before, newId, chance())), { cells: true });
  if (made.length > 1) hint(`Divided into ${made.length} territories. For other borders, Undo once and use Divide land in step 2.`);
}

const reachOf = ([a, b]) => (b ? Math.hypot(b[0] - a[0], b[1] - a[1]) : 0);

function endIsland(points) {
  $("cursor").setAttribute("r", 0);
  if (valueAt(points[0]) !== SEA) return hint("Start in the sea. To add to land that's there, use Paint land.", true);
  const drawn = reachOf([points[0], points.at(-1)]), rand = chance();
  const radius = drawn > 8 ? drawn : Math.min(...P.size) * (0.045 + 0.035 * rand());
  let made = [];
  change(() => {
    made = addIsland(P.grid, toCell(points[0]), radius / CELL, rand);
    if (made.length && $("divideNew").checked) divideLand(P.grid, made[0], newId, rand);
  }, { cells: true });
  if (!made.length) hint("There's no room for an island here. Start further from land and from the edge.", true);
}

function endBorder(points) {
  const length = points.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0);
  if (length < 6) {
    const v = valueAt(points[0]);
    if (v === LAND || v === WASTE) change(() => fill(P.grid, indexAt(points[0]), newId()), { cells: true });
    else if (v === SEA) hint("There's no land here. Draw some in step 1.", true);
    return;
  }
  let made = [];
  change(() => (made = cut(P.grid, points.map(toCell), newId)), { cells: true });
  if (!made.length) hint("That line didn't cut anything in two. Draw it all the way from one edge to another.", true);
}

function click(p, target) {
  const id = valueAt(p);
  if (tool === "fill") {
    const i = indexAt(p);
    if (isTerritory(id)) return hint("This is a territory already. Use Paint sea to remove it.", true);
    return change(() => fill(P.grid, i, id === SEA ? LAND : SEA), { cells: true });
  }
  if (tool === "divideLand") {
    if (id !== LAND) return hint(isTerritory(id) ? "This is a territory already. To split it, use Select." : "There's no unused land here. Draw some in step 1.", true);
    return change(() => divideLand(P.grid, indexAt(p), newId, chance()), { cells: true });
  }
  if (tool === "look") return light([]);
  if (tool === "bonus") return clickBonus(id, target);
  if (tool === "link" && !first && (target.dataset.part || !isTerritory(id)) && nextShape(p)) return;
  activeLine = null;
  if (!isTerritory(id)) {
    selected = first = null;
    lit = new Set();
    drawAll();
    return renderPanels();
  }
  if (tool === "select") {
    selected = id;
    drawAll();
    renderPanels();
    const row = $("names").querySelector(`[data-id="${id}"]`);
    row?.scrollIntoView({ block: "nearest" });
    row?.querySelector("input").focus({ preventScroll: true });
    return;
  }
  if (!first || first === id) {
    first = first === id ? null : id;
    return drawAll();
  }
  const a = first;
  first = null;
  if (tool === "merge") {
    change(() => replaceAll(P.grid, id, a), { cells: true });
    hint(`${nameOf(P, a)} is now one territory with it.`);
    return;
  }
  if (shape.touching.some(([x, y]) => (x === a && y === id) || (x === id && y === a))) {
    drawAll();
    return hint("These two touch, so they're connected already.", true);
  }
  const has = (l) => l.includes(a) && l.includes(id);
  change(() => (P.links = P.links.some(has) ? P.links.filter((l) => !has(l)) : [...P.links, [Math.min(a, id), Math.max(a, id)]]));
}

function addBonus(ids = []) {
  const id = Math.max(0, ...P.bonuses.map((b) => b.id)) + 1;
  const names = new Set(P.bonuses.map((b) => b.name));
  let n = P.bonuses.length + 1;
  while (names.has(`Bonus ${n}`)) n++;
  P.bonuses.push({ id, name: `Bonus ${n}`, value: 0, auto: true, color: bonusColor(id), ids, box: null, nameAt: null });
  return id;
}

function clickBonus(id, target) {
  const box = target?.closest?.(".bonus-box");
  if (box) return chooseBonus(Number(box.dataset.bonus));
  if (!isTerritory(id)) return chooseBonus(null);
  const home = P.bonuses.find((b) => b.ids.includes(id));
  const active = P.bonuses.find((b) => b.id === activeBonus);
  if (!active && home) return chooseBonus(home.id);
  change(() => {
    if (!active) return (activeBonus = addBonus([id]));
    if (home) home.ids = home.ids.filter((x) => x !== id);
    if (home !== active) active.ids.push(id);
  });
}

function chooseBonus(id) {
  activeBonus = id;
  drawAll();
  renderBonuses();
  $("bonusList").querySelector("li.on")?.scrollIntoView({ block: "nearest" });
}

function setupPointer() {
  const svg = $("map"), frame = $("frame");
  let pan = null, press = null, drag = null;
  svg.addEventListener("contextmenu", (e) => e.preventDefault());
  svg.addEventListener("pointerdown", (e) => {
    if (action || pan || drag) return;
    svg.setPointerCapture(e.pointerId);
    document.activeElement?.blur?.();
    const p = toMap(e);
    if (space || e.button === 1 || e.button === 2) {
      e.preventDefault();
      pan = { x: e.clientX, y: e.clientY, ...{ vx: view.x, vy: view.y } };
      return;
    }
    if (e.button !== 0) return;
    if (BRUSHES.includes(tool) || LINES.includes(tool) || tool === "island") return startStroke(p);
    const piece = tool === "bonus" && e.target.closest(".bonus-box, .word");
    press = { x: e.clientX, y: e.clientY, p, target: e.target };
    if (e.target.dataset.part) drag = { part: e.target.dataset.part, moved: false };
    if (piece) drag = { piece, start: p, key: piece.dataset.bonus ?? piece.dataset.key, word: !piece.dataset.bonus, moved: false };
  });
  svg.addEventListener("pointermove", (e) => {
    const p = toMap(e);
    if (BRUSHES.includes(tool)) for (const [k, v] of [["cx", p[0]], ["cy", p[1]], ["r", $("brush").value / 2]]) $("cursor").setAttribute(k, v);
    if (action?.kind === "brush") {
      for (const c of e.getCoalescedEvents?.() ?? []) brush(toMap(c));
      return brush(p);
    }
    if (action?.kind === "island") {
      action.points[1] = p;
      const [[cx, cy]] = action.points;
      for (const [k, v] of Object.entries({ cx, cy, r: reachOf(action.points) })) $("cursor").setAttribute(k, v);
      return;
    }
    if (action) {
      const last = action.points.at(-1);
      if (Math.hypot(p[0] - last[0], p[1] - last[1]) < 1.5) return;
      action.points.push(p);
      const area = tool !== "border";
      $("stroke").classList.toggle("area", area);
      return $("stroke").setAttribute("d", `M${action.points.map((q) => q.map((v) => v.toFixed(1)).join(" ")).join("L")}${area ? "Z" : ""}`);
    }
    if (press && !pan && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 4) {
      if (drag) drag.moved = true;
      else pan = { x: press.x, y: press.y, vx: view.x, vy: view.y };
    }
    if (drag?.moved && drag.part) {
      if (!before) begin();
      return moveLine(drag.part, p);
    }
    if (drag?.moved) {
      const at = drag.word ? words.words.find((w) => String(w.key) === drag.key) : boxes.get(Number(drag.key));
      drag.to = [Math.round(at.x + p[0] - drag.start[0]), Math.round(at.y + p[1] - drag.start[1])];
      drag.piece.setAttribute("transform", `translate(${drag.to.join(" ")})`);
      return;
    }
    if (pan) {
      frame.classList.add("moving");
      const scale = svg.getScreenCTM().a;
      view.x = pan.vx - (e.clientX - pan.x) / scale;
      view.y = pan.vy - (e.clientY - pan.y) / scale;
      clampView();
      applyView();
    }
  });
  const stop = (e) => {
    frame.classList.remove("moving");
    const wasPan = pan, wasDrag = drag, wasPress = press;
    pan = drag = press = null;
    if (action) return endStroke();
    if (wasDrag?.moved && wasDrag.part) return before && commit();
    if (wasDrag?.moved) {
      const { key, word, to } = wasDrag;
      return change(() => {
        if (key === "title") P.titleAt = to;
        else P.bonuses.find((b) => b.id === Number(key))[word ? "nameAt" : "box"] = to;
      });
    }
    if (wasPan || !wasPress || e.type === "pointercancel") return;
    click(wasPress.p, wasPress.target);
  };
  svg.addEventListener("pointerup", stop);
  svg.addEventListener("pointercancel", stop);
  svg.addEventListener("pointerleave", () => $("cursor").setAttribute("r", 0));
  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoom(Math.exp(-e.deltaY * 0.0015), ...toMap(e));
  }, { passive: false });
}

const unusedCells = () => [...P.grid.cells.keys()].filter((i) => P.grid.cells[i] === LAND);

// War.app matches a new drawing to the map's details by territory number, so once a map has been exported its numbers
// aren't given out again.
function fillWith(made) {
  const first = P.exported && P.nextId + made.count < WASTE ? P.nextId - 1 : 0;
  P.grid.cells = made.cells.map((v) => (isTerritory(v) ? v + first : v));
  P.nextId = Math.max(P.nextId, first + made.count + 1);
  P.names = Object.fromEntries(Object.entries(made.names).map(([id, name]) => [Number(id) + first, name]));
  P.links = made.links.map((l) => l.map((id) => id + first));
  P.bends = {};
  P.ends = {};
  P.name ||= made.title;
  P.titleAt = null;
  P.bonuses = [];
  for (const { name, ids } of made.bonuses) {
    const id = addBonus(ids.map((v) => v + first));
    P.bonuses.find((b) => b.id === id).name = name;
  }
}

const generateInto = (options) => {
  fillWith(generate({ width: P.size[0], height: P.size[1], ...options }));
  P.fit = null;
};
const fromAzgaar = (world, { seed, ...options }) => fromWorld(world, options, random(seed));
const fromRecipe = (borders, { seed, ...options }) => fromBorders(borders, { mode: "fitted", ...options }, random(seed));

async function refit() {
  const project = P, turn = (refit.turn = (refit.turn ?? 0) + 1);
  const fit = { ...P.fit, territories: Number($("fitCount").value), evenness: Number($("fitEven").value) };
  try {
    const borders = P.fit.mountains ? null : await loadBorders();
    if (P !== project || turn !== refit.turn) return;
    const made = borders ? fromRecipe(borders, fit) : fromAzgaar(P.world, fit);
    if (made.width !== P.size[0] || made.height !== P.size[1]) throw new Error();
    change(() => {
      fillWith(made);
      P.fit = fit;
    }, { cells: true });
    sayNoPass(made);
  } catch {
    if (P !== project) return;
    toast("The map couldn't be made again. Start a new map instead.");
    renderPanels();
  }
}
const generatorOptions = (kind, count, continents) => ({ kind: $(kind).value, territories: Number($(count).value), continents: Number($(continents).value) });

function setupPanels() {
  $("steps").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) setStep(b.dataset.step);
  });
  $("tools").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    setTool(b.dataset.tool);
    drawAll();
    renderPanels();
  });
  $("undo").onclick = () => travel(undos, redos, true);
  $("redo").onclick = () => travel(redos, undos, false);
  $("allLines").onchange = () => change(() => {
    P.curved = $("allLines").value === "round";
    P.bends = {};
    P.ends = {};
  });
  $("zoomIn").onclick = () => zoom(1.5);
  $("zoomOut").onclick = () => zoom(1 / 1.5);
  $("zoomReset").onclick = fit;

  $("generateForm").onsubmit = (e) => {
    e.preventDefault();
    change(() => generateInto(generatorOptions("kind", "count", "continents")), { cells: true });
  };
  $("kind").onchange = showGenerator;
  $("fitCount").oninput = () => ($("fitCountOut").textContent = $("fitCount").value);
  $("fitCount").onchange = $("fitEven").onchange = refit;

  $("allLand").onclick = () => change(() => replaceAll(P.grid, SEA, LAND), { cells: true });
  $("seaColor").onchange = (e) => change(() => (P.sea = e.target.value));
  $("landColor").onchange = (e) => change(() => (P.land = e.target.value));
  $("wasteColor").onchange = (e) => change(() => (P.waste = e.target.value));
  $("see").oninput = showPicture;
  $("addPicture").onchange = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      picture = (await readPicture(file)).url;
      showPicture();
      save();
    } catch (err) {
      hint(err.message, true);
    }
  };
  $("dropPicture").onclick = () => {
    picture = null;
    showPicture();
    save();
  };

  $("divideForm").onsubmit = (e) => {
    e.preventDefault();
    const area = unusedCells();
    if (!area.length) return hint("There's no unused land to divide. Draw land in step 1, or select a territory to split it.", true);
    const n = Math.min(300, Math.max(1, Math.round(Number($("divideInto").value) || 1)));
    change(() => divide(P.grid, area, n, newId), { cells: true });
  };
  $("splitForm").onsubmit = (e) => {
    e.preventDefault();
    const id = selected, area = [...P.grid.cells.keys()].filter((i) => P.grid.cells[i] === id);
    const n = Math.min(30, Math.max(2, Math.round(Number($("splitInto").value) || 2)));
    change(() => {
      const made = divide(P.grid, area, n, newId);
      replaceAll(P.grid, made[0], id);
      const home = P.bonuses.find((b) => b.ids.includes(id));
      home?.ids.push(...made.slice(1));
    }, { cells: true });
  };
  $("makeUnused").onclick = () => change(() => replaceAll(P.grid, selected, LAND), { cells: true });
  $("makeWaste").onclick = () => change(() => replaceAll(P.grid, selected, WASTE), { cells: true });

  $("names").addEventListener("change", (e) => {
    const id = Number(e.target.closest("li").dataset.id);
    change(() => (P.names[id] = e.target.value.trim()));
  });
  $("names").addEventListener("focusin", (e) => {
    const id = Number(e.target.closest("li").dataset.id);
    if (selected === id) return;
    selected = id;
    drawAll();
    renderPanels();
  });
  $("names").addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || !e.target.matches("input")) return;
    e.preventDefault();
    const next = e.target.closest("li").nextElementSibling?.querySelector("input");
    if (next) next.focus();
    else e.target.blur();
  });

  $("names").addEventListener("click", (e) => {
    if (!e.target.closest(".dice")) return;
    selected = Number(e.target.closest("li").dataset.id);
    change(() => (P.names[selected] = nameLike(namesInUse(), Math.random)));
  });
  $("nameRest").onclick = () => change(() => {
    const ids = unnamed(), made = namesLike(namesInUse(), ids.length, Math.random);
    ids.forEach((id, k) => (P.names[id] = made[k]));
  });

  $("newBonus").onclick = () => change(() => (activeBonus = addBonus()));
  $("suggest").onclick = () => change(() => {
    const held = new Set(P.bonuses.flatMap((b) => b.ids));
    const free = shape.ids.filter((id) => !held.has(id));
    for (const ids of suggestGroups(free, nextTo(P, shape), shape.spots)) addBonus(ids);
    activeBonus = null;
  });
  const list = $("bonusList");
  const bonusOf = (e) => P.bonuses.find((b) => b.id === Number(e.target.closest("li")?.dataset.id));
  list.addEventListener("change", (e) => {
    const b = bonusOf(e), { prop } = e.target.dataset;
    change(() => {
      if (prop === "value") (b.value = Math.max(-1000, Math.min(1000, Math.round(Number(e.target.value) || 0)))), (b.auto = false);
      else b[prop] = e.target.value.trim();
    });
  });
  list.addEventListener("focusin", (e) => {
    const b = bonusOf(e);
    if (b && b.id !== activeBonus && e.target.matches("input")) chooseBonus(b.id);
  });
  list.addEventListener("click", (e) => {
    const b = bonusOf(e);
    if (!b) return;
    if (e.target.closest(".icon-btn")) return change(() => (P.bonuses = P.bonuses.filter((x) => x !== b)));
    if (e.target.dataset.random) {
      const li = e.target.closest("li");
      change(() => (b.name = nameLike(namesInUse(), Math.random)));
      return li.querySelector("[data-random]").focus({ preventScroll: true });
    }
    if (e.target.dataset.own) return change(() => (b.name = e.target.dataset.own));
    if (e.target.dataset.use) return change(() => (b.auto = true));
    if (!e.target.matches("input")) chooseBonus(b.id);
  });
  $("showTitle").onchange = (e) => change(() => (P.showTitle = e.target.checked));
  $("showNames").onchange = (e) => change(() => (P.showNames = e.target.checked));
  $("resetPlaces").onclick = () => change(() => {
    P.titleAt = null;
    for (const b of P.bonuses) b.box = b.nameAt = null;
  });

  $("getSvg").onclick = () => exportAs(toSvg(P, shape, boxes, words.words), "svg", "image/svg+xml");
  $("getDetails").onclick = () => exportAs(JSON.stringify(toDetails(P, shape), null, 1), "details.json", "application/json");
  $("saveFile").onclick = () => download(JSON.stringify(serialize(P)), "project.json", "application/json");
  $("mapName").onchange = (e) => change(() => (P.name = e.target.value.trim()));
}

function setupKeys() {
  const mac = /Mac|iP/.test(navigator.platform);
  if (mac) $("undoKey").textContent = "⌘Z", $("redoKey").textContent = "⇧⌘Z";
  document.addEventListener("keydown", (e) => {
    if (!P || $("editor").hidden || action) return;
    const typing = e.target.closest?.("input:not([type=range]):not([type=checkbox]):not([type=color]), textarea, select");
    if (typing) return;
    const key = e.key.toLowerCase();
    if ((e.metaKey || e.ctrlKey) && !e.altKey && (key === "z" || (key === "y" && !e.shiftKey))) {
      e.preventDefault();
      if (key === "z" && !e.shiftKey) travel(undos, redos, true);
      else travel(redos, undos, false);
      return;
    }
    if (e.key === " " && !e.target.closest?.("button, a, input, summary")) e.preventDefault(), (space = true);
    if (e.key === "[" || e.key === "]") $("brush").value = Number($("brush").value) + (e.key === "[" ? -6 : 6);
    if (e.key === "Escape") {
      selected = first = activeBonus = null;
      lit = new Set();
      drawAll();
      renderPanels();
    }
  });
  document.addEventListener("keyup", (e) => e.key === " " && (space = false));
  window.addEventListener("blur", () => (space = false));
}

function exportAs(...file) {
  P.exported = true;
  save();
  download(...file);
}

function download(text, ending, type) {
  const slug = P.name.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "map";
  const url = URL.createObjectURL(new Blob([text], { type }));
  html("a", { href: url, download: `${slug}.${ending}` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function readPicture(file) {
  return new Promise((resolve, reject) => {
    const wrong = () => reject(new Error("This picture can't be opened. Try a PNG or JPG."));
    const reader = new FileReader();
    reader.onerror = wrong;
    reader.onload = () => {
      const img = new Image();
      img.onerror = wrong;
      img.onload = () => resolve({ img, url: reader.result, w: img.naturalWidth, h: img.naturalHeight });
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function save() {
  $("saved").textContent = "Saving…";
  clearTimeout(save.timer);
  save.timer = setTimeout(saveNow, 400);
}

async function saveNow() {
  if (!save.timer || !P) return;
  clearTimeout(save.timer);
  save.timer = null;
  try {
    await saveProject(P, picture);
    $("saved").textContent = "Saved in this browser.";
    renderProjects();
  } catch {
    $("saved").textContent = "This browser couldn't save the map. Save a project file so you don't lose it.";
  }
}

async function open(project, image) {
  await saveNow();
  P = project;
  picture = image ?? null;
  shape = null;
  undos = [];
  redos = [];
  activeBonus = null;
  $("start").hidden = $("lede").hidden = true;
  $("showStart").hidden = false;
  $("editor").hidden = false;
  $("saved").textContent = "Saved in this browser.";
  showGenerator();
  $("count").value = Math.min($("count").value, $("count").max);
  fit();
  shapeNow();
  setStep("land");
  refresh();
  renderProjects();
}

async function renderProjects() {
  let list = [];
  try {
    list = await listProjects();
  } catch {}
  $("projects").replaceChildren(...list.map((r) => {
    const name = r.name || "Unnamed map";
    const go = html("button", { type: "button", className: "link-btn text", textContent: name });
    go.onclick = () => openSaved(r.id);
    const remove = html("button", { type: "button", className: "icon-btn", textContent: "×", title: "Delete" });
    remove.setAttribute("aria-label", `Delete ${name}`);
    remove.onclick = () => deleteMap(r.id, name);
    return html("li", {}, go, html("span", { className: "small", textContent: P?.id === r.id ? "open now" : new Date(r.updated).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) }), remove);
  }));
  if (!list.length) $("projects").replaceChildren(html("li", { className: "muted", textContent: "None yet." }));
}

async function deleteMap(id, name) {
  const current = P?.id === id ? { project: P, image: picture } : null;
  if (current) {
    await saveNow();
    P = null;
    showStart();
  }
  const record = await loadProject(id).catch(() => null);
  await deleteProject(id);
  renderProjects();
  toast(`Deleted ${name}.`, async () => {
    if (record) await restoreProject(record);
    if (current) {
      await open(current.project, current.image);
      if (!record) save();
    }
    renderProjects();
  });
}

async function openSaved(id) {
  try {
    await saveNow();
    const r = await loadProject(id);
    await open(parse(r.project), r.picture);
    window.scrollTo({ top: 0 });
  } catch (err) {
    toast(err.message);
  }
}

function toast(text, undo) {
  clearTimeout(toast.timer);
  const [span, button] = $("toast").children;
  span.textContent = text;
  button.hidden = !undo;
  button.onclick = () => {
    $("toast").hidden = true;
    undo();
  };
  $("toast").hidden = false;
  toast.timer = setTimeout(() => ($("toast").hidden = true), 7000);
}

function showStart() {
  $("start").hidden = $("lede").hidden = false;
  $("showStart").hidden = true;
  $("editor").hidden = !P;
  $("newName").focus();
  window.scrollTo({ top: 0 });
}

function showGenerator() {
  $("continentsRow").hidden = $("kind").value !== "continents";
  limitCount($("count"), P.size, $("kind").value);
}

function limitCount(input, [width, height], kind) {
  input.max = mostTerritories(width, height, kind);
}

function showStartFields() {
  const how = $("newStart").value;
  for (const e of document.querySelectorAll("[data-start]")) e.hidden = e.dataset.start !== how;
  $("newContinentsRow").hidden = how !== "generated" || $("newKind").value !== "continents";
  $("newCountRow").hidden = how === "empty" || (how === "borders" && $("newMode").value !== "fitted");
  $("startButton").hidden = how === "azgaar" || how === "picture";
  if (how === "azgaar" || how === "picture") $("newCount").max = 300;
  else if (how === "borders") {
    $("newCount").max = 300;
    loadPicker();
    showMode();
  } else limitCount($("newCount"), $("newSize").value.split("x").map(Number), $("newKind").value);
}

const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];

async function startFromBorders(size) {
  let made, fit = null;
  try {
    const [borders, { mode, ...options }] = chosenBorders();
    const recipe = { ...options, evenness: 50, size, seed: newSeed() };
    if (mode === "fitted") fit = recipe;
    made = fromRecipe(borders, { ...recipe, mode });
  } catch (err) {
    return toast(err.message);
  }
  await openMade(made, fit);
}

async function startFromAzgaar(size) {
  let made, world;
  const fit = { mountains: $("newMountains").value, territories: Number($("newCount").value), evenness: 50, seed: newSeed() };
  try {
    world = chosenWorld(size);
    made = fromAzgaar(world, fit);
  } catch (err) {
    return toast(err.message);
  }
  await openMade(made, fit, world);
  forgetWorld();
}

async function startFromPicture() {
  let made, plan;
  const fit = { mountains: "land", territories: Number($("newCount").value), evenness: 50, seed: newSeed() };
  try {
    plan = chosenPlan();
    made = fromAzgaar(plan.world, fit);
  } catch (err) {
    return toast(err.message);
  }
  await openMade(made, fit, plan.world, plan.picture);
  forgetPlan();
  if (made.count > fit.territories * 1.1) toast(`The map has ${made.count} territories, since each piece of land needs at least one. Paint sea over small islands you don't need.`);
}

async function openMade(made, fit, world = null, image = null) {
  await open(newProject({ name: $("newName").value.trim(), width: made.width, height: made.height }), image);
  fillWith(made);
  P.fit = fit;
  P.world = world;
  shape = null;
  updateValues();
  refresh();
  save();
  $("newName").value = "";
  window.scrollTo({ top: 0 });
  if (made.count < fit?.territories * 0.9) return toast(`There's only room for ${made.count} territories that fit their army numbers. A larger size or more land gives more.`);
  sayNoPass(made);
}

function sayNoPass(made) {
  if (made.noPass.length) toast(`No pass over ${listed(made.noPass)}: no two territories face each other there without already touching. More territories can help.`);
}

function setupProjects() {
  $("showStart").onclick = showStart;
  $("deleteMap").onclick = () => deleteMap(P.id, P.name.trim() || "Unnamed map");
  setupPicker();
  setupFantasy(toast);
  setupConvert(toast, readPicture);
  $("newStart").onchange = $("newKind").onchange = $("newMode").onchange = showStartFields;
  $("newSize").onchange = () => {
    $("newCount").value = { "1000x750": 40, "1400x1000": 100, "2000x1500": 200 }[$("newSize").value];
    showStartFields();
  };
  showStartFields();
  $("newForm").onsubmit = async (e) => {
    e.preventDefault();
    let [width, height] = $("newSize").value.split("x").map(Number), image = null;
    if ($("newStart").value === "borders") return startFromBorders(width * height);
    if ($("newStart").value === "azgaar") return startFromAzgaar(width * height);
    if ($("newStart").value === "picture") return startFromPicture();
    const generated = $("newStart").value === "generated";
    const file = !generated && $("newPicture").files[0];
    if (file) {
      try {
        const { url, w, h } = await readPicture(file);
        [width, height] = fitSize(w, h, width * height);
        image = url;
      } catch (err) {
        return toast(err.message);
      }
    }
    const project = newProject({ name: $("newName").value.trim(), width, height });
    await open(project, image);
    if (generated) {
      for (const [to, from] of [["kind", "newKind"], ["count", "newCount"], ["continents", "newContinents"]]) $(to).value = $(from).value;
      showGenerator();
      generateInto(generatorOptions("kind", "count", "continents"));
      shape = null;
      updateValues();
      refresh();
    }
    save();
    $("newForm").reset();
    showStartFields();
  };
  $("openFile").onchange = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const project = parse(JSON.parse(await file.text()));
      const known = await loadProject(project.id).catch(() => null);
      if (known) project.id = crypto.randomUUID();
      await open(project);
      save();
      window.scrollTo({ top: 0 });
    } catch (err) {
      toast(err instanceof SyntaxError ? "This isn't a Map maker project file." : err.message);
    }
  };
  document.addEventListener("visibilitychange", () => document.hidden && saveNow());
  window.addEventListener("pagehide", saveNow);
}

setupPointer();
setupPanels();
setupKeys();
setupProjects();
setupGuide();
const recent = await listProjects().catch(() => []);
if (recent.length) await openSaved(recent[0].id);
if (!P) showStart();
renderProjects();
