import { bonusColor } from "./bonuses.js";
import { CELL, SEA } from "./grid.js";
import { colourAt, findAreas, planWorld } from "./picture.js";
import { fitSize } from "./store.js";

const $ = (id) => document.getElementById(id);
const TIPS = {
  water: "Click the water in the picture. Click again for other shades of it. If there's no water, skip this. Too few canals? Raise Similar colours.",
  lines: "Click a street or border line. Click again for other shades.",
  out: "Click an area that shouldn't be in the map, such as a legend. It becomes unused land, or water if nothing else touches it. Click it again to bring it back.",
};
const MISSING = { lines: "Click a street or border line, so the blocks between them can be found.", land: "Click the water, so the land can be told apart." };
const rgb = (hex) => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16));

let image = null, pixels = null, found = null, tool = "water";
let water = [], lines = [], left = [];

const shows = () => $("planShows").value;
const area = () => $("newSize").value.split("x").map(Number).reduce((a, b) => a * b);
const setting = (id) => Number($(id).value);

function redraw() {
  const canvas = $("plan"), ctx = canvas.getContext("2d"), { width, height } = canvas;
  ctx.putImageData(pixels, 0, 0);
  if (!found || !$("planSeen").checked) return;
  const { w, h, cells } = found, cover = new ImageData(w, h), out = leftOut();
  const tints = Array.from({ length: found.count + 1 }, (_, k) => (k ? [...(out.has(k) ? [90, 95, 88] : rgb(bonusColor(k))), out.has(k) ? 200 : 120] : [30, 110, 200, 120]));
  for (let i = 0; i < cells.length; i++) {
    const v = cells[i], x = i % w;
    const border = v !== SEA && ((x < w - 1 && cells[i + 1] !== v) || (i + w < cells.length && cells[i + w] !== v));
    cover.data.set(border ? [20, 24, 34, 230] : tints[v], i * 4);
  }
  const small = Object.assign(document.createElement("canvas"), { width: w, height: h });
  small.getContext("2d").putImageData(cover, 0, 0);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(small, 0, 0, width, height);
}

const areaAt = ([x, y]) => found.cells[Math.floor(y * found.h) * found.w + Math.floor(x * found.w)];
const leftOut = () => new Set(left.map(areaAt).filter((v) => v !== SEA));

function tell() {
  const missing = { lines: !lines.length && MISSING.lines, land: !water.length && MISSING.land }[shows()];
  const n = found ? found.count - leftOut().size : 0;
  $("planCount").textContent = missing || (n ? `${n} ${n === 1 ? "area" : "areas"} found${left.length ? ", without the ones you left out" : ""}. Small ones are joined and large ones split to make ${$("newCount").value} territories.` : "No areas found. Try other colours or move the sliders.");
  $("usePlan").disabled = !n;
}

function find() {
  const missing = (shows() === "lines" && !lines.length) || (shows() === "land" && !water.length);
  found = missing ? null : findAreas({ w: pixels.width, h: pixels.height, data: pixels.data }, {
    shows: shows(), water, lines, similar: setting("planSimilar"), narrow: setting("planNarrow"), marks: setting("planMarks"),
  });
  redraw();
  tell();
}

function look() {
  if (!pixels) return;
  $("planCount").textContent = "Looking for areas…";
  $("usePlan").disabled = true;
  clearTimeout(look.timer);
  look.timer = setTimeout(find, 60);
}

function measureUp() {
  if (!image) return;
  const [width, height] = fitSize(image.naturalWidth, image.naturalHeight, area());
  const canvas = Object.assign($("plan"), { width, height }), ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, width, height);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, 0, 0, width, height);
  pixels = ctx.getImageData(0, 0, width, height);
  look();
}

function setTool(name) {
  tool = name;
  for (const b of $("planTools").children) b.classList.toggle("on", b.dataset.tool === name), b.setAttribute("aria-pressed", b.dataset.tool === name);
  $("planTip").textContent = TIPS[name];
}

function renderColours() {
  $("planColours").replaceChildren(...[["Water", water], ["Lines", shows() === "lines" ? lines : []]].flatMap(([name, list]) => list.map((c, k) => {
    const b = Object.assign(document.createElement("button"), { type: "button", className: "swatch", title: `Remove this ${name.toLowerCase()} colour` });
    const dot = document.createElement("i");
    dot.style.background = `rgb(${c.join()})`;
    b.append(dot, `${name} ×`);
    b.setAttribute("aria-label", `${b.title}, ${k + 1} of ${list.length}`);
    b.onclick = () => {
      list.splice(k, 1);
      renderColours();
      look();
    };
    return b;
  })));
}

function showKind() {
  const byLines = shows() === "lines";
  $("planTools").querySelector("[data-tool=lines]").hidden = !byLines;
  if (!byLines && tool === "lines") setTool("water");
  renderColours();
  look();
}

function pick(e) {
  if (!pixels) return;
  const box = $("plan").getBoundingClientRect();
  const spot = [(e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height].map((v) => Math.min(0.9999, Math.max(0, v)));
  if (tool === "out") {
    const v = found ? areaAt(spot) : SEA;
    if (v === SEA) return;
    const rest = left.filter((p) => areaAt(p) !== v);
    left = rest.length < left.length ? rest : [...left, spot];
    redraw();
    return tell();
  }
  const [x, y] = [Math.floor(spot[0] * pixels.width), Math.floor(spot[1] * pixels.height)];
  const colour = colourAt({ w: pixels.width, h: pixels.height, data: pixels.data }, x, y, tool === "water" ? 3 : 1);
  (tool === "water" ? water : lines).push(colour);
  renderColours();
  look();
}

export function setupConvert(toast, readPicture) {
  $("planFile").onchange = async () => {
    const [file] = $("planFile").files;
    if (!file) return forgetPlan();
    try {
      const { img } = await readPicture(file);
      forgetPlan(true);
      image = img;
      $("planBox").hidden = $("usePlan").hidden = false;
      setTool("water");
      showKind();
      measureUp();
    } catch (err) {
      forgetPlan();
      toast(err.message);
    }
  };
  $("planShows").onchange = showKind;
  $("newSize").addEventListener("change", measureUp);
  $("newCount").addEventListener("input", () => found && tell());
  for (const id of ["planSimilar", "planNarrow", "planMarks"]) $(id).oninput = look;
  $("planSeen").onchange = () => pixels && redraw();
  $("planZoom").onclick = () => $("planZoom").setAttribute("aria-pressed", $("planFrame").classList.toggle("close"));
  $("planTools").addEventListener("click", (e) => e.target.dataset.tool && setTool(e.target.dataset.tool));
  $("plan").addEventListener("click", pick);
  setTool("water");
}

export function chosenPlan() {
  if (!found) throw new Error("Choose a picture and click its colours first.");
  return { world: planWorld(found, leftOut()), picture: image.src };
}

export function forgetPlan(keepFile = false) {
  clearTimeout(look.timer);
  image = pixels = found = null;
  water = [], lines = [], left = [];
  if (!keepFile) $("planFile").value = "";
  $("planBox").hidden = $("usePlan").hidden = true;
}
