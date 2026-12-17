import { GAMES } from "../picks/picks.js";
import { TEMPLATES } from "../picks/templates.js";
import { MAPS } from "./maps/index.js";
import { renderStrategy, strategyFor } from "../strategy-card.js";
import { farLinks } from "./links.js";
import { KEEP_DAYS, KEY, dropPlan, getPlan, mergeWithSaved, newPlanKey, planId, putPlan, readPlans } from "./plans.js";
import { MAX_TURNS, SIM_DEFAULTS, baseIncome, bonusesNear, compare, deducedStarts, foldBonuses, payouts, playerRole, readArmies, readPlayers, readTurns, simulate, attackCost, templateArmies, templateRules, writeTurns } from "./sim.js";

const $ = (id) => document.getElementById(id);
const SVG = "http://www.w3.org/2000/svg";
const SAMPLE = "m=7224&g=1v1&s=3&na=2&wa=10&w=9-31-32-79-110-123-153&pk=3-21-27-28-29-34-35-42-50-59-76-78-81-82-83-93-100-103-119-152-155-156";
const TOOLS = ["pick", "waste", "note", "arrow", "erase", "take", "assume"];
const HINTS = {
  pick: "Click territories in the order you want them. Click a pick again to remove it.",
  waste: "Click a territory to mark it as a wasteland, or to unmark it.",
  note: "Click a territory to write a note on it.",
  arrow: "Click where the arrow starts, then where it goes.",
  erase: "Click a territory to clear its pick, wasteland, note, arrows, take and guess.",
  take: "Click territories to take on the turn chosen under Expansion. Click a take again to drop it.",
  assume: "Click where you think another player starts. Click it again to drop the guess.",
};
const OTHERS = "#64748b";
const GAME_LINK = ["st", "sn", "sc", "sm", "sa", "ax"];
const BUSY_LINKS = 150;
const SIM_FIELDS = [
  ["simIncome", "income", "in", -1000, 1000],
  ["simOffense", "offense", "ko", 1, 100],
  ["simDefense", "defense", "kd", 0, 100],
  ["simPer", "per", "pt", 0, 100],
];
const PALETTE = ["#4f46e5", "#dc2626", "#16a34a", "#d97706", "#0891b2", "#c026d3", "#65a30d", "#e11d48"];

const store = (() => {
  try {
    const s = window.localStorage;
    s.getItem("x");
    return s;
  } catch {
    return null;
  }
})();

const state = {
  mapId: 7224,
  gid: null,
  pl: null,
  name: "",
  game: "1v1",
  starts: 3,
  picks: [],
  waste: new Set(),
  pickable: null,
  notes: new Map(),
  arrows: [],
  colors: false,
  neutral: null,
  wasteArmies: null,
  tool: "pick",
  from: null,
  editing: null,
  link: {},
  players: null,
  playerColors: [],
  startArmies: null,
  unpicked: null,
  armies: new Map(),
  takes: [],
  orders: [],
  oppOrders: [],
  oppTakes: [],
  opp: null,
  side: "you",
  assumed: new Set(),
  turn: 1,
  sim: { income: null, offense: null, defense: null, per: null },
};

let MAP = null;
let chosen = null;
let byId = new Map();
let bonusById = new Map();
let shapes = new Map();
let view = null;
const undoStack = [];
const redoStack = [];

function snap() {
  return JSON.stringify([state.picks, [...state.waste], [...state.notes], state.arrows, state.takes, [...state.assumed], state.oppTakes, state.opp, state.orders, state.oppOrders, state.playerColors]);
}

function record(before) {
  if (snap() === before) return;
  undoStack.push(before);
  if (undoStack.length > 200) undoStack.shift();
  redoStack.length = 0;
}

function undo() {
  const before = undoStack.pop();
  if (!before) return;
  redoStack.push(snap());
  restore(before);
}

function redo() {
  const after = redoStack.pop();
  if (!after) return;
  undoStack.push(snap());
  restore(after);
}

function restore(saved) {
  const [picks, waste, notes, arrows, takes, assumed, oppTakes, opp, orders, oppOrders, playerColors] = JSON.parse(saved);
  state.playerColors = playerColors;
  state.picks = picks;
  state.takes = takes;
  state.oppTakes = oppTakes;
  state.orders = orders;
  state.oppOrders = oppOrders;
  state.opp = opp;
  state.assumed = new Set(assumed);
  state.waste = new Set(waste);
  state.notes = new Map(notes);
  state.arrows = arrows;
  state.from = null;
  if (state.editing !== null) closeNote();
  render();
}

function el(name, attrs = {}, parent) {
  const e = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.appendChild(e);
  return e;
}

function ids(v) {
  return (v || "").split("-").map(Number).filter((n) => Number.isInteger(n) && n > 0);
}

function readHash() {
  const raw = location.hash.slice(1) || SAMPLE;
  let h = new URLSearchParams(raw);
  const id = planId(h);
  const saved = id && store ? getPlan(store, id, Date.now()) : null;
  if (saved && h.has("gid")) h = mergeWithSaved(h, new URLSearchParams(saved.hash));
  state.gid = /^\d{1,12}$/.test(h.get("gid") || "") ? h.get("gid") : null;
  state.pl = !state.gid && /^[a-z0-9]{1,16}$/.test(h.get("pl") || "") ? h.get("pl") : null;
  state.name = saved?.name ?? "";
  state.mapId = /^\d+$/.test(h.get("m") || "") ? Number(h.get("m")) : 7224;
  state.game = GAMES.some((g) => g.id === h.get("g")) ? h.get("g") : "1v1";
  const s = Number(h.get("s"));
  state.starts = Number.isInteger(s) && s >= 1 && s <= 16 ? s : 3;
  state.picks = [...new Set(ids(h.get("p")))];
  state.waste = new Set(ids(h.get("w")));
  state.pickable = h.has("pk") ? new Set(ids(h.get("pk"))) : null;
  state.notes = new Map();
  for (const n of h.getAll("t")) {
    const at = n.indexOf(":");
    const id = Number(n.slice(0, at));
    if (at > 0 && id > 0) state.notes.set(id, n.slice(at + 1).slice(0, 120));
  }
  state.arrows = (h.get("a") || "").split(",").map((pair) => pair.split("_").map(Number)).filter((p) => p.length === 2 && p.every((n) => n > 0) && p[0] !== p[1]);
  state.colors = h.get("c") === "1";
  const na = Number(h.get("na")), wa = Number(h.get("wa"));
  state.neutral = h.has("na") && Number.isInteger(na) && na >= 0 ? na : null;
  state.wasteArmies = h.has("wa") && Number.isInteger(wa) && wa >= 0 ? wa : null;
  state.link = Object.fromEntries(GAME_LINK.filter((k) => h.has(k)).map((k) => [k, h.get(k)]));
  state.players = readPlayers(h);
  state.playerColors = (h.get("pc") || "").split("-").slice(0, 40).map((c) => (/^[0-9a-f]{6}$/i.test(c) ? `#${c.toLowerCase()}` : null));
  const sa = Number(h.get("sa"));
  state.startArmies = h.has("sa") && Number.isInteger(sa) && sa >= 1 ? sa : null;
  const up = Number(h.get("up"));
  state.unpicked = h.has("up") && Number.isInteger(up) && up >= 0 && up <= 1000 ? up : null;
  state.armies = readArmies(h.get("ax"));
  ({ takes: state.takes, orders: state.orders } = readTurns(h.get("x")));
  ({ takes: state.oppTakes, orders: state.oppOrders } = readTurns(h.get("ox")));
  const op = Number(h.get("op"));
  state.opp = h.has("op") && Number.isInteger(op) && op >= 1 && op < 40 ? op : null;
  state.assumed = new Set(ids(h.get("as")));
  state.turn = Math.min(Math.max(state.turn, 1), Math.min(sideTurns().length + 1, MAX_TURNS));
  const num = (k, lo, hi) => {
    const n = Number(h.get(k));
    return h.has(k) && Number.isInteger(n) && n >= lo && n <= hi ? n : null;
  };
  state.sim = Object.fromEntries(SIM_FIELDS.map(([, k, field, lo, hi]) => [k, num(field, lo, hi)]));
}

function writeHash() {
  const h = new URLSearchParams({ m: state.mapId });
  if (state.gid) h.set("gid", state.gid);
  else if (state.pl) h.set("pl", state.pl);
  h.set("g", state.game);
  h.set("s", state.starts);
  if (state.neutral !== null) h.set("na", state.neutral);
  if (state.wasteArmies !== null) h.set("wa", state.wasteArmies);
  if (state.unpicked !== null) h.set("up", state.unpicked);
  if (state.picks.length) h.set("p", state.picks.join("-"));
  if (state.waste.size) h.set("w", [...state.waste].sort((a, b) => a - b).join("-"));
  if (state.pickable) h.set("pk", [...state.pickable].sort((a, b) => a - b).join("-"));
  if (state.arrows.length) h.set("a", state.arrows.map((p) => p.join("_")).join(","));
  for (const k of GAME_LINK) if (k in state.link) h.set(k, state.link[k]);
  for (const [id, text] of state.notes) h.append("t", `${id}:${text}`);
  if (state.colors) h.set("c", "1");
  const takes = writeTurns(state.takes, state.orders);
  if (takes) h.set("x", takes);
  const oppTakes = writeTurns(state.oppTakes, state.oppOrders);
  if (oppTakes) h.set("ox", oppTakes);
  if (state.opp !== null) h.set("op", state.opp);
  if (state.assumed.size) h.set("as", [...state.assumed].sort((a, b) => a - b).join("-"));
  if (state.playerColors.some(Boolean)) h.set("pc", state.playerColors.map((c) => c?.slice(1) ?? "").join("-").replace(/-+$/, ""));
  for (const [, k, field] of SIM_FIELDS) if (state.sim[k] !== null) h.set(field, state.sim[k]);
  history.replaceState(null, "", "#" + h.toString());
}

function cleanToMap() {
  const known = (id) => byId.has(id);
  state.picks = state.picks.filter(known).slice(0, maxPicks());
  state.waste = new Set([...state.waste].filter(known));
  if (state.pickable) state.pickable = new Set([...state.pickable].filter(known));
  state.notes = new Map([...state.notes].filter(([id]) => known(id)));
  state.arrows = state.arrows.filter(([a, b]) => known(a) && known(b));
  if (state.players) for (const p of state.players) p.starts = p.starts.filter(known);
  state.takes = state.takes.map((t) => t.filter(known));
  state.oppTakes = state.oppTakes.map((t) => t.filter(known));
  const knownOrder = (o) => (o.kind === "deploy" ? known(o.id) : known(o.from) && known(o.to));
  state.orders = state.orders.map((list) => list && list.filter(knownOrder));
  state.oppOrders = state.oppOrders.map((list) => list && list.filter(knownOrder));
  state.assumed = new Set([...state.assumed].filter(known));
}

