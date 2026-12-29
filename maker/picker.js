import { CELL, createGrid } from "./grid.js";
import { pathOf, trace } from "./trace.js";
import { MODES, MOST_REGIONS, countRegions, equalEarth, fillRings, readBorders } from "./world.js";

const WIDTH = 1200, HEIGHT = 560, SMALL = 1500;
const $ = (id) => document.getElementById(id);
const svg = (name, attrs) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
};
const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

let borders = null;
const picked = new Set();

function drawWorld() {
  const project = equalEarth(11), scale = WIDTH / 5.45 / CELL;
  const grid = createGrid(WIDTH, HEIGHT);
  const spots = new Map();
  borders.countries.forEach((c, k) => {
    for (const r of c.regions) {
      const rings = r.rings.map((ring) => project(ring).map(([x, y]) => [x * scale + grid.w / 2, y * scale + grid.h * 0.56]));
      fillRings(grid, rings, k + 1);
      if (!spots.has(k)) spots.set(k, rings[0][0]);
    }
  });
  const outlines = trace(grid, { cell: CELL });
  const area = new Map();
  for (const v of grid.cells) area.set(v, (area.get(v) ?? 0) + 1);
  const map = $("world");
  map.setAttribute("viewBox", `0 0 ${WIDTH} ${HEIGHT}`);
  borders.countries.forEach((c, k) => {
    const small = (area.get(k + 1) ?? 0) < 12, [x, y] = spots.get(k);
    const e = small ? svg("circle", { cx: x * CELL, cy: y * CELL, r: 3 }) : svg("path", { d: pathOf(outlines.get(k + 1)), "fill-rule": "evenodd" });
    e.dataset.code = c.code;
    e.append(svg("title", {}));
    e.firstChild.textContent = c.name;
    map.append(e);
  });
}

function summary() {
  const chosen = borders.countries.filter((c) => picked.has(c.code));
  for (const e of $("world").children) e.classList.toggle("on", picked.has(e.dataset.code));
  for (const box of $("countryList").querySelectorAll("input")) box.checked = picked.has(box.value);
  const regions = countRegions(chosen), mode = $("newMode").value;
  const parts = chosen.length === 1 ? "1 country" : `${chosen.length} countries`;
  const names = chosen.length > 6 ? `${chosen.slice(0, 5).map((c) => c.name).join(", ")} and ${chosen.length - 5} more` : chosen.map((c) => c.name).join(", ");
  $("chosen").textContent = chosen.length ? `${names}. ${parts}, ${regions} ${regions === 1 ? "region" : "regions"}.` : "Nothing chosen yet.";
  $("clearCountries").disabled = !chosen.length;
  $("newJoinRow").hidden = mode === "regions";
  const slow = mode === "regions" && regions > 300;
  $("modeNote").textContent = { fitted: "Joins the smallest regions within a country and splits the largest, until the number fits. With many small islands or countries it can end up a little lower.", regions: slow ? `${regions} territories: the editor may slow down past 300${regions > MOST_REGIONS ? `, and stops at ${MOST_REGIONS}. Choose fewer countries, or another way to divide them.` : "."}` : "Small regions may lack room for their army number. The Check step lists them, so you can merge them.", countries: "Each country is one territory. The smallest are drawn larger than they are, or left out if there's no room." }[mode];
}

function toggle(codes, on) {
  for (const code of codes) on ? picked.add(code) : picked.delete(code);
  summary();
}

function filter() {
  const words = fold($("findCountry").value.trim());
  for (const li of $("countryList").children) li.hidden = !li.dataset.name.includes(words);
}

let loading = null;
export function loadPicker() {
  loading ??= import("./borders.js").then((data) => {
    borders = readBorders(data);
    drawWorld();
    $("countryList").replaceChildren(...borders.countries.map((c) => {
      const li = document.createElement("li"), label = document.createElement("label"), box = Object.assign(document.createElement("input"), { type: "checkbox", value: c.code });
      label.append(box, c.name);
      li.dataset.name = fold(c.name);
      li.append(label);
      return li;
    }));
    const continents = [...new Set(borders.countries.map((c) => c.continent).filter(Boolean))].sort();
    $("continentButtons").replaceChildren(...continents.map((name) => {
      const b = Object.assign(document.createElement("button"), { type: "button", className: "btn small-btn", textContent: name });
      b.onclick = () => {
        const codes = borders.countries.filter((c) => c.continent === name && c.km2 >= SMALL).map((c) => c.code);
        toggle(codes, !codes.every((code) => picked.has(code)));
      };
      return b;
    }));
    $("pickerWait").hidden = true;
    $("pickerBody").hidden = false;
    summary();
  }).catch(() => {
    loading = null;
    $("pickerWait").textContent = "The borders couldn't be loaded. Check your connection, then choose Real borders again.";
  });
  return loading;
}

export function setupPicker() {
  $("newMode").replaceChildren(...Object.entries(MODES).map(([value, text]) => new Option(text, value)));
  $("world").addEventListener("click", (e) => {
    const { code } = e.target.closest("[data-code]")?.dataset ?? {};
    if (code) toggle([code], !picked.has(code));
  });
  $("countryList").addEventListener("change", (e) => toggle([e.target.value], e.target.checked));
  $("findCountry").oninput = filter;
  $("findCountry").onkeydown = (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const first = [...$("countryList").children].find((li) => !li.hidden);
    if (!first || !e.target.value.trim()) return;
    const { value, checked } = first.querySelector("input");
    toggle([value], !checked);
    e.target.value = "";
    filter();
  };
  $("clearCountries").onclick = () => toggle([...picked], false);
}

export const showMode = () => borders && summary();

export function chosenBorders() {
  if (!borders) throw new Error("The borders are still loading. Try again in a moment.");
  if (!picked.size) throw new Error("Choose at least one country first.");
  const mode = $("newMode").value;
  const regions = countRegions(borders.countries.filter((c) => picked.has(c.code)));
  if (mode === "regions" && regions > MOST_REGIONS) throw new Error(`That's ${regions} regions. Choose fewer countries, or fit the regions to a number.`);
  return [borders, { codes: [...picked], mode, territories: Number($("newCount").value), context: $("newContext").checked, join: $("newJoin").checked }];
}
