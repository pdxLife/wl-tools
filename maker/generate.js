import { nearest } from "../planner/links.js";
import { neighbours, suggestGroups } from "./bonuses.js";
import { ROOM } from "./checks.js";
import { measure } from "./export.js";
import { CELL, LAND, SEA, WASTE, absorbSpecks, census, centres, createGrid, divide, eachNear, isTerritory, lineCells, noise, patches, random, replaceAll } from "./grid.js";
import { STYLE_COUNT, namer } from "./names.js";

export const SHAPES = { continent: 0.46, continents: 0.42, islands: 0.34, sea: 0.44 };
const SMALLEST = 1500;

export const mostTerritories = (width, height, kind) => Math.min(300, Math.floor((width * height * SHAPES[kind]) / SMALLEST));

function scatter(n, w, h, rand) {
  const spots = Array.from({ length: n }, () => [rand() * w, rand() * h]);
  const pts = Array.from({ length: 1500 }, () => [rand() * w, rand() * h]);
  for (let round = 0; round < 3; round++) {
    const sums = spots.map(() => [0, 0, 0]);
    for (const [x, y] of pts) {
      const d = spots.map((s) => (s[0] - x) ** 2 + (s[1] - y) ** 2);
      const sum = sums[d.indexOf(Math.min(...d))];
      sum[0] += x, sum[1] += y, sum[2]++;
    }
    sums.forEach(([x, y, c], k) => c && (spots[k] = [x / c, y / c]));
  }
  return spots;
}

function heights(kind, w, h, n, continents, rand) {
  const s = Math.min(w, h);
  if (kind === "continent") {
    const cx = w * (0.44 + 0.12 * rand()), cy = h * (0.44 + 0.12 * rand()), turn = (rand() - 0.5) * 0.7;
    const cos = Math.cos(turn), sin = Math.sin(turn);
    return (x, y) => {
      const u = (x - cx) * cos + (y - cy) * sin, v = (y - cy) * cos - (x - cx) * sin;
      return 1 - Math.hypot(u / (w * 0.5), v / (h * 0.5));
    };
  }
  if (kind === "sea") {
    const cx = w * (0.45 + 0.1 * rand()), cy = h * (0.45 + 0.1 * rand());
    return (x, y) => 0.6 - 1.6 * Math.abs(Math.hypot((x - cx) / (w * 0.5), (y - cy) / (h * 0.5)) - 0.68);
  }
  const count = kind === "continents" ? continents : Math.min(26, Math.max(6, Math.round(n / 5)));
  const middles = scatter(count, w, h, rand).map(([x, y]) => [x, y, kind === "continents" ? 0.85 + 0.3 * rand() : 0.6 + 0.8 * rand()]);
  const strait = s * (kind === "continents" ? 0.05 : 0.035);
  return (x, y) => {
    let first = Infinity, second = Infinity;
    for (const [mx, my, size] of middles) {
      const d = Math.hypot(x - mx, y - my) / size;
      if (d < first) (second = first), (first = d);
      else if (d < second) second = d;
    }
    return second - first < strait ? -9 : (second - first) / (second + first);
  };
}

function smooth({ w, h, cells }) {
  const old = cells.slice();
  for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
    let land = 0;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) if (old[(y + dy) * w + x + dx] === LAND) land++;
    cells[y * w + x] = land > 12 ? LAND : SEA;
  }
}

function addIslets(grid, count, typical, rand) {
  const { w, h, cells } = grid;
  const s = Math.min(w, h);
  const away = new Int32Array(cells.length).fill(-1);
  const spread = (from) => {
    for (let k = 0; k < from.length; k++) eachNear(grid, from[k], (j) => {
      if (away[j] < 0 || away[j] > away[from[k]] + 1) (away[j] = away[from[k]] + 1), from.push(j);
    });
  };
  const coast = [...cells.keys()].filter((i) => cells[i] === LAND);
  for (const i of coast) away[i] = 0;
  spread(coast);
  const wobble = noise(w, h, rand, Math.max(4, Math.sqrt(typical) / 2));
  for (let k = 0; k < count; k++) {
    const r = Math.sqrt((typical * (1.1 + 1.6 * rand())) / Math.PI);
    let at = -1;
    for (let tries = 0; tries < 400 && at < 0; tries++) {
      const x = Math.floor(rand() * w), y = Math.floor(rand() * h), i = y * w + x;
      if (Math.min(x, y, w - x, h - y) > r * 1.5 + 4 && away[i] > r * 1.5 + s * 0.025 && away[i] < r * 1.5 + s * 0.14) at = i;
    }
    if (at < 0) continue;
    const cx = at % w, cy = Math.floor(at / w), made = [];
    for (let y = Math.ceil(cy - r * 1.4); y <= cy + r * 1.4; y++) for (let x = Math.ceil(cx - r * 1.4); x <= cx + r * 1.4; x++) {
      if (Math.hypot(x - cx, y - cy) < r * (0.65 + 0.7 * wobble(x, y))) made.push(y * w + x);
    }
    for (const i of made) (cells[i] = LAND), (away[i] = 0);
    spread(made);
  }
}