function ownerOf() {
  const owners = new Map();
  state.players?.forEach((p, i) => p.starts.forEach((id) => owners.set(id, i)));
  return owners;
}

function playerColor(i) {
  return state.playerColors[i] || state.players[i].color || PALETTE[i % PALETTE.length];
}

function myColor() {
  return state.players ? playerColor(0) : PALETTE[0];
}

// Before picking, your first picks stand in for your starts, skipping the ones you assume another player gets.
function myStarts() {
  if (state.players) return state.players[0].starts;
  return state.picks.filter((id) => !state.assumed.has(id)).slice(0, state.starts);
}

function canPlan() {
  return plan().starts.length > 0;
}

function otherStarts() {
  const out = new Map();
  const known = ownerOf();
  const mine = new Set(myStarts());
  if (state.players?.[0]?.starts.length) for (const id of deducedStarts(state.picks, state.players[0].starts)) if (!known.has(id)) out.set(id, "deduced");
  for (const id of state.assumed) if (!known.has(id) && !mine.has(id) && !out.has(id)) out.set(id, "assumed");
  return out;
}

function othersSet() {
  const others = new Set(otherStarts().keys());
  state.players?.slice(1).forEach((p) => p.starts.forEach((id) => others.add(id)));
  return others;
}

function otherColor() {
  if (!state.players) return state.game === "1v1" ? PALETTE[1] : OTHERS;
  const rivals = state.players.map((_, i) => i).filter((i) => playerRole(state.players, i) === "opponent");
  return rivals.length === 1 ? playerColor(rivals[0]) : OTHERS;
}

let templateCache = { key: null, armies: null, settings: null };

function templateGlance() {
  const key = `${state.mapId}|${state.game}|${state.starts}|${chosen?.id ?? ""}`;
  if (templateCache.key !== key) {
    const glance = strategyFor(fittingTemplates().map((t) => t.id))?.glance;
    templateCache = { key, armies: templateArmies(glance), settings: { income: baseIncome(glance), ...templateRules(glance) } };
  }
  return templateCache;
}

function templateDefaults() {
  return templateGlance().armies;
}

function neutralArmies() {
  return state.neutral ?? templateDefaults().neutral;
}

function unpickedArmies() {
  return state.unpicked ?? templateDefaults().unpicked ?? neutralArmies();
}

function startArmies() {
  return state.startArmies ?? templateDefaults().starts;
}

function shownArmies(id) {
  if (state.armies.has(id)) return state.armies.get(id);
  if (state.waste.has(id)) return state.wasteArmies;
  if (state.pickable?.has(id)) return unpickedArmies();
  return neutralArmies();
}

function defendersOf(id) {
  return shownArmies(id) ?? neutralArmies() ?? 2;
}

function opponents() {
  if (!state.players) return [{ index: null, name: "Opponent", color: otherColor() }];
  return state.players.map((p, i) => ({ index: i, name: p.name, color: playerColor(i) })).filter((o) => playerRole(state.players, o.index) === "opponent");
}

function opponent() {
  const list = opponents();
  return list.find((o) => o.index === state.opp) ?? list[0] ?? null;
}

// Starts you work out or assume can't be told apart by player, so they go to the opponent when there's no one else
// they could be, or when the chosen opponent's own starts are hidden.
function theirStarts() {
  const o = opponent();
  if (!o) return [];
  const guesses = [...otherStarts().keys()];
  if (o.index === null) return guesses;
  const known = state.players[o.index].starts;
  return state.players.length === 2 || !known.length ? [...known, ...guesses] : known;
}

const isOpp = () => state.side === "opp";

function them(capital = false) {
  const o = opponent();
  if (o?.index !== null && o) return o.name;
  return capital ? "The opponent" : "the opponent";
}

function sideTakes() {
  return isOpp() ? state.oppTakes : state.takes;
}

function sideOrders() {
  return isOpp() ? state.oppOrders : state.orders;
}

function turnsOf(takes, orders) {
  return Array.from({ length: Math.max(takes.length, orders.length) }, (_, i) => (orders[i] ? { orders: orders[i] } : takes[i] ?? []));
}

function sideTurns() {
  return turnsOf(sideTakes(), sideOrders());
}

function trimTurns(takes = sideTakes(), orders = sideOrders()) {
  while (orders.length > takes.length) takes.push([]);
  while (takes.length && !takes[takes.length - 1].length && !orders[takes.length - 1]) takes.pop();
  orders.length = Math.min(orders.length, takes.length);
}

function plan(side = state.side) {
  if (side !== "opp") return { starts: myStarts(), takes: turnsOf(state.takes, state.orders), others: othersSet() };
  const starts = theirStarts();
  const others = new Set([...othersSet(), ...myStarts()]);
  for (const id of starts) others.delete(id);
  return { starts, takes: turnsOf(state.oppTakes, state.oppOrders), others };
}

function takenTurns(side = "you") {
  const turns = new Map();
  const sim = runSim(side);
  const takes = side === "opp" ? state.oppTakes : state.takes;
  takes.forEach((list, i) => list.forEach((id) => turns.set(id, i + 1)));
  for (const t of sim?.turns ?? []) if (t.orders) for (const r of t.takes) turns.set(r.id, t.turn);
  return turns;
}

function simSettings() {
  const fromTemplate = templateGlance().settings;
  return Object.fromEntries(SIM_FIELDS.map(([, k]) => [k, state.sim[k] ?? fromTemplate[k] ?? SIM_DEFAULTS[k]]));
}

let simCache = { key: null, sim: null };

function runSim(side = state.side) {
  const { starts, takes, others } = plan(side);
  if (!starts.length) return null;
  const input = { starts, takes, others, startArmies: startArmies() ?? 1, settings: simSettings() };
  const key = JSON.stringify([side, starts, takes, [...others], input.startArmies, input.settings, MAP.territories.map((t) => defendersOf(t.id)).join()]);
  if (simCache.key !== key) simCache = { key, sim: simulate({ map: MAP, defendersOf, ...input }) };
  return simCache.sim;
}

function maxPicks() {
  const players = GAMES.find((g) => g.id === state.game).players;
  return Math.min(players * state.starts, 16);
}

function isLight(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4;
}

function colorOf(t) {
  for (const b of t.bonuses) {
    const c = bonusById.get(b)?.color;
    if (c) return c;
  }
  return null;
}

function bonusLabel(t) {
  return t.bonuses.map((b) => bonusById.get(b)).filter(Boolean).map((b) => `${b.name} ${signed(b.value)}`).join(", ");
}

function hotLinks(id, on) {
  for (const line of $("links").querySelectorAll(`.far[data-a="${id}"], .far[data-b="${id}"]`)) line.classList.toggle("hot", on);
}

function buildMap() {
  const [w, h] = MAP.size;
  view = { x: -4, y: -4, w: w + 8, h: h + 8 };
  const lands = $("lands");
  lands.textContent = "";
  shapes = new Map();
  for (const t of MAP.territories) {
    const p = el("path", { d: t.d, class: "terr", "data-id": t.id }, lands);
    const c = colorOf(t);
    if (c) p.classList.add("b"), p.style.setProperty("--b", c);
    shapes.set(t.id, p);
  }
  const links = $("links");
  links.textContent = "";
  for (const [x1, y1, x2, y2] of MAP.lines) el("line", { x1, y1, x2, y2, class: "link" }, links);
  const far = farLinks(MAP);
  links.classList.toggle("busy", far.length > BUSY_LINKS);
  for (const { a, b, ends: [x1, y1, x2, y2] } of far) el("line", { x1, y1, x2, y2, class: "link far", "data-a": a, "data-b": b }, links);
  const boxes = $("boxes");
  boxes.textContent = "";
  for (const b of MAP.bonuses) {
    if (!b.box) continue;
    const [x, y, bw, bh] = b.box;
    const g = el("g", { class: "bonus-box", "data-bonus": b.id }, boxes);
    if (b.color) {
      g.style.setProperty("--b", b.color);
      if (isLight(b.color)) g.classList.add("light");
    }
    el("rect", { x, y, width: bw, height: bh, rx: 1.2 }, g);
    const text = el("text", { x: x + bw / 2, y: y + bh / 2 + 0.4 }, g);
    text.style.fontSize = `${Math.max(5, bh * 0.82)}px`;
    text.textContent = b.value;
  }
  pinnedBonus = null;
  const legend = $("legend");
  legend.textContent = "";
  for (const b of [...MAP.bonuses].sort((a, c) => c.value - a.value || a.name.localeCompare(c.name))) {
    const li = document.createElement("li");
    li.dataset.bonus = b.id;
    if (b.color) li.style.setProperty("--b", b.color);
    li.innerHTML = `<span class="sw"></span><span></span><span class="val">+${b.value}</span>`;
    const open = state.pickable ? b.territories.filter((t) => state.pickable.has(t)).length : 0;
    li.children[1].textContent = `${b.name} (${b.territories.length})${open ? ` · ${open} to pick` : ""}`;
    legend.appendChild(li);
  }
  $("mapName").textContent = MAP.name;
  document.title = `${MAP.name} – Map planner`;
  applyView();
}

function applyView() {
  $("map").setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
}

function zoom(factor, cx, cy) {
  const [w, h] = MAP.size;
  const fullW = w + 8, fullH = h + 8;
  const nw = Math.min(fullW, Math.max(fullW / 10, view.w / factor));
  const k = nw / view.w;
  const px = cx ?? view.x + view.w / 2, py = cy ?? view.y + view.h / 2;
  view = { x: px - (px - view.x) * k, y: py - (py - view.y) * k, w: nw, h: view.h * k };
  clampView();
  applyView();
}

function clampView() {
  const [w, h] = MAP.size;
  view.x = Math.min(Math.max(view.x, -4), w + 4 - view.w);
  view.y = Math.min(Math.max(view.y, -4), h + 4 - view.h);
}

function toMap(evt) {
  const r = $("map").getBoundingClientRect();
  return [view.x + ((evt.clientX - r.left) / r.width) * view.w, view.y + ((evt.clientY - r.top) / r.height) * view.h];
}

