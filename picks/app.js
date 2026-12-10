import { GAMES, combinations, listLengths, lostTogether, maskOf, maxStarts, regionReport, resultFor } from "./picks.js";
import { readSettings } from "./settings.js";
import { FETCHED, TEMPLATES } from "./templates.js";
import { renderStrategy, strategyFor } from "../strategy-card.js";

const REGIONS = ["A", "B", "C", "D"];
const LIST_NAMES = { AWP: "AWP", MTL: "MTL", CL: "Clan League" };
const $ = (id) => document.getElementById(id);

const state = {
  template: "",
  game: "1v1",
  starts: 3,
  listLength: 6,
  moveOrder: "cyclic",
  names: [],
  regions: [],
  got: [],
  filter: "all",
  lostTop: 5,
  lostSize: 3,
  open: new Set(),
};

let rows = [];

const players = () => GAMES.find((g) => g.id === state.game).players;
const ORDINALS = ["1st", "2nd", "3rd", "4th", "5th", "6th"];

function place(seat) {
  return players() === 2 ? ["first", "second"][seat] : ORDINALS[seat];
}

function orList(seats, word = "or") {
  const o = seats.map(place);
  return o.length < 2 ? o.join("") : `${o.slice(0, -1).join(", ")} ${word} ${o[o.length - 1]}`;
}

function possibleSeats(row) {
  return row.seats.flatMap((p, i) => (p ? [i] : []));
}

function setGame(id) {
  state.game = GAMES.some((g) => g.id === id) ? id : "1v1";
  state.starts = Math.min(state.starts, maxStarts(players()));
  const lengths = listLengths(state.starts, players());
  if (!lengths.includes(state.listLength)) state.listLength = lengths[lengths.length - 1];
  if (typeof state.filter === "number" && state.filter >= players()) state.filter = "all";
}

const templateOf = (id) => TEMPLATES.find((t) => String(t.id) === String(id));

function applyTemplate(id) {
  const t = templateOf(id);
  state.template = t ? String(t.id) : "";
  if (!t) return;
  state.starts = t.starts;
  state.moveOrder = t.moveOrder;
  state.listLength = Infinity;
  setGame(t.game);
}

