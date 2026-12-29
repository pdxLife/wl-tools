export const SEA = 0;
export const LAND = 65535;
export const WASTE = 65534;
export const CELL = 2;

export const isTerritory = (v) => v !== SEA && v < WASTE;

export function createGrid(width, height) {
  const w = Math.round(width / CELL), h = Math.round(height / CELL);
  return { w, h, cells: new Uint16Array(w * h) };
}

export function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function eachNear({ w, h }, i, visit) {
  const x = i % w;
  if (x > 0) visit(i - 1);
  if (x < w - 1) visit(i + 1);
  if (i >= w) visit(i - w);
  if (i < w * (h - 1)) visit(i + w);
}

export function lineCells({ w, h }, points) {
  const out = new Set();
  const add = (x, y) => {
    if (x >= 0 && y >= 0 && x < w && y < h) out.add(y * w + x);
  };
  let [x, y] = points[0].map(Math.floor);
  add(x, y);
  for (const p of points.slice(1)) {
    const [x1, y1] = p.map(Math.floor);
    const dx = Math.abs(x1 - x), dy = -Math.abs(y1 - y), sx = x < x1 ? 1 : -1, sy = y < y1 ? 1 : -1;
    let err = dx + dy;
    while (x !== x1 || y !== y1) {
      const e2 = 2 * err;
      if (e2 >= dy) (err += dy), (x += sx);
      if (e2 <= dx) (err += dx), (y += sy);
      add(x, y);
    }
  }
  return out;
}

export function paint(grid, points, radius, value, allowed = () => true) {
  const { w, h, cells } = grid;
  const r = Math.max(0.5, radius);
  const segments = points.length > 1 ? points.slice(1).map((p, i) => [points[i], p]) : [[points[0], points[0]]];
  for (const [[ax, ay], [bx, by]] of segments) {
    const dx = bx - ax, dy = by - ay, len = dx * dx + dy * dy;
    const x0 = Math.max(0, Math.floor(Math.min(ax, bx) - r)), x1 = Math.min(w - 1, Math.ceil(Math.max(ax, bx) + r));
    const y0 = Math.max(0, Math.floor(Math.min(ay, by) - r)), y1 = Math.min(h - 1, Math.ceil(Math.max(ay, by) + r));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const px = x + 0.5 - ax, py = y + 0.5 - ay;
      const t = len ? Math.min(1, Math.max(0, (px * dx + py * dy) / len)) : 0;
      if ((px - t * dx) ** 2 + (py - t * dy) ** 2 > r * r) continue;
      const i = y * w + x;
      if (allowed(cells[i])) cells[i] = value;
    }
  }
}

export function patchAt(grid, start) {
  const { cells } = grid;
  const value = cells[start];
  const seen = new Uint8Array(cells.length);
  const patch = [start];
  seen[start] = 1;
  for (let k = 0; k < patch.length; k++) {
    eachNear(grid, patch[k], (j) => {
      if (!seen[j] && cells[j] === value) (seen[j] = 1), patch.push(j);
    });
  }
  return patch;
}

export function patches(grid, wanted = () => true) {
  const { cells } = grid;
  const part = new Int32Array(cells.length).fill(-1);
  const list = [];
  for (let i = 0; i < cells.length; i++) {
    if (part[i] >= 0 || !wanted(cells[i])) continue;
    const patch = [i];
    part[i] = list.length;
    for (let k = 0; k < patch.length; k++) {
      eachNear(grid, patch[k], (j) => {
        if (part[j] < 0 && cells[j] === cells[i]) (part[j] = list.length), patch.push(j);
      });
    }
    list.push({ value: cells[i], cells: patch });
  }
  return { part, list };
}

export function fill(grid, start, value) {
  for (const i of patchAt(grid, start)) grid.cells[i] = value;
}

export function replaceAll(grid, from, to) {
  const { cells } = grid;
  for (let i = 0; i < cells.length; i++) if (cells[i] === from) cells[i] = to;
}

export function absorbSpecks(grid, smallest = 10) {
  const { cells } = grid;
  for (const { value, cells: patch } of patches(grid, (v) => v !== SEA).list) {
    if (patch.length >= smallest) continue;
    const votes = new Map();
    for (const i of patch) eachNear(grid, i, (j) => {
      if (cells[j] !== value && cells[j] !== SEA) votes.set(cells[j], (votes.get(cells[j]) ?? 0) + 1);
    });
    if (!votes.size) continue;
    const to = [...votes].reduce((a, b) => (b[1] > a[1] ? b : a))[0];
    for (const i of patch) cells[i] = to;
  }
}