function centre(id) {
  return byId.get(id).c;
}

function render() {
  const picked = new Map(state.picks.map((id, i) => [id, i + 1]));
  const after = !!state.players;
  const owners = ownerOf();
  const others = otherStarts();
  const taken = takesShown();
  const pickable = after ? null : state.pickable;
  for (const [id, p] of shapes) {
    p.classList.toggle("waste", state.waste.has(id));
    p.classList.toggle("picked", !after && picked.has(id));
    p.classList.toggle("from", state.from === id);
    p.classList.toggle("open", !!pickable?.has(id));
    p.classList.toggle("closed", !!pickable && !pickable.has(id));
    const owner = owners.get(id);
    const other = others.get(id);
    p.classList.toggle("owned", owner !== undefined || other === "deduced");
    p.classList.toggle("assumed", other === "assumed");
    p.classList.toggle("taken", owner === undefined && !other && taken.has(id));
    if (owner !== undefined) p.style.setProperty("--p", playerColor(owner));
    else if (other) p.style.setProperty("--p", otherColor());
    else if (taken.has(id)) p.style.setProperty("--p", taken.get(id).color);
    else p.style.removeProperty("--p");
  }
  $("frame").classList.toggle("colors", state.colors);

  const armies = $("armies");
  armies.textContent = "";
  for (const t of MAP.territories) {
    if ((!after && picked.has(t.id)) || taken.has(t.id)) continue;
    const [x, y] = t.c;
    if (owners.has(t.id) || others.has(t.id)) {
      if (startArmies() !== null) el("text", { x, y, class: "army own" }, armies).textContent = startArmies();
      continue;
    }
    if (pickable?.has(t.id)) {
      el("circle", { cx: x, cy: y, r: 3.6, class: "open-dot" }, armies);
      continue;
    }
    const n = shownArmies(t.id);
    if (n === null) continue;
    el("text", { x, y, class: state.waste.has(t.id) ? "army waste" : "army" }, armies).textContent = n;
  }

  const arrows = $("arrows");
  arrows.textContent = "";
  for (const [a, b] of state.arrows) {
    const [x1, y1] = centre(a), [x2, y2] = centre(b);
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    const sx = x1 + ux * 6, sy = y1 + uy * 6, ex = x2 - ux * 7, ey = y2 - uy * 7;
    const bend = Math.min(30, len * 0.15);
    const mx = (sx + ex) / 2 - uy * bend, my = (sy + ey) / 2 + ux * bend;
    el("path", { d: `M${sx} ${sy}Q${mx} ${my} ${ex} ${ey}`, class: "arrow" }, arrows);
  }

  const badges = $("badges");
  badges.textContent = "";
  for (const [id] of state.notes) {
    const [x, y] = centre(id);
    const g = el("g", { class: "note-pin", transform: `translate(${x + 5} ${y - 12})` }, badges);
    el("path", { d: "M0 0h7v6h-4l-3 3z" }, g);
  }
  for (const [id, n] of picked) {
    const [x, y] = centre(id);
    const g = el("g", { class: after ? "pick-badge small" : "pick-badge" }, badges);
    if (after) {
      el("circle", { cx: x - 7, cy: y - 7, r: 4 }, g);
      el("text", { x: x - 7, y: y - 6.8 }, g).textContent = n;
    } else {
      el("circle", { cx: x, cy: y, r: 6.5 }, g);
      el("text", { x, y: y + 0.3 }, g).textContent = n;
    }
  }
  for (const [id, { turn, color, active }] of taken) {
    const [x, y] = centre(id);
    const g = el("g", { class: active ? "take-badge" : "take-badge other-side" }, badges);
    g.style.setProperty("--p", color);
    el("rect", { x: x - 7, y: y - 5, width: 14, height: 10, rx: 2.5 }, g);
    el("text", { x, y: y + 0.3 }, g).textContent = `T${turn}`;
  }
  const mine = runSim("you");
  if (!mine) state.side = "you";
  const theirs = mine ? runSim("opp") : null;
  const sim = isOpp() ? theirs : mine;
  const deployed = new Map();
  for (const d of sim?.turns[state.turn - 1]?.deploys ?? []) deployed.set(d.id, (deployed.get(d.id) ?? 0) + d.armies);
  for (const [id, n] of deployed) {
    const [x, y] = centre(id);
    const g = el("g", { class: "deploy-badge" }, badges);
    el("rect", { x: x - 7, y: y + 5, width: 14, height: 9, rx: 2.5 }, g);
    el("text", { x, y: y + 9.8 }, g).textContent = `+${n}`;
  }

  renderPickList();
  renderPlayers();
  renderExpansion(sim);
  renderCompare(mine, theirs);
  renderNotes();
  renderTools();
  $("undo").disabled = !undoStack.length;
  $("redo").disabled = !redoStack.length;
  writeHash();
  savePlan();
  renderPlans();
  renderStrategy($("strategyCard"), strategyFor(fittingTemplates().map((t) => t.id)));
}

function takesShown() {
  const out = new Map();
  const sides = [["you", myColor()], ["opp", opponent()?.color ?? OTHERS]];
  if (!isOpp()) sides.reverse();
  for (const [side, color] of sides) for (const [id, turn] of takenTurns(side)) out.set(id, { turn, color, active: side === state.side });
  return out;
}

function renderTools() {
  if (state.tool === "take" && !canPlan()) state.tool = "pick";
  for (const b of $("tools").children) b.classList.toggle("on", b.dataset.tool === state.tool);
  $("tools").querySelector('[data-tool="take"]').hidden = !canPlan();
  $("frame").dataset.tool = state.tool;
  $("colors").checked = state.colors;
  $("hint").textContent = state.tool === "arrow" && state.from
    ? `Now click where the arrow from ${byId.get(state.from).name} goes. Esc cancels.`
    : state.tool === "take" && sideOrders()[state.turn - 1] ? orderHint()
    : state.tool === "take" && isOpp() ? `Click territories ${them()} takes on the turn chosen under Expansion. Click a take again to drop it.` : HINTS[state.tool];
}

function orderHint() {
  if (state.from !== null) {
    const name = byId.get(state.from).name;
    return `Click a territory next to ${name} to attack or move there (again to drop it), or ${name} again to deploy 1 more there. Esc lets go.`;
  }
  return `Turn ${state.turn} is written as orders. Click ${isOpp() ? "their" : "your"} territory to attack from it, or a neutral to attack it from the best one next to it; click that neutral again to drop the attack.`;
}

function renderPickList() {
  const list = $("pickList");
  list.textContent = "";
  state.picks.forEach((id, i) => {
    const t = byId.get(id);
    const li = document.createElement("li");
    li.draggable = true;
    li.dataset.index = i;
    li.dataset.id = id;
    li.innerHTML = `<span class="no">${i + 1}</span><span class="name"></span><button type="button" class="icon-btn" aria-label="Remove">×</button>`;
    li.querySelector(".name").textContent = t.name;
    const bonus = document.createElement("span");
    bonus.className = "bonus";
    bonus.textContent = bonusLabel(t);
    li.querySelector(".name").append(" ", bonus);
    list.appendChild(li);
  });
  $("pickEmpty").hidden = state.picks.length > 0;
  const mine = new Set(state.players?.[0]?.starts ?? []);
  for (const li of list.children) li.classList.toggle("got", mine.has(Number(li.dataset.id)));
  $("pickCount").textContent = `${state.picks.length} of ${maxPicks()} · ${GAMES.find((g) => g.id === state.game).label}, ${state.starts} starts`;
  $("toPicks").disabled = !state.picks.length;
}

function renderNotes() {
  const list = $("noteList");
  list.textContent = "";
  for (const [id, text] of state.notes) {
    const li = document.createElement("li");
    li.dataset.id = id;
    li.innerHTML = `<b></b><span class="text"></span><button type="button" class="icon-btn" aria-label="Delete note">×</button>`;
    li.querySelector("b").textContent = byId.get(id).name;
    li.querySelector(".text").textContent = text;
    list.appendChild(li);
  }
  $("noteEmpty").hidden = state.notes.size > 0 || state.editing !== null;
}

const ROLE = { you: "you", teammate: "teammate", opponent: "opponent" };

function renderPlayers() {
  $("playersCard").hidden = !state.players;
  if (!state.players) return;
  const kinds = [...otherStarts().values()];
  const deduced = kinds.filter((k) => k === "deduced").length;
  const assumed = kinds.length - deduced;
  const hidden = state.players.filter((p) => !p.starts.length).length;
  const list = $("playerList");
  list.textContent = "";
  state.players.forEach((p, i) => {
    const li = document.createElement("li");
    li.style.setProperty("--p", playerColor(i));
    li.dataset.player = i;
    li.innerHTML = `<input type="color" class="sw" aria-label="Colour" title="Change ${esc(p.name)}'s colour"><span class="name"></span><span class="val"></span><button type="button" class="sw-reset" title="Back to the war.app colour" aria-label="Back to the war.app colour">↺</button>`;
    li.querySelector(".sw").value = playerColor(i);
    li.querySelector(".sw-reset").hidden = !state.playerColors[i];
    li.querySelector(".name").textContent = `${p.name} (${ROLE[playerRole(state.players, i)]})`;
    const theirs = i > 0 && (state.players.length === 2 || (!p.starts.length && hidden === 1)) ? deduced : 0;
    const total = p.starts.length + theirs;
    li.querySelector(".val").textContent = !p.starts.length ? (theirs ? `hidden, ${theirs} worked out` : "hidden")
      : `${total} ${total === 1 ? "start" : "starts"}${theirs ? ` (${theirs} worked out)` : ""}`;
    list.appendChild(li);
  });
  $("playersNote").hidden = !hidden;
  const parts = [];
  if (deduced) parts.push(`${deduced} worked out from your pick list (${deduced === 1 ? "a pick" : "picks"} above your lowest start that you didn't get)`);
  if (assumed) parts.push(`${assumed} you assume, drawn dashed`);
  $("othersNote").hidden = !parts.length;
  $("othersNote").textContent = parts.length ? `Other players' starts: ${parts.join(", ")}.` : "";
}

function setPlayerColor(i, color) {
  const before = snap();
  const colors = [...state.playerColors];
  colors[i] = color && color !== (state.players[i].color || PALETTE[i % PALETTE.length]) ? color : null;
  while (colors.length && !colors[colors.length - 1]) colors.pop();
  state.playerColors = colors;
  record(before);
  render();
}