function dropTemplateIfChanged() {
  const t = templateOf(state.template);
  if (t && !(t.game === state.game && t.starts === state.starts && t.moveOrder === state.moveOrder)) state.template = "";
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function readHash() {
  const h = new URLSearchParams(location.hash.slice(1));
  state.game = GAMES.some((g) => g.id === h.get("g")) ? h.get("g") : "1v1";
  const starts = Number(h.get("s"));
  state.starts = Number.isInteger(starts) && starts >= 1 && starts <= maxStarts(players()) ? starts : Math.min(3, maxStarts(players()));
  const n = Number(h.get("n"));
  const lengths = listLengths(state.starts, players());
  state.listLength = lengths.includes(n) ? n : lengths[lengths.length - 1];
  state.moveOrder = h.get("m") === "r" ? "random" : "cyclic";
  const r = h.get("r") || "";
  state.regions = [...r].map((c) => (REGIONS.includes(c) ? c : ""));
  state.names = (h.get("p") || "").split("|").map((s) => s.slice(0, 40));
  state.got = [...new Set((h.get("got") || "").split(/\D+/).map(Number))].filter((x) => x >= 1 && x <= 16).sort((a, b) => a - b);
  const whole = (v, fallback) => {
    const x = Math.trunc(Number(v));
    return x >= 1 && x <= 16 ? x : fallback;
  };
  state.lostTop = whole(h.get("k"), 5);
  state.lostSize = whole(h.get("z"), 3);
  const t = templateOf(h.get("t"));
  state.template = "";
  if (t) {
    applyTemplate(t.id);
    if (listLengths(state.starts, players()).includes(n)) state.listLength = n;
  }
}

function writeHash() {
  const h = new URLSearchParams();
  if (state.template) h.set("t", state.template);
  if (state.game !== "1v1") h.set("g", state.game);
  h.set("s", state.starts);
  h.set("n", state.listLength);
  if (state.moveOrder === "random") h.set("m", "r");
  const r = state.regions.slice(0, state.listLength).map((c) => c || ".").join("").replace(/\.+$/, "");
  if (r) h.set("r", r);
  const p = state.names.slice(0, state.listLength).join("|").replace(/\|+$/, "");
  if (p) h.set("p", p);
  if (gotPicks().length) h.set("got", gotPicks().join("-"));
  if (state.lostTop !== 5) h.set("k", state.lostTop);
  if (state.lostSize !== 3) h.set("z", state.lostSize);
  history.replaceState(null, "", "#" + h.toString());
}

function fillSelect(sel, values, current, label = (v) => v) {
  sel.innerHTML = values.map((v) => `<option value="${v}"${v === current ? " selected" : ""}>${label(v)}</option>`).join("");
}

function pickChip(p, withName = false) {
  const region = state.regions[p - 1] || "";
  const name = state.names[p - 1] || "";
  const cls = region ? ` r-${region}` : "";
  const title = name ? ` title="${esc(name)}"` : "";
  const label = withName && name ? `${p}<span class="pname">${esc(name)}</span>` : `${p}`;
  return `<span class="pick${cls}"${title}>${label}</span>`;
}

function moveFirstTurns(seat, n) {
  const out = [];
  for (let t = 1; out.length < 3; t++) if (t % n === (n - seat) % n) out.push(t);
  return out.join(", ");
}

function describeTell(row) {
  const seats = possibleSeats(row);
  const n = players();
  if (seats.length === n) return `<span class="muted">Could be ${n === 2 ? "either" : "any"}</span>`;
  if (seats.length > 1) return `Picked ${orList(seats)}`;
  const who = `Picked ${place(seats[0])}`;
  if (state.moveOrder === "random") return who;
  if (n === 2) return `${who}: you move first on ${seats[0] === 0 ? "even" : "odd"} turns`;
  return `${who}: you move first on turns ${moveFirstTurns(seats[0], n)} …`;
}

function pickerNames(seats) {
  if (players() === 2) return "They";
  seats = [...new Set(seats)].sort((a, b) => a - b);
  return `The ${orList(seats, "and")} picker${seats.length > 1 ? "s" : ""}`;
}

function describePath(path) {
  return path
    .map((step) => {
      if (step.who === "you") {
        return step.pick === null
          ? `<span class="step you">You: random start</span>`
          : `<span class="step you">You get ${pickChip(step.pick, true)}</span>`;
      }
      const taken = step.picks.map((p, i) => `<span class="step them">${pickerNames([step.seats[i]])} ${players() === 2 ? "take" : "takes"} ${pickChip(p, true)}</span>`);
      const rest = step.seats.slice(step.picks.length);
      if (!rest.length) return taken.join("");
      const elsewhere = players() === 2
        ? rest.map(() => `<span class="step them other">They pick elsewhere</span>`).join("")
        : `<span class="step them other">${pickerNames(rest)} ${new Set(rest).size > 1 ? "pick" : "picks"} elsewhere</span>`;
      return taken.join("") + elsewhere;
    })
    .join("");
}

const gotPicks = () => state.got.filter((p) => p <= state.listLength);

function myRow() {
  const got = gotPicks();
  return got.length && got.length <= state.starts ? resultFor(rows, got, state.starts) : undefined;
}

function waysHtml(row) {
  return possibleSeats(row)
    .map((s) => `<div class="way"><b>Picking ${place(s)}</b><div class="path">${describePath(row.seats[s])}</div></div>`)
    .join("");
}

function gotVerdict(row) {
  const n = players();
  const seats = possibleSeats(row);
  if (seats.length === n) {
    return n === 2
      ? ["v-either", "Could be either", "Either picker can end up with these, so they don't tell you who picked first."]
      : ["v-either", "Could be any place", "Every place in the pick order can end up with these, so they don't tell you yours."];
  }
  if (seats.length > 1) return ["v-either", `Picked ${orList(seats)}`, "Not enough to tell your exact place in the pick order."];
  const title = `Picked ${place(seats[0])}`;
  if (state.moveOrder === "random") return ["v-tells", title, "Move order is random, so this doesn't say when you move first."];
  return ["v-tells", title, n === 2 ? `You move first on ${seats[0] === 0 ? "even" : "odd"} turns.` : `You move first on turns ${moveFirstTurns(seats[0], n)} …`];
}

function setVerdict(kind, title, detail, badge = "") {
  $("gotVerdict").className = `verdict ${kind}`;
  $("gotVerdict").innerHTML = `<div class="verdict-title">${title}${badge}</div><div class="verdict-detail">${detail}</div>`;
}

function renderGot() {
  const got = gotPicks();
  $("gotPicks").innerHTML = Array.from({ length: state.listLength }, (_, i) => {
    const p = i + 1;
    const on = got.includes(p);
    const name = state.names[i] || "";
    return `<button type="button" data-got="${p}" aria-pressed="${on}"${on ? ` class="on"` : ""}${name ? ` title="${esc(name)}"` : ""}>${p}${name ? `<span class="pname">${esc(name)}</span>` : ""}</button>`;
  }).join("");
  $("clearGot").hidden = !got.length;
  const out = $("gotResult");
  out.innerHTML = "";
  if (!got.length) {
    setVerdict("v-empty", "Nothing ticked yet", "What your starts tell you about the pick order shows here.");
    return;
  }
  if (got.length > state.starts) {
    setVerdict("v-bad", `That's ${got.length} picks`, `Everyone starts with ${state.starts}.`);
    return;
  }
  const randoms = state.starts - got.length;
  const badge = randoms ? `<span class="pick random">+${randoms} random</span>` : "";
  const row = myRow();
  if (!row) {
    setVerdict("v-bad", "Can't happen with these settings", `Check the game, the starts and the order of your list${randoms ? `, and that you got ${randoms} random ${randoms === 1 ? "start" : "starts"}: that only happens once every pick on your list is gone` : ""}.`, badge);
    return;
  }
  setVerdict(...gotVerdict(row), badge);
  out.innerHTML = `<details><summary>How it happens</summary><div class="ways">${waysHtml(row)}</div></details>`;
}

function renderSetup() {
  const t = templateOf(state.template);
  if (document.activeElement !== $("templateSearch")) $("templateSearch").value = t ? t.name : "";
  $("templateNote").innerHTML = t
    ? `${esc(t.name)}: ${t.game}, ${t.starts} starts, ${t.moveOrder} move order. <a href="https://custom.wl-stats.com/templates/${t.id}">Settings on wl-stats</a>, read ${FETCHED}.`
    : "";
  $("templateNote").hidden = !t;
  renderStrategy($("strategyCard"), t ? strategyFor([t.id]) : null);
  $("game").innerHTML = GAMES.map((g) => `<option value="${g.id}"${g.id === state.game ? " selected" : ""}>${g.label}</option>`).join("");
  fillSelect($("starts"), Array.from({ length: maxStarts(players()) }, (_, i) => i + 1), state.starts);
  fillSelect($("listLength"), listLengths(state.starts, players()), state.listLength);
  $("moveOrder").value = state.moveOrder;
}

function renderPickList() {
  const items = [];
  for (let i = 0; i < state.listLength; i++) {
    const region = state.regions[i] || "";
    const chips = ["", ...REGIONS]
      .map((r) => `<button type="button" class="rchip${r ? ` r-${r}` : ""}${r === region ? " on" : ""}" data-pick="${i}" data-region="${r}" aria-pressed="${r === region}" aria-label="${r ? `Region ${r}` : "No region"}">${r || "–"}</button>`)
      .join("");
    items.push(`<li><span class="num">${i + 1}</span><input type="text" maxlength="40" placeholder="Pick ${i + 1}" value="${esc(state.names[i] || "")}" data-name="${i}" aria-label="Name of pick ${i + 1}"><span class="rchips">${chips}</span></li>`);
  }
  $("pickList").innerHTML = items.join("");
}

function regionLines(rep, count) {
  const groups = new Map();
  rep.forEach((r, seat) => {
    if (r.min === Infinity) return;
    const k = `${r.min}|${r.max}`;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(seat);
  });
  return [...groups.values()].map((seats) => regionLine(rep, seats, count)).join("");
}

function regionLine(rep, seats, count) {
  const r = rep[seats[0]];
  const span = r.min === r.max ? `${r.min}` : `${r.min}–${r.max}`;
  const label = seats.length === rep.length ? (rep.length === 2 ? "Either way" : "Any place") : `Picking ${orList(seats)}`;
  let verdict;
  if (r.min > 0) verdict = `<span class="good">safe</span>`;
  else if (r.max === 0) verdict = `<span class="bad">never any</span>`;
  else verdict = `<span class="bad">can be shut out</span>`;
  const how = r.min === 0 && r.max > 0 && r.shutout
    ? `<details><summary>How</summary><div class="path">${describePath(r.shutout.seats[seats[0]])}</div></details>`
    : "";
  return `<div class="rline"><b>${label}:</b> ${span} of ${count}, ${verdict}${how}</div>`;
}

function renderRegions() {
  const used = REGIONS.filter((r) => state.regions.slice(0, state.listLength).includes(r));
  if (!used.length) {
    $("regions").innerHTML = `<p class="small">None yet: mark picks A to D, such as those around one bonus.</p>`;
    return;
  }
  $("regions").innerHTML = used
    .map((r) => {
      const picks = [];
      state.regions.slice(0, state.listLength).forEach((c, i) => c === r && picks.push(i + 1));
      const rep = regionReport(rows, maskOf(picks));
      return `<div class="region"><div class="region-head"><span class="rbadge r-${r}">${r}</span> ${picks.map((p) => pickChip(p, true)).join("")}</div>${regionLines(rep, picks.length)}</div>`;
    })
    .join("");
}

function visibleRows() {
  return rows.filter((row) => {
    if (state.filter === "tells") return possibleSeats(row).length === 1;
    if (typeof state.filter === "number") return row.seats[state.filter];
    return true;
  });
}

const ROW_LIMIT = 200;

function renderResults() {
  const matching = visibleRows();
  const shown = state.showAll ? matching : matching.slice(0, ROW_LIMIT);
  const n = players();
  const tells = rows.filter((r) => possibleSeats(r).length === 1).length;
  $("resultSummary").textContent = `${rows.length} results, ${tells} showing ${n === 2 ? "who picked first" : "your place in the pick order"}.`;
  const seatHead = ORDINALS.slice(0, n).map((o) => `<th class="mark" title="Possible if you picked ${o}">${n === 2 ? `Picked ${o}` : o}</th>`).join("");
  $("resultHead").innerHTML = `<tr><th>You end with</th>${seatHead}<th>What it tells you</th></tr>`;
  $("rowFilter").innerHTML = [
    ["all", "All"],
    ["tells", n === 2 ? "Tells who picked first" : "Tells your place"],
    ...ORDINALS.slice(0, n).map((o, i) => [i, `Possible picking ${place(i)}`]),
  ].map(([f, label]) => `<button type="button" data-filter="${f}">${label}</button>`).join("");
  const more = $("showAll");
  more.hidden = shown.length === matching.length;
  more.textContent = `Show all ${matching.length} results`;
  const mineRow = myRow();
  const mark = (ok) => (ok ? `<span class="yes" aria-label="possible">✓</span>` : `<span class="no" aria-label="not possible">–</span>`);
  $("results").innerHTML = shown
    .map((row) => {
      const key = `${row.got}|${row.randoms}`;
      const picks = row.picks.map((p) => pickChip(p, true)).join("") + (row.randoms ? `<span class="pick random">+${row.randoms} random</span>` : "");
      const open = state.open.has(key);
      const mine = row === mineRow ? " mine" : "";
      const marks = row.seats.map((p) => `<td class="mark">${mark(p)}</td>`).join("");
      let html = `<tr class="result${open ? " open" : ""}${mine}" data-key="${key}" tabindex="0"><td class="picks">${picks}<div class="tell-sm">${describeTell(row)}</div></td>${marks}<td class="tell">${describeTell(row)}</td></tr>`;
      if (open) {
        html += `<tr class="detail"><td colspan="${n + 2}"><div class="ways">${waysHtml(row)}</div></td></tr>`;
      }
      return html;
    })
    .join("");
  document.querySelectorAll("#rowFilter button").forEach((b) => {
    const on = b.dataset.filter === String(state.filter);
    b.classList.toggle("on", on);
    b.setAttribute("aria-checked", on);
    b.setAttribute("role", "radio");
  });
}

function renderLost() {
  const tops = [];
  for (let k = 1; k <= state.listLength; k++) tops.push(k);
  state.lostTop = Math.min(Math.max(state.lostTop, 1), state.listLength);
  const sizes = [];
  for (let m = 1; m <= state.lostTop; m++) sizes.push(m);
  state.lostSize = Math.min(Math.max(state.lostSize, 1), state.lostTop);
  fillSelect($("lostTop"), tops, state.lostTop);
  fillSelect($("lostSize"), sizes, state.lostSize);
  const lost = lostTogether(rows, state.lostTop, state.lostSize);
  if (!lost.length) {
    $("lost").innerHTML = `<p>None: you always keep at least one.</p>`;
    return;
  }
  const when = (l) => {
    const seats = l.seats.flatMap((p, i) => (p ? [i] : []));
    if (seats.length === l.seats.length) return l.seats.length === 2 ? "either way" : "any place";
    return `only picking ${orList(seats)}`;
  };
  $("lost").innerHTML =
    `<ul class="lost-list">${lost.map((l) => `<li>${l.picks.map((p) => pickChip(p, true)).join("")} <span class="muted">${when(l)}</span></li>`).join("")}</ul>`;
}

function recompute() {
  rows = combinations(state.starts, state.listLength, players());
  state.open.clear();
  state.showAll = false;
  renderAll();
}

function renderAll() {
  renderSetup();
  renderGot();
  renderPickList();
  renderRegions();
  renderResults();
  renderLost();
  writeHash();
}

function renderAfterPickChange() {
  renderGot();
  renderRegions();
  renderResults();
  renderLost();
  writeHash();
}

const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const templateDetails = (t) => `${t.lists.map((l) => LIST_NAMES[l]).join(" · ")} · ${t.starts} starts · ${t.moveOrder}`;
const searchText = TEMPLATES.map((t) => fold(`${t.name} ${templateDetails(t)} ${t.lists.join(" ")}`));
const combo = { matches: [], active: -1 };

function openTemplates(query) {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  combo.matches = [null, ...TEMPLATES.filter((_, i) => terms.every((w) => searchText[i].includes(w)))];
  combo.active = terms.length && combo.matches.length > 1 ? 1 : -1;
  renderTemplates();
}

function renderTemplates() {
  const list = $("templateResults");
  const items = combo.matches.map((t, i) => {
    const on = i === combo.active;
    const label = t
      ? `<span>${esc(t.name)}</span><span class="combo-sub">${templateDetails(t)}</span>`
      : `<span>Custom</span><span class="combo-sub">Keep the settings below as they are</span>`;
    return `<li id="tpl-${i}" role="option" data-i="${i}" aria-selected="${on}"${on ? ` class="on"` : ""}>${label}</li>`;
  });
  if (combo.matches.length === 1) items.push(`<li class="combo-empty" role="presentation">No templates match</li>`);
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
}

function chooseTemplate(i) {
  const t = combo.matches[i];
  closeTemplates();
  applyTemplate(t ? t.id : "");
  $("templateSearch").value = t ? t.name : "";
  recompute();
}

const gameName = (id) => (id.startsWith("ffa") ? `free for all with ${GAMES.find((g) => g.id === id).players} players` : id);

function applyPastedSettings(text, gameFromLink = false) {
  const note = $("settingsNote");
  if (!text.trim()) {
    note.textContent = "";
    return;
  }
  const r = readSettings(text, TEMPLATES);
  if (r.distribution === "automatic") {
    note.innerHTML = `<span class="bad">Starts in this game are handed out automatically, so nobody picks.</span> Nothing changed.`;
    return;
  }
  const game = r.game ?? r.template?.game;
  const starts = r.starts ?? r.template?.starts;
  const moveOrder = r.moveOrder ?? r.template?.moveOrder;
  if (!game && !starts && !moveOrder) {
    note.innerHTML = r.size
      ? `<span class="bad">This page handles 1v1, 2v2, 3v3 and free for all with 3 to 6 players, not ${esc(r.size)}.</span> Nothing changed.`
      : `Found no size, starts or move order in this text.`;
    return;
  }
  const read = [];
  const problems = [];
  const kept = [];
  if (r.template) applyTemplate(r.template.id);
  else state.template = "";
  if (game) {
    setGame(game);
    read.push(gameName(game));
  } else {
    if (r.size) problems.push(`this page doesn't handle ${esc(r.size)}`);
    setGame(state.game);
  }
  if (starts && starts <= maxStarts(players())) {
    state.starts = starts;
    read.push(`${starts} starts`);
  } else {
    if (starts) problems.push(`${starts} starts each is more than this page handles with ${players()} players, at most ${maxStarts(players())}`);
    kept.push(`${state.starts} starts`);
  }
  if (moveOrder) {
    state.moveOrder = moveOrder;
    read.push(`${moveOrder} move order`);
  } else {
    kept.push(`${state.moveOrder} move order`);
  }
  state.listLength = Infinity;
  setGame(state.game);
  dropTemplateIfChanged();
  recompute();
  const t = templateOf(state.template);
  let html = read.length ? `Read ${read.join(", ")}${t ? ` (${esc(t.name)})` : ""}.` : "";
  if (kept.length) html += ` Kept ${kept.join(", ")} as before.`;
  if (!game && !r.size) html += gameFromLink ? ` The game, ${gameName(state.game)}, came with the link.` : ` It doesn't say how many players or teams there are, so set the game above: it is ${gameName(state.game)}.`;
  if (r.distribution !== "manual" && !t) html += ` It doesn't say that players pick, so check that they do.`;
  if (problems.length) html = `<span class="bad">${problems.map((p) => p[0].toUpperCase() + p.slice(1)).join(". ")}.</span> ${html}`;
  note.innerHTML = html;
}

$("settingsText").addEventListener("input", (e) => applyPastedSettings(e.target.value));

$("templateSearch").placeholder = `Custom: search ${TEMPLATES.length} templates`;
$("templateSearch").addEventListener("focus", (e) => {
  e.target.select();
  openTemplates("");
});
$("templateSearch").addEventListener("input", (e) => openTemplates(e.target.value));
$("templateSearch").addEventListener("blur", () => {
  closeTemplates();
  const t = templateOf(state.template);
  $("templateSearch").value = t ? t.name : "";
});
$("templateSearch").addEventListener("keydown", (e) => {
  const n = combo.matches.length;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    if ($("templateResults").hidden) openTemplates("");
    else {
      const step = e.key === "ArrowDown" ? 1 : -1;
      combo.active = combo.active < 0 ? (step > 0 ? 0 : n - 1) : (combo.active + step + n) % n;
      renderTemplates();
    }
  } else if (e.key === "Enter" && !$("templateResults").hidden && combo.active >= 0) {
    e.preventDefault();
    chooseTemplate(combo.active);
  } else if (e.key === "Escape" && !$("templateResults").hidden) {
    e.preventDefault();
    closeTemplates();
    const t = templateOf(state.template);
    e.target.value = t ? t.name : "";
    e.target.select();
  }
});
$("templateResults").addEventListener("mousedown", (e) => e.preventDefault());
$("templateResults").addEventListener("click", (e) => {
  const li = e.target.closest("li[data-i]");
  if (li) chooseTemplate(Number(li.dataset.i));
});
$("game").addEventListener("change", (e) => {
  setGame(e.target.value);
  dropTemplateIfChanged();
  recompute();
});
$("starts").addEventListener("change", (e) => {
  state.starts = Number(e.target.value);
  const lengths = listLengths(state.starts, players());
  state.listLength = lengths[lengths.length - 1];
  dropTemplateIfChanged();
  recompute();
});
$("listLength").addEventListener("change", (e) => {
  state.listLength = Number(e.target.value);
  recompute();
});
$("moveOrder").addEventListener("change", (e) => {
  state.moveOrder = e.target.value;
  dropTemplateIfChanged();
  renderSetup();
  renderResults();
  writeHash();
});
$("pickList").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-pick]");
  if (!b) return;
  state.regions[Number(b.dataset.pick)] = b.dataset.region;
  renderPickList();
  renderAfterPickChange();
});
$("pickList").addEventListener("input", (e) => {
  const i = e.target.dataset.name;
  if (i === undefined) return;
  state.names[Number(i)] = e.target.value.replace(/\|/g, "");
  renderAfterPickChange();
});
$("pickList").addEventListener("paste", (e) => {
  const i = e.target.dataset.name;
  const text = e.clipboardData?.getData("text") || "";
  if (i === undefined || !/[\n,;\t]/.test(text.trim())) return;
  const names = text
    .split(/[\r\n,;\t]+/)
    .map((s) => s.replace(/^\s*\d+\s*[.):-]\s*/, "").replace(/\|/g, "").trim().slice(0, 40))
    .filter(Boolean);
  if (!names.length) return;
  e.preventDefault();
  const start = Number(i);
  const lengths = listLengths(state.starts, players());
  const wanted = Math.min(start + names.length, lengths[lengths.length - 1]);
  names.slice(0, wanted - start).forEach((name, k) => (state.names[start + k] = name));
  if (wanted > state.listLength) {
    state.listLength = wanted;
    recompute();
  } else {
    renderPickList();
    renderAfterPickChange();
  }
  document.querySelector(`#pickList input[data-name="${Math.min(start + names.length, state.listLength) - 1}"]`)?.focus();
});
$("gotPicks").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-got]");
  if (!b) return;
  const p = Number(b.dataset.got);
  const got = gotPicks();
  state.got = (got.includes(p) ? got.filter((x) => x !== p) : [...got, p]).sort((a, b) => a - b);
  renderGot();
  renderResults();
  writeHash();
  $("gotPicks").querySelector(`button[data-got="${p}"]`)?.focus();
});
$("clearGot").addEventListener("click", () => {
  state.got = [];
  renderGot();
  renderResults();
  writeHash();
});
$("clearRegions").addEventListener("click", () => {
  state.regions = [];
  renderPickList();
  renderAfterPickChange();
});
$("copyLink").addEventListener("click", async (e) => {
  try {
    await navigator.clipboard.writeText(location.href);
    e.target.textContent = "Link copied";
  } catch {
    e.target.textContent = "Copy the address bar";
  }
  setTimeout(() => (e.target.textContent = "Copy link"), 1800);
});
$("rowFilter").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-filter]");
  if (!b) return;
  const f = b.dataset.filter;
  state.filter = /^\d$/.test(f) ? Number(f) : f;
  state.showAll = false;
  renderResults();
});
$("showAll").addEventListener("click", () => {
  state.showAll = true;
  renderResults();
});
function toggleRow(tr) {
  const key = tr.dataset.key;
  if (state.open.has(key)) state.open.delete(key);
  else state.open.add(key);
  renderResults();
}
$("results").addEventListener("click", (e) => {
  const tr = e.target.closest("tr.result");
  if (tr) toggleRow(tr);
});
$("results").addEventListener("keydown", (e) => {
  const tr = e.target.closest("tr.result");
  if (tr && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    toggleRow(tr);
  }
});
$("lostTop").addEventListener("change", (e) => {
  state.lostTop = Number(e.target.value);
  renderLost();
  writeHash();
});
$("lostSize").addEventListener("change", (e) => {
  state.lostSize = Number(e.target.value);
  renderLost();
  writeHash();
});

// A link can carry a game's settings text, as the War.app userscript sends it; writeHash drops it from the address.
function loadFromHash() {
  const h = new URLSearchParams(location.hash.slice(1));
  const settings = h.get("settings");
  readHash();
  recompute();
  if (!settings) return;
  $("settingsText").value = settings;
  $("settingsText").closest("details").open = true;
  applyPastedSettings(settings, h.has("g"));
}

window.addEventListener("hashchange", loadFromHash);

loadFromHash();