function reachBorder(grid, points, reach) {
  const { w, h, cells } = grid;
  const at = ([x, y]) => (x < 0 || y < 0 || x >= w || y >= h ? -1 : cells[Math.floor(y) * w + Math.floor(x)]);
  const extend = (end, inner) => {
    const value = at(end);
    if (value <= SEA) return end;
    let best = null;
    const away = Math.atan2(end[1] - inner[1], end[0] - inner[0]);
    for (let k = 0; k < 24; k++) {
      const a = away + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 24);
      for (let d = 1; d <= reach && (!best || d < best.d); d++) {
        const p = [end[0] + Math.cos(a) * d, end[1] + Math.sin(a) * d];
        if (at(p) !== value) best = { d, p };
      }
    }
    return best ? best.p : end;
  };
  if (points.length < 2) return points;
  const [a, z] = [points[0], points.at(-1)];
  if (points.length > 6 && Math.hypot(a[0] - z[0], a[1] - z[1]) <= reach) return [...points, a];
  const back = Math.min(points.length - 1, 4);
  const first = extend(points[0], points[back]);
  const last = extend(points.at(-1), points.at(-1 - back));
  return [first, ...points, last];
}

// Cuts every territory and patch of unused land the line crosses. The largest piece keeps its number, so what it is
// called and which bonus it's in stay with it; pieces of unused land all become territories.
export function cut(grid, points, newId, { reach = 8, smallest = 10 } = {}) {
  const { cells } = grid;
  const line = [...lineCells(grid, reachBorder(grid, points, reach))].filter((i) => cells[i] !== SEA && cells[i] !== WASTE);
  const before = new Map(line.map((i) => [i, cells[i]]));
  const made = [];
  const hit = new Map();
  for (const i of line) {
    const v = cells[i];
    if (!hit.has(v)) hit.set(v, []);
    hit.get(v).push(i);
  }
  for (const i of line) cells[i] = SEA;
  for (const [value, ownLine] of hit) {
    const seen = new Set();
    const pieces = [];
    for (const i of ownLine) eachNear(grid, i, (j) => {
      if (cells[j] !== value || seen.has(j)) return;
      const patch = patchAt(grid, j);
      for (const k of patch) seen.add(k);
      pieces.push(patch);
    });
    const real = pieces.filter((p) => p.length >= smallest).sort((a, b) => b.length - a.length);
    if (real.length < 2) continue;
    real.forEach((patch, k) => {
      if (k === 0 && value !== LAND) return;
      const id = newId();
      made.push(id);
      for (const i of patch) cells[i] = id;
    });
  }
  let open = line;
  while (open.length) {
    const next = [], set = [];
    for (const i of open) {
      let to = 0;
      eachNear(grid, i, (j) => {
        if (!to && cells[j] !== SEA && (cells[j] === before.get(i) || made.includes(cells[j]))) to = cells[j];
      });
      if (to) set.push([i, to]);
      else next.push(i);
    }
    if (!set.length) {
      for (const i of next) cells[i] = before.get(i);
      break;
    }
    for (const [i, to] of set) cells[i] = to;
    open = next;
  }
  absorbSpecks(grid, smallest);
  return made;
}

export function noise(w, h, rand, step) {
  const gw = Math.ceil(w / step) + 2, gh = Math.ceil(h / step) + 2;
  const knots = Float32Array.from({ length: gw * gh }, rand);
  const ease = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const gx = Math.floor(x / step), gy = Math.floor(y / step);
    const tx = ease(x / step - gx), ty = ease(y / step - gy);
    const k = gy * gw + gx;
    return (knots[k] * (1 - tx) + knots[k + 1] * tx) * (1 - ty) + (knots[k + gw] * (1 - tx) + knots[k + gw + 1] * tx) * ty;
  };
}