function renderSides() {
  const box = $("sides");
  box.textContent = "";
  const o = opponent();
  for (const [side, label] of [["you", "You"], ["opp", o?.name ?? "Opponent"]]) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.side = side;
    b.textContent = label;
    b.classList.toggle("on", side === state.side);
    b.setAttribute("aria-pressed", side === state.side);
    if (side === "opp") b.style.setProperty("--p", o?.color ?? OTHERS);
    box.appendChild(b);
  }
  const list = opponents();
  const pick = $("oppPick");
  pick.parentElement.hidden = list.length < 2;
  pick.textContent = "";
  for (const p of list) pick.appendChild(new Option(p.name, p.index, false, p.index === o?.index));
}

function startsNote() {
  if (isOpp()) {
    const known = ownerOf();
    const guessed = otherStarts();
    const starts = theirStarts();
    if (!starts.length) return `Choose Assume and click where you think ${them()} starts to plan their expansion.`;
    const count = (k) => starts.filter((id) => (k === "known" ? known.has(id) : guessed.get(id) === k)).length;
    const parts = [[count("known"), "known"], [count("deduced"), "worked out from your picks"], [count("assumed"), "you assume"]].filter(([n]) => n).map(([n, k]) => `${n} ${k}`);
    return `${them(true)}'s plan starts from ${starts.length === 1 ? "1 start" : `${starts.length} starts`}: ${parts.join(", ")}.`;
  }
  if (state.players) return "";
  const mine = myStarts();
  const skipped = state.picks.slice(0, state.picks.indexOf(mine[mine.length - 1])).some((id) => state.assumed.has(id));
  const count = mine.length === 1 ? "pick" : `${mine.length} picks`;
  const verb = mine.length === 1 ? "counts as your start" : "count as your starts";
  return skipped ? `Before picking, your top ${count} that you don't assume another player gets ${verb}.` : `Before picking, your first ${count} ${verb}.`;
}

function renderExpansion(sim) {
  const mine = state.side === "you" ? sim : runSim("you");
  $("expandCard").hidden = !mine;
  $("nearCard").hidden = !sim;
  if (!mine) return;
  renderSides();
  const opp = isOpp();
  const who = opp ? them() : "you";
  const settings = simSettings();
  for (const [id, k] of SIM_FIELDS) if (document.activeElement !== $(id)) $(id).value = settings[k];
  if (document.activeElement !== $("simStarts")) $("simStarts").value = startArmies() ?? 1;
  $("simUnpickedLabel").hidden = !state.pickable;
  if (document.activeElement !== $("simUnpicked")) $("simUnpicked").value = unpickedArmies() ?? 2;
  const note = startsNote();
  $("simBefore").hidden = !note;
  $("simBefore").textContent = note;
  const guessed = otherStarts();
  const takes = sideTurns();
  const turns = $("turns");
  turns.textContent = "";
  const shown = sim ? Math.min(Math.max(takes.length + 1, state.turn), MAX_TURNS) : 0;
  for (let t = 1; t <= shown; t++) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.turn = t;
    b.textContent = `Turn ${t}`;
    b.classList.toggle("on", t === state.turn);
    turns.appendChild(b);
  }
  const list = $("turnList");
  list.textContent = "";
  for (const t of sim?.turns ?? []) {
    const li = document.createElement("li");
    li.classList.toggle("short", t.short > 0);
    const head = document.createElement("div");
    head.className = "turn-head";
    head.innerHTML = `<b></b><span></span>`;
    head.children[0].textContent = `Turn ${t.turn}`;
    head.children[1].textContent = `income ${t.income}${t.short ? ` · ${t.short} short` : ""}${t.undeployed ? ` · ${t.undeployed} not deployed` : ""}`;
    li.appendChild(head);
    const rows = document.createElement("ul");
    rows.className = "turn-takes";
    if (t.orders) {
      t.orders.forEach((o, k) => {
        const row = document.createElement("li");
        row.dataset.turn = t.turn;
        row.dataset.order = k;
        row.dataset.id = o.kind === "deploy" ? o.id : o.to;
        row.className = "order";
        if (o.problem || o.result === "failed") row.classList.add("problem");
        const [before, after] = orderText(o, opp);
        row.innerHTML = `<span class="order-what"></span><input type="number" class="order-armies" min="0" max="10000" step="1" aria-label="Armies"><button type="button" class="order-drop" title="Drop this order" aria-label="Drop this order">×</button><span class="order-note"></span>`;
        row.children[0].textContent = before;
        row.children[1].value = o.armies;
        row.children[3].textContent = after;
        row.children[3].hidden = !after;
        rows.appendChild(row);
      });
      if (t.orders.length) li.appendChild(rows);
      else {
        const empty = document.createElement("p");
        empty.className = "small muted";
        empty.textContent = "No orders yet.";
        li.appendChild(empty);
      }
    }
    for (const r of t.orders ? [] : t.takes) {
      const row = document.createElement("li");
      row.dataset.id = r.id;
      const name = byId.get(r.id)?.name ?? `#${r.id}`;
      const problem = r.problem === "player" && guessed.get(r.id) === "assumed" ? "assumed" : r.problem;
      const from = byId.get(r.from)?.name;
      row.textContent = problem
        ? `${name}: ${problemText(problem, opp)}`
        : `${name}: ${r.cost} from ${from} vs ${r.defenders}${r.deploy ? `, ${r.deploy} of them deployed` : ""}; ${r.survivors} left on it`;
      if (r.problem) row.className = "problem";
      rows.appendChild(row);
    }
    if (!t.orders && t.takes.length) li.appendChild(rows);
    const parts = [...t.deploys]
      .sort((a, b) => a.forTurn - b.forTurn || b.armies - a.armies)
      .map((d) => `${d.armies} on ${byId.get(d.id)?.name ?? `#${d.id}`}${d.forTurn !== t.turn ? ` for turn ${d.forTurn}` : ""}`);
    if (t.free > 0) parts.push(`${t.free} where ${opp ? "they" : "you"} like`);
    if (parts.length && !t.orders) {
      const deploy = document.createElement("p");
      deploy.className = "small deploy";
      deploy.textContent = `Deploy ${parts.join(", ")}.`;
      li.appendChild(deploy);
    }
    if (t.changes.length) {
      const done = document.createElement("p");
      const net = t.changes.reduce((sum, c) => sum + c.change, 0);
      const names = t.changes.map((c) => `${c.bonus.name}${c.bonus.pieces && !c.finished ? ` ${c.held}/${c.bonus.territories.length}` : ""} ${signed(c.change)}`);
      done.className = net < 0 ? "small finished lower" : "small finished";
      done.textContent = `${signed(net)} income from turn ${t.turn + 1}: ${names.slice(0, 3).join(", ")}${names.length > 3 ? ` and ${names.length - 3} more` : ""}`;
      done.title = names.join("\n");
      li.appendChild(done);
    }
    list.appendChild(li);
  }
  $("turnEmpty").hidden = !sim || sim.turns.some((t) => t.takes.length || t.orders);
  $("turnEmpty").textContent = `Choose a turn, then click the neutral territories ${opp ? `${who} would` : "you'd"} take on it.`;
  $("clearTakes").disabled = !takes.length;
  const written = !!sideOrders()[state.turn - 1];
  $("turnOrders").hidden = !sim;
  $("turnOrders").textContent = written ? `Plan turn ${state.turn} by takes` : `Write turn ${state.turn} as orders`;
  $("turnOrders").title = written
    ? "Go back to clicking takes; the page works out sources and deploys again."
    : "Write this turn's deploys, attacks and transfers yourself, as in war.app, starting from the planned ones.";
  $("simTotal").textContent = sim?.turns.length ? `After turn ${sim.turns.length}: ${sim.owned.size} territories, income ${sim.income}.` : "";
  if (!sim) return renderSuggest(null, []);

  $("nearTitle").textContent = `Bonuses near ${who}`;
  $("nearEmpty").textContent = `No bonuses next to ${opp ? "their" : "your"} territories.`;
  const near = bonusesNear({ map: MAP, mine: sim.owned, others: plan().others, defendersOf, settings });
  const nearList = $("nearList");
  nearList.textContent = "";
  for (const n of near.slice(0, 12)) {
    const li = document.createElement("li");
    li.dataset.bonus = n.bonus.id;
    if (n.bonus.color) li.style.setProperty("--b", n.bonus.color);
    li.innerHTML = `<span class="sw"></span><span></span><span class="val"></span>`;
    li.children[1].textContent = `${n.bonus.name}: ${n.left} to take, ${n.armies} armies${n.blocked ? ` · ${n.blocked} held by others` : ""}`;
    li.children[2].textContent = signed(n.gain);
    li.classList.toggle("blocked", n.blocked > 0);
    nearList.appendChild(li);
  }
  $("nearEmpty").hidden = near.length > 0;
  renderSuggest(sim, near);
}

const sg = { goal: "income", bonus: null, turns: 5, worker: null, job: 0, busy: false, note: "", miss: false, options: "" };

function suggestBonuses(sim, near) {
  const others = plan().others;
  const open = MAP.bonuses.filter((b) => b.value > 0 && b.territories.length && !b.territories.every((t) => sim.owned.has(t)) && !b.territories.some((t) => others.has(t)));
  const close = near.filter((n) => !n.blocked).map((n) => n.bonus).filter((b) => open.includes(b));
  const rest = open.filter((b) => !close.includes(b)).sort((a, b) => a.name.localeCompare(b.name));
  return [close, rest];
}

function renderSuggest(sim, near) {
  $("sgGoal").value = sg.goal;
  $("sgBonusLabel").hidden = sg.goal !== "bonus";
  if (document.activeElement !== $("sgTurns")) $("sgTurns").value = sg.turns;
  const groups = sim ? suggestBonuses(sim, near) : [[], []];
  const key = groups.map((g) => g.map((b) => b.id).join("-")).join("|");
  const select = $("sgBonus");
  if (key !== sg.options) {
    sg.options = key;
    select.textContent = "";
    for (const [label, list] of [["Near", groups[0]], ["Further", groups[1]]]) {
      if (!list.length) continue;
      const g = document.createElement("optgroup");
      g.label = label;
      for (const b of list) g.appendChild(new Option(`${b.name} ${signed(b.value)}`, b.id));
      select.appendChild(g);
    }
  }
  const ids = groups.flat().map((b) => b.id);
  if (!ids.includes(sg.bonus)) sg.bonus = ids[0] ?? null;
  if (sg.bonus !== null) select.value = sg.bonus;
  const late = state.turn > sg.turns;
  const button = $("suggest");
  button.textContent = sg.busy ? "Stop searching" : `Suggest from turn ${state.turn}`;
  button.disabled = !sg.busy && (!sim || late || (sg.goal === "bonus" && sg.bonus === null));
  const note = late ? `Turn ${state.turn} is after turn ${sg.turns}: choose a later By turn, or an earlier turn to start from.` : sg.busy ? "Searching…" : sg.note;
  $("sgNote").hidden = !note;
  $("sgNote").textContent = note;
  $("sgNote").classList.toggle("miss", !late && !sg.busy && sg.miss);
}

