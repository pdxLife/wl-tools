export const outline = (d) => [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);

export function nearest(a, b) {
  let best = [Infinity, null, null];
  for (const p of a) for (const q of b) {
    const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
    if (d < best[0]) best = [d, p, q];
  }
  return { gap: Math.sqrt(best[0]), from: best[1], to: best[2] };
}

const within = (a, b, gap) => a.some((p) => b.some((q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 <= gap * gap));

const distance = (pts, x, y) => Math.sqrt(Math.min(...pts.map((p) => (p[0] - x) ** 2 + (p[1] - y) ** 2)));

// Links between neighbours that don't touch, which some maps draw with curves the page doesn't keep. A pair already
// joined by one of the map's straight lines is left out. A link more than half the map wide goes round the edge, as
// two stubs to the nearest sides.
export function farLinks(map, { gap = 12, reach = 12 } = {}) {
  const pts = new Map(map.territories.map((t) => [t.id, outline(t.d)]));
  const box = new Map([...pts].map(([id, p]) => [id, [Math.min(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[0])), Math.max(...p.map((q) => q[1]))]]));
  const apart = (a, b) => Math.max(a[0] - b[2], b[0] - a[2], a[1] - b[3], b[1] - a[3]);
  const joined = (a, b) => map.lines.some(([x1, y1, x2, y2]) =>
    (distance(pts.get(a), x1, y1) < reach && distance(pts.get(b), x2, y2) < reach) || (distance(pts.get(b), x1, y1) < reach && distance(pts.get(a), x2, y2) < reach));
  const touches = (id) => map.lines.some(([x1, y1, x2, y2]) => distance(pts.get(id), x1, y1) < reach || distance(pts.get(id), x2, y2) < reach);
  const width = map.size[0];
  const out = [];
  for (const t of map.territories) {
    for (const n of t.next) {
      if (n < t.id || !pts.has(n) || !pts.get(t.id).length || !pts.get(n).length) continue;
      if (apart(box.get(t.id), box.get(n)) <= gap && within(pts.get(t.id), pts.get(n), gap)) continue;
      const { from, to } = nearest(pts.get(t.id), pts.get(n));
      if (Math.abs(from[0] - to[0]) > width / 2) {
        if (touches(t.id) && touches(n)) continue;
        const [left, right] = from[0] < to[0] ? [t.id, n] : [n, t.id];
        const l = pts.get(left).reduce((a, p) => (p[0] < a[0] ? p : a));
        const r = pts.get(right).reduce((a, p) => (p[0] > a[0] ? p : a));
        const y = (l[1] + r[1]) / 2;
        out.push({ a: t.id, b: n, ends: [l[0], l[1], 0, y] }, { a: t.id, b: n, ends: [r[0], r[1], width, y] });
        continue;
      }
      if (!joined(t.id, n)) out.push({ a: t.id, b: n, ends: [from[0], from[1], to[0], to[1]] });
    }
  }
  return out;
}