export function coast(grid, { kind, territories, continents = 3 }, rand) {
  const { w, h, cells } = grid;
  const s = Math.min(w, h), share = SHAPES[kind];
  const typical = (cells.length * share) / territories;
  const base = heights(kind, w, h, territories, continents, rand);
  const layers = [[3, 1], [6, 0.55], [12, 0.3], [26, 0.16]].map(([parts, weight]) => [noise(w, h, rand, s / parts), weight]);
  const [bendX, bendY] = [noise(w, h, rand, s / 5), noise(w, h, rand, s / 5)];
  const shore = noise(w, h, rand, s / 7);
  const rough = kind === "islands" ? 0.35 : 0.55;
  const height = new Float32Array(cells.length);
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    const margin = Math.min(x, y, w - 1 - x, h - 1 - y);
    const edge = Math.min(1, margin / (s * (0.05 + 0.22 * shore(x, y))));
    let v = base(x + (bendX(x, y) - 0.5) * s * 0.22, y + (bendY(x, y) - 0.5) * s * 0.22) - (1 - edge) * 0.7;
    for (const [layer, weight] of layers) v += (layer(x, y) - 0.5) * weight * rough;
    height[i] = margin < s * 0.025 ? -9 : v;
  }
  const level = height.slice().sort()[Math.floor(cells.length * (1 - share))];
  for (let i = 0; i < cells.length; i++) cells[i] = height[i] > level ? LAND : SEA;
  smooth(grid);
  for (const { value, cells: patch } of patches(grid).list) {
    if (patch.length < typical * 0.8) for (const i of patch) cells[i] = value === SEA ? LAND : SEA;
  }
  if (kind !== "islands") addIslets(grid, 2 + Math.floor(rand() * Math.min(4, territories / 20)), typical, rand);
  return typical;
}

const cellsOf = ({ cells }, id) => [...cells.keys()].filter((i) => cells[i] === id);

// Joins territories too small for their army number to a neighbour, and splits large ones to keep the count.
function evenOut(grid, territories, newId, rand) {
  for (let round = 0; round < 6; round++) {
    const { area, touching } = census(grid);
    const next = neighbours(area.keys(), touching, []);
    const gone = new Set();
    for (const [id, { room }] of centres(grid)) {
      if (room * CELL >= ROOM + 0.5) continue;
      const home = [...next.get(id)].filter((n) => !gone.has(n)).sort((a, b) => area.get(a) - area.get(b))[0];
      replaceAll(grid, id, home ?? SEA);
      gone.add(id);
    }
    const left = census(grid).area;
    if (!gone.size && left.size >= territories) return;
    if (round === 5) return;
    const largest = [...left].sort((a, b) => b[1] - a[1]).slice(0, Math.max(0, territories - left.size));
    for (const [id] of largest) divide(grid, cellsOf(grid, id), 2, newId, rand);
  }
}

// Where two territories meet at little more than a point, gives them a border long enough to see.
export function widenContacts(grid) {
  const { w, h, cells } = grid;
  for (let round = 0; round < 3; round++) {
    const short = new Set(census(grid).touching.filter(([, , length]) => length < 3).map(([a, b]) => `${a} ${b}`));
    if (!short.size) return;
    for (let i = 0; i < cells.length; i++) for (const j of [i + 1, i + w]) {
      const [a, b] = [Math.min(cells[i], cells[j]), Math.max(cells[i], cells[j])];
      if ((j === i + 1 && j % w === 0) || j >= cells.length || !short.delete(`${a} ${b}`)) continue;
      const x = i % w, y = Math.floor(i / w), R = 4;
      const near = [];
      for (let v = Math.max(0, y - R); v <= Math.min(h - 1, y + R); v++) for (let u = Math.max(0, x - R); u <= Math.min(w - 1, x + R); u++) near.push([u, v]);
      const own = near.map(([u, v]) => [u, v, cells[v * w + u]]).filter(([, , c]) => c === a || c === b);
      for (const [u, v] of near) {
        const k = v * w + u;
        if (!isTerritory(cells[k]) || cells[k] === a || cells[k] === b || Math.hypot(u - x, v - y) > R) continue;
        cells[k] = own.reduce((p, q) => (Math.hypot(q[0] - u, q[1] - v) < Math.hypot(p[0] - u, p[1] - v) ? q : p))[2];
      }
    }
    absorbSpecks(grid);
  }
}