function runSuggest() {
  if (sg.busy) {
    sg.worker?.terminate();
    sg.worker = null;
    sg.busy = false;
    sg.note = "Stopped: your plan is unchanged.";
    sg.miss = false;
    return render();
  }
  const { starts, takes, others } = plan();
  if (!starts.length) return;
  const side = state.side;
  const job = ++sg.job;
  const goal = { kind: sg.goal, turns: sg.turns, bonus: sg.bonus };
  const prefix = Array.from({ length: state.turn - 1 }, (_, i) => (Array.isArray(takes[i] ?? []) ? [...(takes[i] ?? [])] : takes[i]));
  if (!sg.worker) {
    sg.worker = new Worker(new URL("./suggest-worker.js", import.meta.url), { type: "module" });
    sg.worker.onmessage = (e) => {
      if (e.data.id !== sg.job) return;
      sg.busy = false;
      sg.done(e.data.result);
    };
    sg.worker.onerror = () => {
      sg.worker = null;
      sg.busy = false;
      sg.note = "The search failed.";
      sg.miss = true;
      render();
    };
  }
  sg.done = (r) => applySuggestion(side, goal, r);
  sg.busy = true;
  sg.note = "";
  sg.worker.postMessage({
    id: job,
    map: { territories: MAP.territories.map(({ id, next }) => ({ id, next })), bonuses: MAP.bonuses.map(({ id, name, value, territories, pieces }) => ({ id, name, value, territories, pieces })) },
    starts, prefix, others: [...others], defenders: MAP.territories.map((t) => [t.id, defendersOf(t.id)]),
    startArmies: startArmies() ?? 1, settings: simSettings(), goal,
  });
  render();
}

function applySuggestion(side, goal, r) {
  const name = bonusById.get(goal.bonus)?.name;
  sg.miss = !!r.error || (goal.kind === "bonus" && r.reached === null);
  if (r.error) {
    sg.note = `Another player starts in ${name}, so it can't be finished.`;
    return render();
  }
  const before = snap();
  const takes = r.takes.map((t) => (Array.isArray(t) ? [...t] : []));
  const orders = r.takes.map((t) => (Array.isArray(t) ? null : t.orders));
  trimTurns(takes, orders);
  if (side === "opp") [state.oppTakes, state.oppOrders] = [takes, orders];
  else [state.takes, state.orders] = [takes, orders];
  record(before);
  if (goal.kind === "income") sg.note = `Income ${r.income} after turn ${goal.turns}.`;
  else if (goal.kind === "armies") sg.note = `${r.armies} armies after turn ${goal.turns}, counting income not yet deployed.`;
  else if (r.reached !== null) sg.note = `${name} finished on turn ${r.reached}, paying from turn ${r.reached + 1}.`;
  else sg.note = `${name} can't be finished by turn ${goal.turns}: this plan gets closest.`;
  render();
}

function renderCompare(mine, theirs) {
  const show = !!mine && !!theirs && (state.takes.length > 0 || state.oppTakes.length > 0 || state.orders.length > 0 || state.oppOrders.length > 0);
  $("compareCard").hidden = !show;
  if (!show) return;
  const name = them();
  const c = compare(MAP, mine, theirs);
  $("compareTitle").textContent = `You and ${name}`;
  $("compareThem").textContent = opponent().name;
  const body = $("compareRows");
  body.textContent = "";
  const cell = (row, income, other, finished, planned) => {
    const td = document.createElement("td");
    td.className = [income > other ? "ahead" : "", planned ? "" : "muted"].filter(Boolean).join(" ");
    td.textContent = income;
    if (!planned) td.title = "No takes planned this turn";
    if (finished.length) {
      const b = document.createElement("small");
      b.textContent = finished.map((f) => `${f.name} ${signed(f.value)}`).join(", ");
      td.appendChild(b);
    }
    row.appendChild(td);
  };
  for (const t of c.turns) {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.textContent = t.turn;
    tr.appendChild(th);
    cell(tr, t.mine, t.theirs, t.mineFinished, t.minePlanned);
    cell(tr, t.theirs, t.mine, t.theirsFinished, t.theirsPlanned);
    body.appendChild(tr);
  }
  $("compareTotal").textContent = `After turn ${c.turns.length}: you ${c.mine.territories} territories, income ${c.mine.income}; ${name} ${c.theirs.territories}, income ${c.theirs.income}.`;
  const when = (t) => (t === 0 ? "from the start" : `on turn ${t}`);
  const bonuses = $("compareBonuses");
  bonuses.textContent = "";
  for (const b of c.bonuses) {
    const li = bonuses.appendChild(document.createElement("li"));
    li.dataset.bonus = b.bonus.id;
    let text;
    if (b.mine === null && b.theirs === null) text = "neither plan finishes it";
    else if (b.theirs === null) text = `only you finish it, ${when(b.mine)}`;
    else if (b.mine === null) text = `only ${name} finishes it, ${when(b.theirs)}`;
    else if (b.mine === b.theirs) text = `both ${when(b.mine)}`;
    else text = `you ${when(b.mine)}, ${name} ${when(b.theirs)}: ${b.mine < b.theirs ? "you" : name} first`;
    li.textContent = `${b.bonus.name} ${signed(b.bonus.value)}: ${text}`;
  }
  $("compareBonusBox").hidden = !c.bonuses.length;
  const lands = $("compareLands");
  lands.textContent = "";
  for (const t of c.territories) {
    const li = lands.appendChild(document.createElement("li"));
    li.dataset.id = t.id;
    const first = t.mine === t.theirs ? "the same turn, so move order decides" : `${t.mine < t.theirs ? "you" : name} first`;
    li.textContent = `${byId.get(t.id)?.name ?? `#${t.id}`}: you on turn ${t.mine}, ${name} on turn ${t.theirs}; ${first}`;
  }
  $("compareLandBox").hidden = !c.territories.length;
}

function signed(n) {
  return n < 0 ? `−${-n}` : `+${n}`;
}

function addDeploy(list, id, armies) {
  const there = list.find((o) => o.kind === "deploy" && o.id === id);
  if (there) there.armies += armies;
  else list.splice(list.filter((o) => o.kind === "deploy").length, 0, { kind: "deploy", id, armies });
}

function addMove(list, t, from, to) {
  const spare = t.spare.get(from) ?? 0;
  if (t.owned.has(to) || plan().others.has(to)) return list.push({ kind: "move", from, to, armies: Math.max(1, spare) });
  const need = attackCost(defendersOf(to), simSettings())?.cost ?? Math.max(1, spare);
  const extra = Math.min(Math.max(0, need - spare), t.undeployed);
  if (extra) addDeploy(list, from, extra);
  list.push({ kind: "move", from, to, armies: need });
}

// A turn written as orders: click your territory to attack from it, then where to go; click a neutral on its own to
// attack it from your territory next to it with the most to spare. Short attacks deploy what they lack from income.
function orderClick(id) {
  const list = sideOrders()[state.turn - 1];
  const t = runSim()?.turns[state.turn - 1];
  if (!t) return "Choose your starts first.";
  const name = byId.get(id).name;
  const whose = isOpp() ? `${them()}'s` : "your";
  const from = state.from;
  if (from === id) {
    if (!t.undeployed) return `No income left to deploy on turn ${t.turn}.`;
    addDeploy(list, id, 1);
    return;
  }
  if (from !== null && byId.get(from).next.includes(id)) {
    const at = list.findIndex((o) => o.kind === "move" && o.from === from && o.to === id);
    if (at >= 0) list.splice(at, 1);
    else addMove(list, t, from, id);
    return;
  }
  if (t.start.has(id)) {
    state.from = id;
    return;
  }
  if (from !== null) return `${name} doesn't border ${byId.get(from).name}.`;
  if (list.some((o) => o.kind === "move" && o.to === id)) {
    for (let k = list.length - 1; k >= 0; k--) if (list[k].kind === "move" && list[k].to === id) list.splice(k, 1);
    return;
  }
  if (t.owned.has(id)) return `${name} is taken on this turn, and armies that moved can't move again.`;
  const sources = byId.get(id).next.filter((n) => t.start.has(n));
  if (!sources.length) return `None of ${whose} territories borders ${name} as turn ${t.turn} starts.`;
  addMove(list, t, sources.reduce((a, b) => ((t.spare.get(b) ?? 0) > (t.spare.get(a) ?? 0) ? b : a)), id);
}

function orderText(o, opp) {
  const name = (id) => byId.get(id)?.name ?? `#${id}`;
  if (o.kind === "deploy") {
    if (o.problem === "notHeld") return [`Deploy on ${name(o.id)}`, `not ${opp ? "theirs" : "yours"} as the turn starts`];
    return [`Deploy on ${name(o.id)}`, o.problem === "overIncome" ? `only ${o.used} fit in the income` : ""];
  }
  const head = `${name(o.from)} → ${name(o.to)}`;
  if (o.problem) return [head, ORDER_PROBLEMS[o.problem](opp)];
  const fewer = o.used < o.armies ? `only ${o.used} can go; ` : "";
  if (o.result === "moved") return [head, `${fewer}moved`];
  if (o.result === "taken") return [head, `${fewer}taken vs ${o.defenders}, ${o.survivors} left on it`];
  const need = attackCost(o.defenders, simSettings())?.cost;
  return [head, `${fewer}fails vs ${o.defenders}${need ? ` (needs ${need})` : ""}: ${o.left} left there, ${o.back} back`];
}

const ORDER_PROBLEMS = {
  notHeld: (opp) => `not ${opp ? "theirs" : "yours"} when it moves`,
  far: () => "they don't border",
  player: () => "another player holds it, so it isn't played out here",
  noArmies: () => "no armies to spare: one stays behind",
  justTaken: () => "taken on this turn, and armies that moved can't move again",
};