function spreadSeeds(grid, patch, n, rand) {
  const { w } = grid;
  const sample = patch.length > 6000 ? Array.from({ length: 6000 }, () => patch[Math.floor(rand() * patch.length)]) : patch;
  const pts = sample.map((i) => [i % w, Math.floor(i / w)]);
  const seeds = [pts[Math.floor(rand() * pts.length)]];
  const far = pts.map(() => Infinity);
  while (seeds.length < n) {
    const s = seeds.at(-1);
    let best = 0;
    pts.forEach((p, k) => {
      far[k] = Math.min(far[k], (p[0] - s[0]) ** 2 + (p[1] - s[1]) ** 2);
      if (far[k] > far[best]) best = k;
    });
    seeds.push(pts[best]);
  }
  for (let round = 0; round < 8; round++) {
    const sums = seeds.map(() => [0, 0, 0]);
    for (const p of pts) {
      let best = 0, d = Infinity;
      seeds.forEach((s, k) => {
        const e = (p[0] - s[0]) ** 2 + (p[1] - s[1]) ** 2;
        if (e < d) (d = e), (best = k);
      });
      sums[best][0] += p[0], sums[best][1] += p[1], sums[best][2]++;
    }
    sums.forEach(([x, y, c], k) => c && (seeds[k] = [x / c, y / c]));
  }
  const used = new Set();
  return seeds.map(([sx, sy]) => {
    let best = -1, d = Infinity;
    pts.forEach(([x, y], k) => {
      const e = (x - sx) ** 2 + (y - sy) ** 2;
      if (e < d && !used.has(sample[k])) (d = e), (best = sample[k]);
    });
    used.add(best);
    return best;
  }).filter((i) => i >= 0);
}

// Splits the given cells into about n territories of similar size. Each grows from its own seed at a speed that varies
// over the map, which is what bends the borders.
export function divide(grid, area, n, newId, rand = Math.random) {
  const { w, h, cells } = grid;
  if (!area.length || n < 1) return [];
  const inArea = new Uint8Array(cells.length);
  for (const i of area) inArea[i] = 1;
  const seen = new Uint8Array(cells.length);
  const parts = [];
  for (const start of area) {
    if (seen[start]) continue;
    const patch = [start];
    seen[start] = 1;
    for (let k = 0; k < patch.length; k++) eachNear(grid, patch[k], (j) => {
      if (inArea[j] && !seen[j]) (seen[j] = 1), patch.push(j);
    });
    parts.push(patch);
  }
  const typical = area.length / n;
  parts.sort((a, b) => b.length - a.length);
  const big = parts.filter((p, k) => k === 0 || p.length >= typical * 0.4);
  const total = big.reduce((s, p) => s + p.length, 0);
  const shares = big.map((p) => Math.max(1, Math.round((p.length / total) * n)));
  for (let gap = n - shares.reduce((a, b) => a + b, 0); gap !== 0; ) {
    if (gap > 0) shares[0]++, gap--;
    else {
      const k = shares.indexOf(Math.max(...shares));
      if (shares[k] <= 1) break;
      shares[k]--, gap++;
    }
  }

  const made = [];
  const cost = new Float32Array(cells.length).fill(Infinity);
  const bend = noise(w, h, rand, Math.max(3, Math.sqrt(typical) / 3));
  const buckets = [];
  const push = (i, c) => {
    cost[i] = c;
    (buckets[Math.floor(c * 4)] ??= []).push(i);
  };
  big.forEach((patch, k) => {
    for (const s of spreadSeeds(grid, patch, Math.min(shares[k], patch.length), rand)) {
      const id = newId();
      made.push(id);
      cells[s] = id;
      push(s, 0);
    }
  });
  for (let b = 0; b < buckets.length; b++) {
    const bucket = buckets[b];
    if (!bucket) continue;
    for (let q = 0; q < bucket.length; q++) {
      const i = bucket[q];
      if (Math.floor(cost[i] * 4) !== b) continue;
      const x = i % w, y = (i - x) / w;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if ((!dx && !dy) || x + dx < 0 || x + dx >= w || y + dy < 0 || y + dy >= h) continue;
        const j = i + dy * w + dx;
        if (!inArea[j]) continue;
        if (dx && dy && !inArea[i + dx] && !inArea[i + dy * w]) continue;
        const c = cost[i] + (dx && dy ? 1.414 : 1) * (0.5 + 1.8 * bend(x + dx, y + dy));
        if (c < cost[j] - 1e-4) (cells[j] = cells[i]), push(j, c);
      }
    }
    buckets[b] = null;
  }

  const middle = new Map(made.map((id) => [id, [0, 0, 0]]));
  for (const patch of big) for (const i of patch) {
    const m = middle.get(cells[i]);
    if (m) m[0] += i % w, m[1] += Math.floor(i / w), m[2]++;
  }
  for (const patch of parts.filter((p) => !big.includes(p))) {
    const i = patch[patch.length >> 1], x = i % w, y = Math.floor(i / w);
    let to = made[0], d = Infinity;
    for (const [id, [sx, sy, c]] of middle) {
      const e = c ? (sx / c - x) ** 2 + (sy / c - y) ** 2 : Infinity;
      if (e < d) (d = e), (to = id);
    }
    for (const j of patch) cells[j] = to;
  }
  absorbSpecks(grid);
  return made;
}

