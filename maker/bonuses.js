export function neighbours(ids, touching, links) {
  const next = new Map([...ids].map((id) => [id, new Set()]));
  for (const [a, b] of [...touching, ...links]) {
    if (!next.has(a) || !next.has(b)) continue;
    next.get(a).add(b);
    next.get(b).add(a);
  }
  return next;
}

export function toDefend(members, next) {
  const own = new Set(members);
  return members.filter((id) => [...(next.get(id) ?? [])].some((n) => !own.has(n))).length;
}

export function suggestValue(members, next) {
  const n = members.length;
  if (n < 2) return n;
  return n - 1 - (n >= 6 && toDefend(members, next) <= 2 ? 1 : 0);
}

export function suggestGroups(ids, next, centre, rand = Math.random) {
  const free = new Set(ids);
  const groups = [];
  const open = (id) => [...next.get(id)].filter((n) => free.has(n));
  while (free.size) {
    const start = [...free].reduce((a, b) => (open(b).length < open(a).length ? b : a));
    const group = [start];
    free.delete(start);
    const size = 4 + Math.floor(rand() * 3);
    while (group.length < size) {
      const x = group.reduce((s, id) => s + centre.get(id).x, 0) / group.length;
      const y = group.reduce((s, id) => s + centre.get(id).y, 0) / group.length;
      let best = null;
      for (const id of new Set(group.flatMap(open))) {
        const c = centre.get(id);
        const ties = [...next.get(id)].filter((n) => group.includes(n)).length;
        const score = Math.hypot(c.x - x, c.y - y) / (1 + 0.35 * ties) / (open(id).length ? 1 : 1.6);
        if (!best || score < best.score) best = { id, score };
      }
      if (!best) break;
      group.push(best.id);
      free.delete(best.id);
    }
    groups.push(group);
  }
  for (const group of groups.filter((g) => g.length < 3)) {
    for (const id of [...group]) {
      const home = groups.filter((g) => g !== group && g.length && g.length < 7 && g.some((m) => next.get(id).has(m))).sort((a, b) => a.length - b.length)[0];
      if (home) home.push(id), group.splice(group.indexOf(id), 1);
    }
  }
  return groups.filter((g) => g.length);
}

export function bonusColor(k) {
  const h = (k * 137.508 + 10) % 360, s = 0.62, l = k % 2 ? 0.42 : 0.55;
  const f = (n) => {
    const t = (n + h / 30) % 12;
    const c = l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(t - 3, 9 - t, 1));
    return Math.round(c * 255).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}