function problemText(problem, opp) {
  if (problem === "far") return `doesn't border what ${opp ? "they hold" : "you hold"} as the turn starts`;
  if (problem === "yours") return opp ? "already theirs" : "already yours";
  return PROBLEMS[problem];
}

const PROBLEMS = {
  huge: "needs more armies than the page works out",
  player: "another player holds it",
  assumed: "you assume another player starts there",
  unknown: "not on this map",
};

function openNote(id) {
  state.editing = id;
  $("noteForm").hidden = false;
  $("noteLabel").textContent = `Note on ${byId.get(id).name}`;
  $("noteText").value = state.notes.get(id) || "";
  $("noteText").focus();
  renderNotes();
}

function closeNote() {
  state.editing = null;
  $("noteForm").hidden = true;
  renderNotes();
}

function clickTerritory(id) {
  const before = snap();
  switch (state.tool) {
    case "pick": {
      const at = state.picks.indexOf(id);
      if (at >= 0) state.picks.splice(at, 1);
      else if (state.pickable && !state.pickable.has(id)) return flash(`${byId.get(id).name} isn't one of the territories you can pick in this game.`);
      else if (state.picks.length < maxPicks()) state.picks.push(id);
      else return flash(`Your list is full: ${maxPicks()} picks is the most that can matter in this game.`);
      clearPinnedBonus();
      break;
    }
    case "waste":
      state.waste.has(id) ? state.waste.delete(id) : state.waste.add(id);
      break;
    case "note":
      openNote(id);
      break;
    case "arrow":
      if (state.from === null) state.from = id;
      else if (state.from === id) state.from = null;
      else {
        const dup = state.arrows.findIndex(([a, b]) => a === state.from && b === id);
        if (dup >= 0) state.arrows.splice(dup, 1);
        else state.arrows.push([state.from, id]);
        state.from = null;
      }
      break;
    case "take": {
      if (sideOrders()[state.turn - 1]) {
        const problem = orderClick(id);
        if (problem) return flash(problem);
        break;
      }
      const name = byId.get(id).name;
      const takes = sideTakes();
      const at = takes.findIndex((t) => t.includes(id));
      if (at >= 0) takes[at] = takes[at].filter((t) => t !== id);
      else if (isOpp() && theirStarts().includes(id)) return flash(`${name} is ${them()}'s start: take neutral territories.`);
      else if (otherStarts().get(id) === "assumed") return flash(`You assume another player starts on ${name}. Choose Assume and click it to drop the guess.`);
      else if (ownerOf().has(id) || otherStarts().has(id) || myStarts().includes(id)) return flash(`${name} is a start: take neutral territories.`);
      else {
        while (takes.length < state.turn) takes.push([]);
        takes[state.turn - 1].push(id);
      }
      trimTurns();
      break;
    }
    case "assume": {
      const name = byId.get(id).name;
      const turn = takenTurns().get(id);
      const theirTurn = takenTurns("opp").get(id);
      if (state.assumed.has(id)) state.assumed.delete(id);
      else if (state.players?.[0]?.starts.includes(id)) return flash(`${name} is your start.`);
      else if (ownerOf().has(id) || otherStarts().has(id)) return flash(`${name} is already known to be another player's start.`);
      else if (turn) return flash(`You take ${name} on turn ${turn}: drop that take first.`);
      else if (theirTurn) return flash(`${them(true)} takes ${name} on turn ${theirTurn}: drop that take first.`);
      else state.assumed.add(id);
      break;
    }
    case "erase":
      if (state.picks.includes(id)) clearPinnedBonus();
      state.assumed.delete(id);
      state.takes = state.takes.map((t) => t.filter((x) => x !== id));
      state.oppTakes = state.oppTakes.map((t) => t.filter((x) => x !== id));
      for (const lists of [state.orders, state.oppOrders]) {
        lists.forEach((list, i) => {
          if (list) lists[i] = list.filter((o) => (o.kind === "deploy" ? o.id !== id : o.from !== id && o.to !== id));
        });
      }
      state.picks = state.picks.filter((p) => p !== id);
      state.waste.delete(id);
      state.notes.delete(id);
      state.arrows = state.arrows.filter(([a, b]) => a !== id && b !== id);
      break;
  }
  record(before);
  render();
}

let flashTimer = null;
function flash(text) {
  $("hint").textContent = text;
  clearTimeout(flashTimer);
  flashTimer = setTimeout(renderTools, 2500);
}

