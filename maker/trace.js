const r1 = (v) => Math.round(v * 10) / 10;

function simplify(pts, tolerance) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a], dx = pts[b][0] - ax, dy = pts[b][1] - ay, len = Math.hypot(dx, dy);
    let worst = 0, at = -1;
    for (let i = a + 1; i < b; i++) {
      const px = pts[i][0] - ax, py = pts[i][1] - ay;
      const d = len ? Math.abs(px * dy - py * dx) / len : Math.hypot(px, py);
      if (d > worst) (worst = d), (at = i);
    }
    if (worst > tolerance) (keep[at] = 1), stack.push([a, at], [at, b]);
  }
  return pts.filter((_, i) => keep[i]);
}

const CORNER = 1.5;

function round(pts, closed) {
  const out = closed ? [] : [pts[0]];
  const n = pts.length;
  for (let i = 0; i < n - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    const t = Math.min(0.25, CORNER / Math.hypot(bx - ax, by - ay));
    if (closed || i > 0) out.push([ax + (bx - ax) * t, ay + (by - ay) * t]);
    if (closed || i < n - 2) out.push([bx + (ax - bx) * t, by + (ay - by) * t]);
  }
  out.push(closed ? out[0] : pts[n - 1]);
  return out;
}

const STRAIGHT = 4;

// Works on the middle of each cell side, which turns staircases into slopes. A corner between two long straight runs
// is meant, so it's kept as a point of its own.
function smooth(raw, closed, tolerance) {
  if (raw.length < 3) return raw;
  const n = raw.length - 1;
  const way = (i) => `${raw[i + 1][0] - raw[i][0]} ${raw[i + 1][1] - raw[i][1]}`;
  const same = (i, step) => {
    let k = 1;
    for (; k < STRAIGHT; k++) {
      const j = closed ? (i + k * step + n) % n : i + k * step;
      if (j < 0 || j >= n || way(j) !== way(i)) break;
    }
    return k;
  };
  const mid = [];
  for (let i = 0; i < n; i++) {
    mid.push([(raw[i][0] + raw[i + 1][0]) / 2, (raw[i][1] + raw[i + 1][1]) / 2]);
    const j = i + 1 < n ? i + 1 : closed ? 0 : -1;
    if (j >= 0 && way(i) !== way(j) && same(i, -1) === STRAIGHT && same(j, 1) === STRAIGHT) mid.push(raw[i + 1]);
  }
  if (closed) {
    const half = mid.length >> 1;
    const pts = [...simplify(mid.slice(0, half + 1), tolerance), ...simplify([...mid.slice(half), mid[0]], tolerance).slice(1)];
    return pts.length < 5 ? raw : round(pts, true);
  }
  return round(simplify([raw[0], ...mid, raw.at(-1)], tolerance), false);
}