function renumber({ cells }) {
  const to = new Map();
  for (let i = 0; i < cells.length; i++) if (isTerritory(cells[i])) {
    if (!to.has(cells[i])) to.set(cells[i], to.size + 1);
    cells[i] = to.get(cells[i]);
  }
}

function landmasses(ids, next) {
  const of = new Map(), list = [];
  for (const id of ids) {
    if (of.has(id)) continue;
    const mass = [id];
    of.set(id, list.length);
    for (let k = 0; k < mass.length; k++) for (const n of next.get(mass[k])) if (!of.has(n)) of.set(n, list.length), mass.push(n);
    list.push(mass);
  }
  return { of, list };
}

export function hops(next, from, to, limit) {
  let seen = new Set([from]), edge = [from];
  for (let d = 1; d <= limit; d++) {
    edge = edge.flatMap((id) => [...next.get(id)]).filter((id) => !seen.has(id) && seen.add(id));
    if (edge.includes(to)) return d;
  }
  return Infinity;
}

const side = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
const cross = (a, b) => side(a.from, a.to, b.from) !== side(a.from, a.to, b.to) && side(b.from, b.to, a.from) !== side(b.from, b.to, a.to);

export function waterLinks(grid, shape, passes = []) {
  const { ids, outlines, touching } = shape;
  const { cells } = grid;
  const width = grid.w * CELL;
  const next = neighbours(ids, touching, []);
  const { of, list } = landmasses(ids, next);
  const points = new Map(ids.map((id) => [id, outlines.get(id).flat()]));
  const frame = new Map(ids.map((id) => {
    const xs = points.get(id).map((p) => p[0]), ys = points.get(id).map((p) => p[1]);
    return [id, [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]];
  }));
  const apart = (a, b) => Math.hypot(Math.max(0, a[0] - b[2], b[0] - a[2]), Math.max(0, a[1] - b[3], b[1] - a[3]));
  const coastal = new Set(), outer = new Set();
  for (let i = 0; i < cells.length; i++) if (!isTerritory(cells[i])) eachNear(grid, i, (j) => {
    if (isTerritory(cells[j])) outer.add(cells[j]), cells[i] === SEA && coastal.add(cells[j]);
  });

  const pairs = (from, reach, wanted) => {
    const found = [];
    from.forEach((a, k) => {
      for (const b of from.slice(k + 1)) {
        const far = apart(frame.get(a), frame.get(b));
        if (far <= reach && !next.get(a).has(b) && wanted(a, b)) found.push([a, b, far]);
      }
    });
    return found.sort((p, q) => p[2] - q[2]);
  };
  const lines = (list, reach, overLand = false) => {
    const found = [];
    for (const [a, b] of list) {
      const line = nearest(points.get(a), points.get(b));
      if (line.gap > reach) continue;
      const under = [...lineCells(grid, [line.from, line.to].map((p) => p.map((v) => v / CELL)))].map((i) => cells[i]).filter((v) => v !== a && v !== b);
      if (!under.some(isTerritory) && (overLand || under.filter((v) => v === LAND || v === WASTE).length < 4)) found.push({ a, b, ...line });
    }
    return found.sort((p, q) => p.gap - q.gap);
  };
  const shore = ids.filter((id) => coastal.has(id));

  const chosen = [];
  const add = (line) => {
    chosen.push(line);
    next.get(line.a).add(line.b);
    next.get(line.b).add(line.a);
  };
  const clear = (line) => !chosen.some((c) => c.a === line.a || c.a === line.b || c.b === line.a || c.b === line.b ? false : cross(c, line));
  const group = list.map((_, k) => k);
  const join = (found) => {
    for (const line of found) {
      const [p, q] = [group[of.get(line.a)], group[of.get(line.b)]];
      if (p === q || !clear(line)) continue;
      add(line);
      group.forEach((g, k) => g === q && (group[k] = p));
    }
  };
  for (const line of passes) {
    const [p, q] = [group[of.get(line.a)], group[of.get(line.b)]];
    add(line);
    group.forEach((g, k) => g === q && (group[k] = p));
  }
  const reach = width * 0.24 * Math.min(1, 300 / ids.length);
  const between = lines(pairs(shore, reach, (a, b) => of.get(a) !== of.get(b)), reach);
  join(between);
  for (let left = Infinity; new Set(group).size > 1 && new Set(group).size < left; ) {
    left = new Set(group).size;
    join(lines(pairs(ids.filter((id) => outer.has(id)), Infinity, (a, b) => group[of.get(a)] !== group[of.get(b)]).slice(0, 400), Infinity, true));
  }

  const middle = ({ from, to }) => [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2];
  const spaced = (line, gap) => chosen.every((c) => Math.hypot(...middle(c).map((v, k) => v - middle(line)[k])) > gap);
  const ends = (id) => chosen.filter((c) => c.a === id || c.b === id).length;
  const exits = (k) => chosen.filter((c) => of.get(c.a) === k || of.get(c.b) === k).length;
  for (const line of between) {
    const [p, q] = [of.get(line.a), of.get(line.b)];
    const lonely = exits(p) < 2 || exits(q) < 2;
    const pair = chosen.filter((c) => [p, q].includes(of.get(c.a)) && [p, q].includes(of.get(c.b))).length;
    const most = Math.min(4, Math.ceil(Math.min(list[p].length, list[q].length) / 6));
    if (chosen.includes(line) || !clear(line) || ends(line.a) > 2 || ends(line.b) > 2) continue;
    if (lonely ? line.gap < width * 0.2 && spaced(line, width * 0.05) : line.gap < width * 0.13 && pair < most && spaced(line, width * 0.08)) add(line);
  }
  let across = Math.round(ids.length / 25);
  for (const line of lines(pairs(shore, reach * 0.67, (a, b) => of.get(a) === of.get(b)), reach * 0.67)) {
    if (!across) break;
    if (ends(line.a) || ends(line.b) || !clear(line) || !spaced(line, width * 0.1) || hops(next, line.a, line.b, 4) < 5) continue;
    add(line);
    across--;
  }
  return chosen.map(({ a, b }) => [a, b]);
}