function showTip(evt, html) {
  const tip = $("tip");
  tip.innerHTML = html;
  tip.hidden = false;
  const r = $("frame").getBoundingClientRect();
  let x = evt.clientX - r.left + 14, y = evt.clientY - r.top + 14;
  if (x + tip.offsetWidth > r.width) x = evt.clientX - r.left - tip.offsetWidth - 10;
  if (y + tip.offsetHeight > r.height) y = evt.clientY - r.top - tip.offsetHeight - 10;
  tip.style.left = `${x}px`;
  tip.style.top = `${y}px`;
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

function territoryTip(id) {
  const t = byId.get(id);
  const lines = [`<b>${esc(t.name)}</b>`];
  const bonus = bonusLabel(t);
  if (bonus) lines.push(`<span class="muted">${esc(bonus)}</span>`);
  const waste = state.waste.has(id);
  const armies = shownArmies(id);
  const unpicked = armies !== null ? `${armies} armies if nobody picks it` : "";
  const owned = territoryOwnerLine(id);
  if (owned) lines.push(owned);
  else if (state.pickable?.has(id) && !state.players) lines.push(`<span class="muted">You can pick it${unpicked ? `; ${unpicked}` : ""}</span>`);
  else if (waste) lines.push(`<span class="muted">Wasteland${armies !== null ? `, ${armies} armies` : ""}</span>`);
  else if (state.pickable?.has(id) && armies !== null) lines.push(`<span class="muted">A start: ${armies} armies if nobody picked it</span>`);
  else if (armies !== null) lines.push(`<span class="muted">${armies} neutral armies</span>`);
  const at = state.picks.indexOf(id);
  if (at >= 0) lines.push(`<span class="muted">Your pick ${at + 1}</span>`);
  if (state.notes.has(id)) lines.push(`📝 ${esc(state.notes.get(id))}`);
  return lines.join("");
}

function territoryOwnerLine(id) {
  const owner = ownerOf().get(id);
  if (owner !== undefined) return `<span class="muted">${esc(state.players[owner].name)}'s start${startArmies() !== null ? `, ${startArmies()} armies` : ""}</span>`;
  const other = otherStarts().get(id);
  if (other === "deduced") return `<span class="muted">Another player's start, worked out from your picks</span>`;
  if (other === "assumed") return `<span class="muted">You assume another player starts here</span>`;
  const turn = takenTurns().get(id);
  const theirs = takenTurns("opp").get(id);
  const lines = [];
  if (turn) lines.push(`<span class="muted">You take it on turn ${turn}</span>`);
  if (theirs) lines.push(`<span class="muted">${esc(them(true))} takes it on turn ${theirs}</span>`);
  return lines.join("");
}

let pinnedBonus = null;

function highlightBonus(bonusId) {
  const b = bonusById.get(bonusId ?? pinnedBonus) ?? null;
  const inBonus = b ? new Set(b.territories) : null;
  for (const [id, p] of shapes) {
    p.classList.toggle("dim", !!inBonus && !inBonus.has(id));
    p.classList.toggle("lit", !!inBonus && inBonus.has(id));
  }
  for (const box of $("boxes").children) box.classList.toggle("lit", Number(box.dataset.bonus) === b?.id);
}

function pinBonus(bonusId) {
  pinnedBonus = pinnedBonus === bonusId ? null : bonusId;
  for (const node of document.querySelectorAll("#boxes .bonus-box, #legend li")) node.classList.toggle("pinned", Number(node.dataset.bonus) === pinnedBonus);
  highlightBonus(null);
}

function clearPinnedBonus() {
  if (pinnedBonus !== null) pinBonus(pinnedBonus);
}

function boxTip(b) {
  const action = pinnedBonus === b.id ? "Click again to clear the highlight" : "Click to keep it highlighted";
  const pays = payouts(b);
  const scale = pays && `Pays by territories held: ${pays.map(([lo, hi], i) => `${i + 1} ${lo === hi ? signed(lo) : `${signed(lo)} to ${signed(hi)}`}`).join(", ")}`;
  return `<b>${esc(b.name)}</b><span class="muted">${signed(b.value)}, ${b.territories.length} territories</span>${scale ? `<span class="muted">${esc(scale)}</span>` : ""}<span class="muted">${action}</span>`;
}

function setupEvents() {
  const frame = $("frame"), svg = $("map");
  let down = null;
  svg.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    down = { x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false, id: e.pointerId };
  });
  window.addEventListener("pointermove", (e) => {
    if (!down || e.pointerId !== down.id) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    if (!down.moved && Math.hypot(dx, dy) < 5) return;
    if (!down.moved) svg.setPointerCapture(e.pointerId);
    down.moved = true;
    frame.classList.add("panning");
    const r = svg.getBoundingClientRect();
    view.x = down.vx - (dx / r.width) * view.w;
    view.y = down.vy - (dy / r.height) * view.h;
    clampView();
    applyView();
  });
  window.addEventListener("pointerup", (e) => {
    if (!down || e.pointerId !== down.id) return;
    const wasPan = down.moved;
    down = null;
    frame.classList.remove("panning");
    if (wasPan) return;
    const target = document.elementFromPoint(e.clientX, e.clientY);
    const box = target?.closest?.(".bonus-box");
    if (box) {
      pinBonus(Number(box.dataset.bonus));
      showTip(e, boxTip(bonusById.get(Number(box.dataset.bonus))));
      return;
    }
    const id = Number(target?.closest?.(".terr")?.dataset.id);
    if (id) clickTerritory(id);
  });
  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    const [x, y] = toMap(e);
    zoom(Math.exp(-e.deltaY * 0.0015), x, y);
  }, { passive: false });
  svg.addEventListener("pointermove", (e) => {
    if (down?.moved) return ($("tip").hidden = true);
    const terr = e.target.closest(".terr");
    const box = e.target.closest(".bonus-box");
    if (terr) showTip(e, territoryTip(Number(terr.dataset.id)));
    else if (box) showTip(e, boxTip(bonusById.get(Number(box.dataset.bonus))));
    else $("tip").hidden = true;
  });
  svg.addEventListener("pointerover", (e) => {
    const box = e.target.closest(".bonus-box");
    if (box) highlightBonus(Number(box.dataset.bonus));
    const terr = e.target.closest(".terr");
    if (terr) hotLinks(terr.dataset.id, true);
  });
  svg.addEventListener("pointerout", (e) => {
    if (e.target.closest(".bonus-box")) highlightBonus(null);
    const terr = e.target.closest(".terr");
    if (terr) hotLinks(terr.dataset.id, false);
  });
  svg.addEventListener("pointerleave", () => ($("tip").hidden = true));

  $("zoomIn").addEventListener("click", () => zoom(1.5));
  $("zoomOut").addEventListener("click", () => zoom(1 / 1.5));
  $("zoomReset").addEventListener("click", () => {
    view = { x: -4, y: -4, w: MAP.size[0] + 8, h: MAP.size[1] + 8 };
    applyView();
  });

  $("tools").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    setTool(b.dataset.tool);
  });
  $("colors").addEventListener("change", (e) => {
    state.colors = e.target.checked;
    render();
  });
  document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    if ((e.metaKey || e.ctrlKey) && !e.altKey && (key === "z" || (key === "y" && !e.shiftKey)) && !e.target.closest("input, textarea")) {
      e.preventDefault();
      if (key === "z" && !e.shiftKey) undo();
      else redo();
      return;
    }
    if (e.target.closest("input, textarea, select")) {
      if (e.key === "Escape") closeNote();
      return;
    }
    const n = Number(e.key);
    if (n >= 1 && n <= TOOLS.length && !e.metaKey && !e.ctrlKey && !e.altKey) setTool(TOOLS[n - 1]);
    if (e.key === "Escape" && state.from !== null) {
      state.from = null;
      render();
    } else if (e.key === "Escape" && pinnedBonus !== null) pinBonus(pinnedBonus);
  });

  const list = $("pickList");
  let dragFrom = null;
  list.addEventListener("dragstart", (e) => {
    const li = e.target.closest("li");
    dragFrom = Number(li.dataset.index);
    li.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(dragFrom));
  });
  list.addEventListener("dragend", () => {
    dragFrom = null;
    for (const li of list.children) li.classList.remove("dragging", "over");
  });
  list.addEventListener("dragover", (e) => {
    const li = e.target.closest("li");
    if (!li || dragFrom === null) return;
    e.preventDefault();
    for (const x of list.children) x.classList.toggle("over", x === li);
  });
  list.addEventListener("drop", (e) => {
    const li = e.target.closest("li");
    if (!li || dragFrom === null) return;
    e.preventDefault();
    const to = Number(li.dataset.index);
    const before = snap();
    const [moved] = state.picks.splice(dragFrom, 1);
    state.picks.splice(to, 0, moved);
    dragFrom = null;
    record(before);
    render();
  });
  list.addEventListener("click", (e) => {
    if (!e.target.closest(".icon-btn")) return;
    const id = Number(e.target.closest("li").dataset.id);
    const before = snap();
    state.picks = state.picks.filter((p) => p !== id);
    clearPinnedBonus();
    record(before);
    render();
  });
  const hotFromList = (e, on) => {
    const li = e.target.closest("li[data-id]");
    if (!li) return;
    shapes.get(Number(li.dataset.id))?.classList.toggle("hot", on);
  };
  for (const ul of [list, $("noteList")]) {
    ul.addEventListener("pointerover", (e) => hotFromList(e, true));
    ul.addEventListener("pointerout", (e) => hotFromList(e, false));
  }

  $("noteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = $("noteText").value.trim();
    const before = snap();
    if (text) state.notes.set(state.editing, text);
    else state.notes.delete(state.editing);
    record(before);
    closeNote();
    render();
  });
  $("noteCancel").addEventListener("click", closeNote);
  $("noteList").addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;
    const id = Number(li.dataset.id);
    if (e.target.closest(".icon-btn")) {
      const before = snap();
      state.notes.delete(id);
      record(before);
      render();
    } else openNote(id);
  });

  $("legend").addEventListener("pointerover", (e) => {
    const li = e.target.closest("li");
    if (li) highlightBonus(Number(li.dataset.bonus));
  });
  $("legend").addEventListener("pointerleave", () => highlightBonus(null));
  $("legend").addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (li) pinBonus(Number(li.dataset.bonus));
  });

  $("toPicks").addEventListener("click", () => {
    const names = state.picks.map((id) => byId.get(id).name.replace(/\|/g, ""));
    const h = new URLSearchParams({ g: state.game, s: state.starts, p: names.join("|") });
    window.open(`../picks/#${h.toString()}`, "_blank", "noopener");
  });
  $("clearAll").addEventListener("click", () => {
    if (!confirm("Clear all picks, wastelands, notes, arrows, both plans' takes and guessed starts?")) return;
    const before = snap();
    state.picks = [];
    state.takes = [];
    state.oppTakes = [];
    state.orders = [];
    state.oppOrders = [];
    state.assumed.clear();
    state.waste.clear();
    state.notes.clear();
    state.arrows = [];
    state.from = null;
    record(before);
    closeNote();
    render();
  });
  $("clearTakes").addEventListener("click", () => {
    const before = snap();
    if (isOpp()) state.oppTakes = state.oppOrders = [];
    else state.takes = state.orders = [];
    state.turn = 1;
    record(before);
    render();
  });
  $("sgGoal").addEventListener("change", () => {
    sg.goal = $("sgGoal").value;
    sg.note = "";
    render();
  });
  $("sgBonus").addEventListener("change", () => {
    sg.bonus = Number($("sgBonus").value);
    sg.note = "";
    render();
  });
  $("sgTurns").addEventListener("change", () => {
    const n = Math.round(Number($("sgTurns").value));
    sg.turns = Number.isFinite(n) ? Math.min(Math.max(n, 1), MAX_TURNS) : 5;
    sg.note = "";
    render();
  });
  $("suggest").addEventListener("click", runSuggest);
  $("sides").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-side]");
    if (!b || b.dataset.side === state.side) return;
    state.side = b.dataset.side;
    sg.note = "";
    state.turn = Math.min(state.turn, sideTurns().length + 1);
    state.from = null;
    render();
  });
  $("oppPick").addEventListener("change", () => {
    const before = snap();
    const first = opponents()[0]?.index;
    const n = Number($("oppPick").value);
    state.opp = n === first ? null : n;
    record(before);
    render();
  });
  $("turns").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-turn]");
    if (!b) return;
    state.turn = Number(b.dataset.turn);
    state.from = null;
    setTool("take");
  });
  $("simStarts").addEventListener("change", () => {
    const n = Math.round(Number($("simStarts").value));
    state.startArmies = Number.isFinite(n) ? Math.min(Math.max(n, 1), 1000) : null;
    if (state.startArmies === null) delete state.link.sa;
    else state.link.sa = String(state.startArmies);
    render();
  });
  $("simUnpicked").addEventListener("change", () => {
    const v = $("simUnpicked").value.trim();
    const n = Math.round(Number(v));
    state.unpicked = v !== "" && Number.isFinite(n) ? Math.min(Math.max(n, 0), 1000) : null;
    render();
  });
  for (const [id, k, , lo, hi] of SIM_FIELDS) {
    $(id).addEventListener("change", () => {
      const v = $(id).value.trim();
      const n = Math.round(Number(v));
      state.sim[k] = v !== "" && Number.isFinite(n) ? Math.min(Math.max(n, lo), hi) : null;
      render();
    });
  }
  $("playerList").addEventListener("change", (e) => {
    const li = e.target.closest("li[data-player]");
    if (!li || !e.target.matches(".sw")) return;
    setPlayerColor(Number(li.dataset.player), e.target.value.toLowerCase());
  });
  $("playerList").addEventListener("click", (e) => {
    const li = e.target.closest(".sw-reset")?.closest("li[data-player]");
    if (li) setPlayerColor(Number(li.dataset.player), null);
  });
  $("turnOrders").addEventListener("click", () => {
    const i = state.turn - 1;
    const takes = sideTakes(), orders = sideOrders();
    const t = runSim()?.turns[i];
    const before = snap();
    while (takes.length <= i) takes.push([]);
    while (orders.length <= i) orders.push(null);
    if (orders[i]) {
      takes[i] = t ? t.takes.map((r) => r.id) : [];
      orders[i] = null;
    } else {
      const deploys = (t?.deploys ?? []).map((d) => ({ kind: "deploy", id: d.id, armies: d.armies }));
      const moves = (t?.takes ?? []).filter((r) => !r.problem).map((r) => ({ kind: "move", from: r.from, to: r.id, armies: r.cost }));
      orders[i] = [...deploys, ...moves];
      takes[i] = [];
    }
    trimTurns();
    state.from = null;
    record(before);
    setTool("take");
  });
  $("turnList").addEventListener("change", (e) => {
    const row = e.target.closest("li[data-order]");
    if (!row || !e.target.matches(".order-armies")) return;
    const list = sideOrders()[Number(row.dataset.turn) - 1];
    if (!list) return;
    const before = snap();
    const n = Math.round(Number(e.target.value));
    if (Number.isFinite(n) && n >= 1) list[Number(row.dataset.order)].armies = Math.min(n, 10000);
    else list.splice(Number(row.dataset.order), 1);
    record(before);
    render();
  });
  $("turnList").addEventListener("click", (e) => {
    const row = e.target.closest(".order-drop")?.closest("li[data-order]");
    const list = row && sideOrders()[Number(row.dataset.turn) - 1];
    if (!list) return;
    const before = snap();
    list.splice(Number(row.dataset.order), 1);
    record(before);
    render();
  });
  $("turnList").addEventListener("pointerover", (e) => {
    const li = e.target.closest("li[data-id]");
    if (li) shapes.get(Number(li.dataset.id))?.classList.add("hot");
  });
  $("turnList").addEventListener("pointerout", (e) => {
    const li = e.target.closest("li[data-id]");
    if (li) shapes.get(Number(li.dataset.id))?.classList.remove("hot");
  });
  $("nearList").addEventListener("pointerover", (e) => {
    const li = e.target.closest("li");
    if (li) highlightBonus(Number(li.dataset.bonus));
  });
  $("nearList").addEventListener("pointerleave", () => highlightBonus(null));
  $("nearList").addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (li) pinBonus(Number(li.dataset.bonus));
  });
  $("undo").addEventListener("click", undo);
  $("redo").addEventListener("click", redo);
  window.addEventListener("hashchange", async () => {
    const before = state.mapId;
    undoStack.length = 0;
    redoStack.length = 0;
    readHash();
    if (chosen && (chosen.map !== state.mapId || chosen.game !== state.game || chosen.starts !== state.starts)) {
      chosen = null;
      $("templateSearch").value = "";
    }
    if (state.mapId !== before) await loadMap();
    cleanToMap();
    render();
  });
}