// Outlines of every value but `skip`, in map units. A border is walked once, from one meeting point of three areas to
// the next, and both sides use the same smoothed line, so neighbours never gap or overlap.
export function trace({ w, h, cells }, { cell = 1, skip = 0, tolerance = 0.7 } = {}) {
  const OUT = -1;
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? OUT : cells[y * w + x]);
  const vw = w + 1;
  const right = new Uint8Array((w + 1) * (h + 1)), down = new Uint8Array((w + 1) * (h + 1));
  for (let y = 0; y <= h; y++) for (let x = 0; x <= w; x++) {
    const v = y * vw + x, here = at(x, y);
    if (x < w && here !== at(x, y - 1)) right[v] = 1;
    if (y < h && here !== at(x - 1, y)) down[v] = 1;
  }
  const STEP = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const has = (v, dir) => (dir === 0 ? right[v] : dir === 1 ? down[v] : dir === 2 ? v % vw > 0 && right[v - 1] : v >= vw && down[v - vw]);
  const use = (v, dir) => {
    if (dir === 0) right[v] = 2;
    else if (dir === 1) down[v] = 2;
    else if (dir === 2) right[v - 1] = 2;
    else down[v - vw] = 2;
  };
  const degree = (v) => (has(v, 0) ? 1 : 0) + (has(v, 1) ? 1 : 0) + (has(v, 2) ? 1 : 0) + (has(v, 3) ? 1 : 0);
  const corners = new Set([0, w, h * vw, h * vw + w]);
  const isNode = (v) => corners.has(v) || degree(v) > 2;
  const sides = (v, dir) => {
    const x = v % vw, y = (v - x) / vw;
    if (dir === 0) return [at(x, y - 1), at(x, y)];
    if (dir === 1) return [at(x, y), at(x - 1, y)];
    if (dir === 2) return [at(x - 1, y), at(x - 1, y - 1)];
    return [at(x - 1, y - 1), at(x, y - 1)];
  };

  const byValue = new Map();
  const walk = (start, first) => {
    const [left, rightSide] = sides(start, first);
    const raw = [[start % vw, Math.floor(start / vw)]];
    let v = start, dir = first;
    for (;;) {
      use(v, dir);
      v += STEP[dir][0] + STEP[dir][1] * vw;
      raw.push([v % vw, Math.floor(v / vw)]);
      if (v === start || isNode(v)) break;
      dir = [dir, (dir + 1) % 4, (dir + 3) % 4].find((k) => has(v, k) === 1);
    }
    const pts = smooth(raw, v === start && !isNode(start), tolerance).map(([x, y]) => [r1(x * cell), r1(y * cell)]);
    for (const [value, points, from, to] of [[left, pts, start, v], [rightSide, [...pts].reverse(), v, start]]) {
      if (value === OUT || value === skip) continue;
      if (!byValue.has(value)) byValue.set(value, []);
      byValue.get(value).push({ points, from, to });
    }
  };
  const total = vw * (h + 1);
  for (let v = 0; v < total; v++) if ((right[v] || down[v] || degree(v)) && isNode(v)) for (let k = 0; k < 4; k++) if (has(v, k) === 1) walk(v, k);
  for (let v = 0; v < total; v++) if (right[v] === 1) walk(v, 0);

  const out = new Map();
  for (const [value, arcs] of byValue) {
    const starts = new Map();
    for (const a of arcs) {
      if (!starts.has(a.from)) starts.set(a.from, []);
      starts.get(a.from).push(a);
    }
    const rings = [];
    for (const first of arcs) {
      if (first.used) continue;
      const ring = [];
      for (let a = first; a; a = starts.get(a.to)?.find((b) => !b.used)) {
        a.used = true;
        for (const p of a.points) {
          const last = ring.at(-1);
          if (!last || last[0] !== p[0] || last[1] !== p[1]) ring.push(p);
        }
        if (a.to === first.from) break;
      }
      if (ring.length > 1 && ring[0][0] === ring.at(-1)[0] && ring[0][1] === ring.at(-1)[1]) ring.pop();
      if (ring.length > 2) rings.push(ring);
    }
    out.set(value, rings);
  }
  return out;
}

export const pathOf = (rings) => rings.map((ring) => `M${ring.map((p) => p.join(" ")).join("L")}Z`).join("");

export function rasterize(rings, w, h, cell = 1) {
  const cells = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const cy = (y + 0.5) * cell;
    const xs = [];
    for (const ring of rings) for (let i = 0; i < ring.length; i++) {
      const [ax, ay] = ring[i], [bx, by] = ring[(i + 1) % ring.length];
      if (ay <= cy !== by <= cy) xs.push(ax + ((cy - ay) / (by - ay)) * (bx - ax));
    }
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      for (let x = Math.max(0, Math.ceil(xs[k] / cell - 0.5)); x < w && (x + 0.5) * cell < xs[k + 1]; x++) cells[y * w + x] = 1;
    }
  }
  return cells;
}