function attempt({ width, height, kind, territories, continents }, rand) {
  const grid = createGrid(width, height);
  coast(grid, { kind, territories, continents }, rand);
  let id = 0;
  const newId = () => ++id;
  divide(grid, cellsOf(grid, LAND), territories, newId, rand);
  evenOut(grid, territories, newId, rand);
  widenContacts(grid);
  renumber(grid);
  const shape = measure({ grid });
  const links = waterLinks(grid, shape);
  const next = neighbours(shape.ids, shape.touching, []);
  const { list } = landmasses(shape.ids, next);
  const large = list.filter((m) => m.length >= territories / (kind === "continents" ? continents * 3 : 2)).length;
  const wanted = { continent: large === 1, continents: large === continents, islands: list.length >= 4, sea: large === 1 }[kind];
  return { grid, shape, links, misses: Math.abs(shape.ids.length - territories) + (wanted ? 0 : 50) };
}

export function generate(options, rand = random(Math.random() * 2 ** 32)) {
  const { width, height, kind } = options;
  const territories = Math.min(mostTerritories(width, height, kind), Math.max(20, options.territories));
  const continents = Math.min(5, Math.max(2, options.continents ?? 3));
  let best = null;
  for (let tries = 0; tries < 5 && (!best || best.misses); tries++) {
    const made = attempt({ width, height, kind, territories, continents }, rand);
    if (!best || made.misses < best.misses) best = made;
  }
  const { grid, shape, links } = best;
  const land = neighbours(shape.ids, shape.touching, []);
  const { of, list } = landmasses(shape.ids, land);
  const near = links.filter((l) => l.some((id) => list[of.get(id)].length < 4));
  const groups = suggestGroups(shape.ids, neighbours(shape.ids, shape.touching, near), shape.spots, rand);

  const regions = scatter(4, width, height, rand).map(([x, y]) => ({ x, y, style: Math.floor(rand() * STYLE_COUNT) }));
  const styleAt = (spot) => regions.reduce((a, b) => (Math.hypot(b.x - spot.x, b.y - spot.y) < Math.hypot(a.x - spot.x, a.y - spot.y) ? b : a)).style;
  const name = namer(rand);
  const names = {};
  const bonuses = groups.map((ids) => {
    const style = styleAt(shape.spots.get(ids[0]));
    const made = { name: name(style), ids };
    for (const id of ids) names[id] = name(style);
    return made;
  });
  return { cells: grid.cells, count: shape.ids.length, names, bonuses, links, title: name(regions[0].style) };
}