export function census(grid) {
  const { w, h, cells } = grid;
  const area = new Map();
  const touching = new Map();
  const meet = (a, b) => {
    if (a === b || !isTerritory(a) || !isTerritory(b)) return;
    const key = a < b ? a * 65536 + b : b * 65536 + a;
    touching.set(key, (touching.get(key) ?? 0) + 1);
  };
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    const v = cells[i];
    if (isTerritory(v)) area.set(v, (area.get(v) ?? 0) + 1);
    if (x < w - 1) meet(v, cells[i + 1]);
    if (y < h - 1) meet(v, cells[i + w]);
  }
  return { area, touching: [...touching].map(([key, length]) => [Math.floor(key / 65536), key % 65536, length]) };
}

// Each territory's roomiest spot, and how far it is from the nearest border, in cells.
export function centres(grid) {
  const { w, h, cells } = grid;
  const d = new Uint16Array(cells.length);
  const from = (i, j, step, v) => (cells[j] === v ? d[j] + step : step === 5 ? 2 : 3);
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    const v = cells[i];
    if (!isTerritory(v)) continue;
    let m = x && y && x < w - 1 && y < h - 1 ? 65000 : 2;
    if (x) m = Math.min(m, from(i, i - 1, 5, v));
    if (y) m = Math.min(m, from(i, i - w, 5, v));
    if (x && y) m = Math.min(m, from(i, i - w - 1, 7, v));
    if (y && x < w - 1) m = Math.min(m, from(i, i - w + 1, 7, v));
    d[i] = m;
  }
  const best = new Map();
  for (let y = h - 1, i = cells.length - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--, i--) {
    const v = cells[i];
    if (!isTerritory(v)) continue;
    let m = d[i];
    if (x < w - 1) m = Math.min(m, from(i, i + 1, 5, v));
    if (y < h - 1) m = Math.min(m, from(i, i + w, 5, v));
    if (x < w - 1 && y < h - 1) m = Math.min(m, from(i, i + w + 1, 7, v));
    if (x && y < h - 1) m = Math.min(m, from(i, i + w - 1, 7, v));
    d[i] = m;
    const b = best.get(v);
    if (!b || m > b.d) best.set(v, { d: m, x: x + 0.5, y: y + 0.5 });
  }
  return new Map([...best].map(([id, b]) => [id, { x: b.x, y: b.y, room: b.d / 5 }]));
}

export function encode(cells) {
  const bytes = [];
  const put = (n) => {
    while (n > 127) bytes.push((n & 127) | 128), (n >>>= 7);
    bytes.push(n);
  };
  for (let i = 0; i < cells.length; ) {
    let j = i + 1;
    while (j < cells.length && cells[j] === cells[i]) j++;
    put(cells[i]);
    put(j - i);
    i = j;
  }
  let text = "";
  for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.slice(i, i + 8192));
  return btoa(text);
}

export function decode(text, length) {
  const bytes = atob(text);
  const cells = new Uint16Array(length);
  let at = 0, i = 0;
  const take = () => {
    let n = 0;
    for (let shift = 0; ; shift += 7) {
      if (at >= bytes.length || shift > 28) throw new Error("The map in this file is damaged.");
      const b = bytes.charCodeAt(at++);
      n += (b & 127) * 2 ** shift;
      if (b < 128) return n;
    }
  };
  while (at < bytes.length) {
    const value = take(), run = take();
    if (value > 65535 || !run || i + run > length) throw new Error("The map in this file is damaged.");
    cells.fill(value, i, i + run);
    i += run;
  }
  if (i !== length) throw new Error("The map in this file is damaged.");
  return cells;
}

export function diff(before, after) {
  const at = [];
  for (let i = 0; i < after.length; i++) if (before[i] !== after[i]) at.push(i);
  return { at: Uint32Array.from(at), from: Uint16Array.from(at, (i) => before[i]), to: Uint16Array.from(at, (i) => after[i]) };
}

export function applyDiff(cells, { at }, values) {
  for (let k = 0; k < at.length; k++) cells[at[k]] = values[k];
}