function currentId() {
  return state.gid ? `g${state.gid}` : state.pl ? `p${state.pl}` : null;
}

function hasMarks() {
  return state.picks.length > 0 || state.notes.size > 0 || state.arrows.length > 0 || state.takes.length > 0 || state.oppTakes.length > 0 || state.orders.length > 0 || state.oppOrders.length > 0 || state.assumed.size > 0 || state.name !== "";
}

function fittingTemplates() {
  if (chosen) return [chosen];
  return templates.filter((t) => t.map === state.mapId && t.game === state.game && t.starts === state.starts);
}

function baseName() {
  const fits = fittingTemplates();
  return fits.length === 1 ? fits[0].name : MAP.name;
}

function defaultTitle(created) {
  if (state.gid) return `${baseName()} · game ${state.gid}`;
  return `${baseName()} · ${new Date(created).toLocaleDateString(undefined, { day: "numeric", month: "short" })}`;
}

function savePlan() {
  if (!store) return;
  const now = Date.now();
  let id = currentId();
  const saved = id ? getPlan(store, id, now) : null;
  if (!saved && !hasMarks()) return;
  if (!id) {
    state.pl = newPlanKey();
    id = currentId();
    writeHash();
  }
  const hash = location.hash.slice(1);
  const created = saved?.created ?? now;
  const title = state.name || defaultTitle(created);
  if (saved && saved.hash === hash && saved.name === state.name && saved.title === title) return;
  putPlan(store, { id, name: state.name, title, map: MAP.name, hash, created, updated: now }, now);
}

function ago(t) {
  const min = Math.floor((Date.now() - t) / 60000);
  if (min < 1) return "just now";
  if (min < 60) return `${min} min ago`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.floor(h / 24);
  return d === 1 ? "yesterday" : `${d} days ago`;
}

function renderPlans() {
  if (!store) {
    $("planNote").textContent = "This browser doesn't let the page save plans, so keep the link to come back to it.";
    $("planName").disabled = true;
    $("planDelete").hidden = true;
    $("recentCard").hidden = true;
    return;
  }
  const now = Date.now();
  const plans = readPlans(store, now);
  const id = currentId();
  const saved = plans.find((p) => p.id === id);
  const input = $("planName");
  if (document.activeElement !== input) input.value = state.name;
  input.placeholder = defaultTitle(saved?.created ?? now);
  $("planDelete").disabled = !saved;
  $("planNote").textContent = saved
    ? `Saved in this browser ${ago(saved.updated)}. Kept ${KEEP_DAYS} days after your last change.`
    : `Saved in this browser once you pick, write a note or draw an arrow, and kept ${KEEP_DAYS} days after your last change.`;
  const list = $("planList");
  list.textContent = "";
  for (const p of plans) {
    const li = document.createElement("li");
    li.dataset.id = p.id;
    if (p.id === id) li.className = "current";
    li.innerHTML = `<button type="button" class="plan-open"><span class="plan-title"></span><span class="plan-sub"></span></button><button type="button" class="icon-btn" aria-label="Delete plan">×</button>`;
    li.querySelector(".plan-title").textContent = p.title;
    li.querySelector(".plan-sub").textContent = `${p.map} · ${ago(p.updated)}`;
    list.appendChild(li);
  }
  $("planEmpty").hidden = plans.length > 0;
}

function openHash(hash) {
  if (location.hash.slice(1) === hash) window.dispatchEvent(new HashChangeEvent("hashchange"));
  else location.hash = hash;
}

let toastTimer = null;
let toastUndo = null;
function showToast(text, onUndo) {
  $("toastText").textContent = text;
  $("toast").hidden = false;
  toastUndo = onUndo;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 5000);
}

function hideToast() {
  clearTimeout(toastTimer);
  $("toast").hidden = true;
  toastUndo = null;
}

function deletePlan(id) {
  const gone = dropPlan(store, id, Date.now());
  if (!gone) return;
  const wasCurrent = id === currentId();
  if (wasCurrent) {
    const before = snap();
    state.picks = [];
    state.takes = [];
    state.oppTakes = [];
    state.orders = [];
    state.oppOrders = [];
    state.assumed.clear();
    state.notes.clear();
    state.arrows = [];
    state.from = null;
    state.name = "";
    record(before);
    closeNote();
    render();
  } else renderPlans();
  showToast(`Deleted “${gone.title}”.`, () => {
    putPlan(store, gone, Date.now());
    if (wasCurrent) openHash(gone.hash);
    else renderPlans();
  });
}

function setupPlans() {
  const input = $("planName");
  input.addEventListener("input", () => {
    state.name = input.value.trim().slice(0, 60);
    savePlan();
    renderPlans();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === "Escape") input.blur();
  });
  input.addEventListener("blur", renderPlans);
  $("planDelete").addEventListener("click", () => {
    const id = currentId();
    if (id) deletePlan(id);
  });
  $("planList").addEventListener("click", (e) => {
    const li = e.target.closest("li[data-id]");
    if (!li) return;
    if (e.target.closest(".icon-btn")) return deletePlan(li.dataset.id);
    const plan = getPlan(store, li.dataset.id, Date.now());
    if (plan && li.dataset.id !== currentId()) openHash(plan.hash);
  });
  $("toastUndo").addEventListener("click", () => {
    const undoIt = toastUndo;
    hideToast();
    undoIt?.();
  });
  window.addEventListener("storage", (e) => {
    if (e.key === null || e.key === KEY) renderPlans();
  });
}

const LIST_NAMES = { AWP: "AWP", MTL: "MTL", CL: "Clan League" };
const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const templates = TEMPLATES.filter((t) => t.map);
const templateDetails = (t) =>
  `${MAPS.get(t.map) ?? "Map not on this page yet"} · ${t.lists.map((l) => LIST_NAMES[l]).join(" · ")} · ${t.starts} starts`;
const searchText = templates.map((t) => fold(`${t.name} ${templateDetails(t)}`));
const combo = { matches: [], active: -1 };

function openTemplates(query) {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  combo.matches = templates.filter((_, i) => terms.every((w) => searchText[i].includes(w)));
  combo.active = terms.length && combo.matches.length ? 0 : -1;
  renderTemplates();
}

function renderTemplates() {
  const list = $("templateResults");
  const items = combo.matches.map((t, i) => {
    const on = i === combo.active;
    const cls = [on && "on", !MAPS.has(t.map) && "missing"].filter(Boolean).join(" ");
    return `<li id="tpl-${i}" role="option" data-i="${i}" aria-selected="${on}"${cls ? ` class="${cls}"` : ""}><span>${esc(t.name)}</span><span class="combo-sub">${esc(templateDetails(t))}</span></li>`;
  });
  if (!combo.matches.length) items.push(`<li class="combo-empty" role="presentation">No templates match</li>`);
  list.innerHTML = items.join("");
  list.hidden = false;
  $("templateSearch").setAttribute("aria-expanded", "true");
  if (combo.active >= 0) {
    $("templateSearch").setAttribute("aria-activedescendant", `tpl-${combo.active}`);
    $(`tpl-${combo.active}`).scrollIntoView({ block: "nearest" });
  } else {
    $("templateSearch").removeAttribute("aria-activedescendant");
  }
}

function closeTemplates() {
  $("templateResults").hidden = true;
  $("templateSearch").setAttribute("aria-expanded", "false");
  $("templateSearch").removeAttribute("aria-activedescendant");
  combo.active = -1;
  $("templateSearch").value = chosen ? chosen.name : "";
}

function chooseTemplate(t) {
  closeTemplates();
  if (!MAPS.has(t.map)) {
    flash(`The map of ${t.name} isn't on this page yet.`);
    return;
  }
  chosen = t;
  $("templateSearch").value = t.name;
  const h = new URLSearchParams(t.map === state.mapId ? location.hash.slice(1) : "");
  h.set("m", t.map);
  h.set("g", t.game);
  h.set("s", t.starts);
  location.hash = h.toString();
}

function setupTemplates() {
  const input = $("templateSearch");
  input.placeholder = `Search ${templates.length} templates`;
  input.addEventListener("focus", () => {
    input.select();
    openTemplates("");
  });
  input.addEventListener("input", () => openTemplates(input.value));
  input.addEventListener("blur", closeTemplates);
  input.addEventListener("keydown", (e) => {
    const n = combo.matches.length;
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && n) {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      combo.active = combo.active < 0 ? (step > 0 ? 0 : n - 1) : (combo.active + step + n) % n;
      renderTemplates();
    } else if (e.key === "Enter" && combo.active >= 0) {
      e.preventDefault();
      chooseTemplate(combo.matches[combo.active]);
      input.blur();
    } else if (e.key === "Escape") {
      e.preventDefault();
      input.blur();
    }
  });
  $("templateResults").addEventListener("mousedown", (e) => e.preventDefault());
  $("templateResults").addEventListener("click", (e) => {
    const li = e.target.closest("li[data-i]");
    if (!li) return;
    chooseTemplate(combo.matches[Number(li.dataset.i)]);
    input.blur();
  });
}

function showShortcuts() {
  const mac = /mac|iphone|ipad/i.test(navigator.userAgentData?.platform || navigator.platform || navigator.userAgent);
  const keys = mac ? ["⌘Z", "⇧⌘Z"] : ["Ctrl+Z", "Ctrl+Y"];
  $("undoKey").textContent = keys[0];
  $("redoKey").textContent = keys[1];
  $("undo").title = `Undo the last change (${keys[0]})`;
  $("redo").title = `Redo what you undid (${keys[1]})`;
}

function setTool(tool) {
  if (!TOOLS.includes(tool) || (tool === "take" && !canPlan())) return;
  state.tool = tool;
  if (tool !== "arrow") state.from = null;
  render();
}

async function loadMap() {
  try {
    MAP = foldBonuses((await import(`./maps/${state.mapId}.js`)).MAP);
  } catch {
    $("hint").textContent = `Map ${state.mapId} isn't on this page yet.`;
    throw new Error(`no map ${state.mapId}`);
  }
  byId = new Map(MAP.territories.map((t) => [t.id, t]));
  bonusById = new Map(MAP.bonuses.map((b) => [b.id, b]));
  buildMap();
}

readHash();
showShortcuts();
setupEvents();
setupTemplates();
setupPlans();
await loadMap();
cleanToMap();
render();
