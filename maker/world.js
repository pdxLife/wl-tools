import { neighbours, suggestGroups } from "./bonuses.js";
import { ROOM } from "./checks.js";
import { linkName, measure } from "./export.js";
import { waterLinks, widenContacts } from "./generate.js";
import { besideWaste, findPasses, raiseWalls, settleSides, withoutPass } from "./wastes.js";
import { CELL, LAND, SEA, WASTE, census, centres, createGrid, decode, divide, eachNear, isTerritory, patches } from "./grid.js";

export const MODES = { fitted: "Regions, fitted to a number", regions: "Regions as they are", countries: "Whole countries" };
export const MOST_REGIONS = 1000;
export const LAKE = 65533;
const RAD = Math.PI / 180;

// Regions hold rings of [longitude, latitude], the largest part's outline first. Neighbours share their border points.
export function readBorders({ COUNTRIES, LAKES, WASTES, ARCS }) {
  const text = atob(ARCS);
  let at = 0;
  const take = () => {
    let n = 0;
    for (let k = 1; ; k *= 128) {
      const b = text.charCodeAt(at++);
      n += (b & 127) * k;
      if (b < 128) return n % 2 ? -(n + 1) / 2 : n / 2;
    }
  };
  const arcs = [];
  while (at < text.length) {
    let x = 0, y = 0;
    arcs.push(Array.from({ length: take() }, () => [(x += take()) / 1e4, (y += take()) / 1e4]));
  }
  const ring = (refs) => refs.flatMap((ref) => (ref < 0 ? [...arcs[~ref]].reverse() : arcs[ref]).slice(0, -1));
  return {
    countries: COUNTRIES.map(([code, name, continent, part, km2, regions]) => ({ code, name, continent, part, km2, regions: regions.map(([title, group, rings]) => ({ name: title, group, rings: rings.map(ring).filter((r) => r.length > 2) })) })),
    lakes: LAKES.map((k) => ring([k])),
    wastes: WASTES.map(([name, kind, km2, outlines]) => ({ name, kind, km2, outlines: outlines.map((k) => ring([k])) })),
  };
}

const vector = ([x, y]) => [Math.cos(y * RAD) * Math.cos(x * RAD), Math.cos(y * RAD) * Math.sin(x * RAD), Math.sin(y * RAD)];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// Both projections keep areas true. The first is for up to a continent or two, the second for the world.
function around(centre) {
  const [lon, lat] = centre, sin = Math.sin(lat * RAD), cos = Math.cos(lat * RAD), c = vector(centre);
  return (ring) => (ring.some((p) => dot(vector(p), c) < -0.35) ? null : ring.map(([x, y]) => {
    const a = (x - lon) * RAD, s = Math.sin(y * RAD), k = Math.cos(y * RAD);
    const scale = Math.sqrt(2 / (1 + sin * s + cos * k * Math.cos(a)));
    return [scale * k * Math.sin(a), -scale * (cos * s - sin * k * Math.cos(a))];
  }));
}

export function equalEarth(lon) {
  const [A, B, C, D] = [1.340264, -0.081106, 0.000893, 0.003796], M = Math.sqrt(3) / 2;
  return (ring) => {
    const west = Math.min(...ring.map((p) => p[0])), east = Math.max(...ring.map((p) => p[0]));
    const turn = 360 * Math.round(((west + east) / 2 - lon) / 360);
    return ring.map(([x, y]) => {
      const t = Math.asin(M * Math.sin(y * RAD)), t2 = t * t, t6 = t2 ** 3;
      return [((x - turn - lon) * RAD * Math.cos(t)) / (M * (A + 3 * B * t2 + t6 * (7 * C + 9 * D * t2))), -t * (A + B * t2 + t6 * (C + D * t2))];
    });
  };
}

function projection(chosen) {
  const outlines = chosen.flatMap((c) => c.regions.map((r) => r.rings[0]));
  const vectors = outlines.flatMap((ring) => ring.filter((_, i) => i % 5 === 0).map(vector));
  const mean = [0, 1, 2].map((k) => vectors.reduce((s, v) => s + v[k], 0));
  const size = Math.hypot(...mean);
  const middle = mean.map((v) => v / size);
  const lon = Math.atan2(middle[1], middle[0]) / RAD;
  if (vectors.some((v) => dot(v, middle) < 0.2)) return equalEarth(chosen.reduce((s, c) => s + c.km2, 0) > 6e7 ? 11 : lon);
  return around([lon, Math.asin(middle[2]) / RAD]);
}

export function fillRings({ w, h, cells }, rings, value) {
  const rows = new Map();
  for (const ring of rings) for (let i = 0; i < ring.length; i++) {
    const [ax, ay] = ring[i], [bx, by] = ring[(i + 1) % ring.length];
    const from = Math.max(0, Math.ceil(Math.min(ay, by) - 0.5)), to = Math.min(h - 1, Math.ceil(Math.max(ay, by) - 0.5) - 1);
    for (let y = from; y <= to; y++) {
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y).push(ax + ((y + 0.5 - ay) / (by - ay)) * (bx - ax));
    }
  }
  for (const [y, xs] of rows) {
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) {
      const from = Math.max(0, Math.ceil(xs[k] - 0.5)), to = Math.min(w, Math.ceil(xs[k + 1] - 0.5));
      if (to > from) cells.fill(value, y * w + from, y * w + to);
    }
  }
}

// Leaves out scattered bits, and gives patches enclosed by the map to a neighbour. Lakes and each territory's largest
// piece stay.
function tidy(grid, smallest, hole, lakes) {
  const { w, h, cells } = grid;
  const { list } = patches(grid);
  const largest = new Map();
  for (const p of list) if (isTerritory(p.value) && p.cells.length > (largest.get(p.value)?.cells.length ?? 0)) largest.set(p.value, p);
  for (const p of list.sort((a, b) => a.cells.length - b.cells.length)) {
    const own = isTerritory(p.value);
    if (p.value === WASTE || p.cells.length >= (own ? smallest : hole) || largest.get(p.value) === p) continue;
    if (!own && p.cells.some((i) => lakes[i] || i < w || i >= w * (h - 1) || i % w === 0 || i % w === w - 1)) continue;
    const votes = new Map();
    for (const i of p.cells) eachNear(grid, i, (j) => cells[j] !== p.value && votes.set(cells[j], (votes.get(cells[j]) ?? 0) + 1));
    const beside = [...votes].filter(([v]) => isTerritory(v)).sort((a, b) => b[1] - a[1])[0];
    if (own && !beside && votes.has(LAND)) for (const i of p.cells) cells[i] = LAND;
    else if (own || beside) for (const i of p.cells) cells[i] = beside?.[0] ?? SEA;
  }
}

// Keeps each territory in one piece: a loose part goes to the neighbour it shares the longest border with, from its own
// country if there is one. Islands that touch no other territory stay.
function mendSplits(grid, land) {
  const { cells } = grid;
  for (let round = 0; round < 12; round++) {
    const { list } = patches(grid, isTerritory), largest = new Map(), moved = new Set();
    for (const p of list) if (p.cells.length > (largest.get(p.value)?.cells.length ?? 0)) largest.set(p.value, p);
    for (const p of list.filter((q) => largest.get(q.value) !== q).sort((a, b) => a.cells.length - b.cells.length)) {
      if (moved.has(p.value)) continue;
      const votes = new Map();
      for (const i of p.cells) eachNear(grid, i, (j) => cells[j] !== p.value && isTerritory(cells[j]) && votes.set(cells[j], (votes.get(cells[j]) ?? 0) + 1));
      const home = (v) => (land.get(v).country === land.get(p.value).country ? 1 : 0);
      const [to] = [...votes].sort((a, b) => home(b[0]) - home(a[0]) || b[1] - a[1])[0] ?? [];
      if (to === undefined) continue;
      for (const i of p.cells) cells[i] = to;
      moved.add(to);
    }
    if (!moved.size) return;
  }
}

const WAYS = ["Eastern", "Southeastern", "Southern", "Southwestern", "Western", "Northwestern", "Northern", "Northeastern"];
const plain = (group) => (/^((far|central|(north|south|mid)?-?(east|west|north|south)?(ern)?)( |$))+$/i.test(group) ? "" : group);
const shortName = ({ name }) => ({ "Russia: European part": "European Russia", "Russia: Asian part": "Siberia" })[name] ?? name.replace(/^.*: /, "");
function wayFrom(centre, spot, reach) {
  const dx = spot.x - centre.x, dy = spot.y - centre.y;
  return Math.hypot(dx, dy) < reach ? "Central" : WAYS[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8];
}

function whereabouts({ w, cells }) {
  const sums = new Map();
  for (let i = 0; i < cells.length; i++) if (isTerritory(cells[i])) {
    const s = sums.get(cells[i]) ?? sums.set(cells[i], { x: 0, y: 0, n: 0 }).get(cells[i]);
    s.x += i % w, s.y += Math.floor(i / w), s.n++;
  }
  for (const s of sums.values()) (s.x /= s.n), (s.y /= s.n);
  return sums;
}

// Joins the smallest regions within a country until the number fits, with enough left over to split the largest.
function joinRegions(grid, land, territories, { large, small: least }) {
  const { cells } = grid;
  const spots = whereabouts(grid);
  const total = [...spots.values()].reduce((s, p) => s + p.n, 0), typical = total / territories;
  const next = neighbours(spots.keys(), census(grid).touching, []);
  const to = new Map([...spots.keys()].map((id) => [id, id]));
  const members = new Map([...spots.keys()].map((id) => [id, [id]]));
  const locked = new Set(), walled = besideWaste(grid);
  const wanted = () => [...spots.values()].reduce((s, p) => s + Math.max(1, Math.ceil(p.n / (typical * large))), 0);
  for (;;) {
    let small = null;
    for (const [id, s] of spots) if (!locked.has(id) && (small === null || s.n < spots.get(small).n)) small = id;
    if (small === null || (wanted() <= territories && spots.get(small).n > typical * least)) break;
    const { country, group } = land.get(small), a = spots.get(small);
    const mates = [...spots.keys()].filter((id) => id !== small && land.get(id).country === country);
    const far = (id) => Math.hypot(spots.get(id).x - a.x, spots.get(id).y - a.y);
    const beside = mates.filter((id) => next.get(small).has(id));
    const alike = beside.filter((id) => group && land.get(id).group === group);
    const home = (alike.length ? alike : beside).sort((p, q) => spots.get(p).n - spots.get(q).n)[0] ?? (walled.has(small) ? undefined : mates.sort((p, q) => far(p) - far(q))[0]);
    if (home === undefined) {
      locked.add(small);
      continue;
    }
    const b = spots.get(home), n = a.n + b.n;
    spots.set(home, { x: (a.x * a.n + b.x * b.n) / n, y: (a.y * a.n + b.y * b.n) / n, n });
    spots.delete(small);
    members.get(home).push(...members.get(small));
    for (const id of members.get(small)) to.set(id, home);
    for (const id of next.get(small)) next.get(id).delete(small), id !== home && (next.get(id).add(home), next.get(home).add(id));
  }
  const first = whereabouts(grid);
  const whole = (test) => [...land.entries()].filter(([id, l]) => first.has(id) && test(l)).length;
  for (const [id, of] of members) {
    if (!spots.has(id) || of.length < 2) continue;
    const { country, group } = land.get(id);
    const largest = of.reduce((a, b) => (first.get(b).n > first.get(a).n ? b : a));
    const name = whole((l) => l.country === country) === of.length ? shortName(country)
      : plain(group) && of.every((m) => land.get(m).group === group) && whole((l) => l.country === country && l.group === group) === of.length ? group : land.get(largest).name;
    land.set(id, { ...land.get(id), from: undefined, name });
  }
  for (let i = 0; i < cells.length; i++) if (isTerritory(cells[i])) cells[i] = to.get(cells[i]);
}

function splitLargest(grid, land, territories, rand) {
  const { cells } = grid;
  const { area } = census(grid);
  const shares = new Map([...area.keys()].filter((id) => !land.get(id).also).map((id) => [id, 1]));
  if (!shares.size) return;
  for (let left = territories - area.size; left > 0; left--) {
    const id = [...shares.keys()].reduce((a, b) => (area.get(b) / shares.get(b) > area.get(a) / shares.get(a) ? b : a));
    if (area.get(id) / (shares.get(id) + 1) < 280) break;
    shares.set(id, shares.get(id) + 1);
  }
  const split = [...shares].filter(([, n]) => n > 1);
  const parts = new Map(split.map(([id]) => [id, []]));
  for (let i = 0; i < cells.length; i++) parts.get(cells[i])?.push(i);
  let top = Math.max(...land.keys());
  for (const [id, n] of split) for (const m of divide(grid, parts.get(id), n, () => ++top, rand)) land.set(m, { ...land.get(id), from: land.get(id).from ?? id });
}

// Joins countries that are one small territory to each other, or else to the neighbour with the longest shared border.
function joinCountries(grid, land, typical, most, large) {
  const { w, cells } = grid;
  const { area } = census(grid), spots = centres(grid);
  const homes = new Map(), totals = new Map();
  for (const [id, n] of area) {
    const { country } = land.get(id);
    homes.set(country, [...(homes.get(country) ?? []), id]);
    totals.set(country, (totals.get(country) ?? 0) + n);
  }
  const sizes = [...totals.values()].sort((a, b) => a - b);
  const limit = Math.min(typical, sizes[sizes.length >> 1]) / 4;
  const borders = new Map([...area.keys()].map((id) => [id, new Map()]));
  const meet = (a, b, n) => borders.get(a).set(b, (borders.get(a).get(b) ?? 0) + n);
  const pair = (a, b) => a !== b && isTerritory(a) && isTerritory(b) && (meet(a, b, 1), meet(b, a, 1));
  for (let i = 0; i < cells.length; i++) {
    if (i % w < w - 1) pair(cells[i], cells[i + 1]);
    if (i + w < cells.length) pair(cells[i], cells[i + w]);
  }
  const single = new Set([...homes.values()].filter((ids) => ids.length === 1).map(([id]) => id));
  const to = new Map();
  const wanted = () => [...area.values()].reduce((s, n) => s + Math.max(1, Math.ceil(n / (typical * large))), 0);
  for (;;) {
    const crowded = area.size > most, uneven = wanted() > most;
    const tiny = [...single].filter((id) => crowded || (uneven && area.get(id) < typical) || area.get(id) < limit || spots.get(id).room * CELL < ROOM + 0.5).sort((a, b) => area.get(a) - area.get(b));
    const small = tiny.find((id) => borders.get(id).size);
    if (small === undefined) break;
    const home = tiny.find((id) => borders.get(small).has(id)) ?? [...borders.get(small)].sort((a, b) => b[1] - a[1])[0][0];
    const { name, also = [] } = land.get(small);
    land.set(home, { ...land.get(home), also: [...(land.get(home).also ?? []), name, ...also] });
    for (const [id, n] of borders.get(small)) {
      borders.get(id).delete(small);
      if (id !== home) meet(id, home, n), meet(home, id, n);
    }
    area.set(home, area.get(home) + area.get(small));
    spots.set(home, { room: Math.hypot(spots.get(home).room, spots.get(small).room) });
    area.delete(small);
    single.delete(small);
    to.set(small, home);
  }
  const last = (id) => (to.has(id) ? last(to.get(id)) : id);
  if (to.size) for (let i = 0; i < cells.length; i++) if (to.has(cells[i])) cells[i] = last(cells[i]);
}

function nameParts(grid, land) {
  const spots = whereabouts(grid);
  const families = new Map();
  for (const id of spots.keys()) if (land.get(id).from) families.set(land.get(id).from, [...(families.get(land.get(id).from) ?? []), id]);
  for (const family of families.values()) {
    if (family.length < 2) continue;
    const n = family.reduce((s, id) => s + spots.get(id).n, 0);
    const middle = { x: 0, y: 0 };
    for (const id of family) for (const k of ["x", "y"]) middle[k] += (spots.get(id)[k] * spots.get(id).n) / n;
    const used = new Map();
    for (const id of family) {
      const way = wayFrom(middle, spots.get(id), family.length > 3 ? Math.sqrt(n) * 0.16 : 0);
      used.set(way, (used.get(way) ?? 0) + 1);
      land.set(id, { ...land.get(id), whole: land.get(id).name, name: `${way} ${land.get(id).name}${used.get(way) > 1 ? ` ${used.get(way)}` : ""}` });
    }
  }
}

// A territory that can't hold its army number joins a neighbour from its country. A whole country that small is drawn
// larger than it is instead, and left out if there's still no room.
function makeRoom(grid, land) {
  const { w, h, cells } = grid;
  const drawn = new Set();
  for (let round = 0; round < 4; round++) {
    const spots = centres(grid), { area, touching } = census(grid);
    const next = neighbours(area.keys(), touching, []);
    const tight = [...spots].filter(([id, s]) => s.room * CELL < ROOM + 0.5 && !drawn.has(id)).sort((a, b) => area.get(a[0]) - area.get(b[0]));
    if (!tight.length) return;
    const gone = new Set(), walled = besideWaste(grid);
    for (const [id, spot] of tight) {
      const mates = [...area.keys()].filter((n) => n !== id && !gone.has(n) && land.get(n).country === land.get(id).country);
      const home = mates.filter((n) => next.get(id).has(n)).sort((a, b) => area.get(a) - area.get(b))[0]
        ?? (walled.has(id) && mates.length ? WASTE : mates.sort((a, b) => Math.hypot(spots.get(a).x - spot.x, spots.get(a).y - spot.y) - Math.hypot(spots.get(b).x - spot.x, spots.get(b).y - spot.y))[0]);
      if (home !== undefined) {
        for (let i = 0; i < cells.length; i++) if (cells[i] === id) cells[i] = home;
        if (land.get(id).also && home !== WASTE) land.set(home, { ...land.get(home), also: [...(land.get(home).also ?? []), ...land.get(id).also] });
        gone.add(id);
        continue;
      }
      drawn.add(id);
      const r = ROOM / CELL + 1;
      const x = Math.min(w - r - 1, Math.max(r + 1, spot.x)), y = Math.min(h - r - 1, Math.max(r + 1, spot.y));
      for (let v = Math.floor(y - r); v <= y + r; v++) for (let u = Math.floor(x - r); u <= x + r; u++) {
        const i = v * w + u;
        if (Math.hypot(u + 0.5 - x, v + 0.5 - y) <= r && !drawn.has(cells[i]) && cells[i] !== WASTE) cells[i] = id;
      }
    }
  }
}

function dropTight(grid) {
  const { cells } = grid;
  for (let round = 0; round < 3; round++) {
    const { area, touching } = census(grid);
    const next = neighbours(area.keys(), touching, []);
    const to = new Map([...centres(grid)].filter(([, s]) => s.room * CELL < ROOM).map(([id]) => [id, [...next.get(id)].sort((a, b) => area.get(b) - area.get(a))[0] ?? SEA]));
    if (!to.size) return;
    for (const [id, home] of to) if (to.has(home)) to.set(id, to.get(home) === id ? SEA : to.get(home));
    for (let i = 0; i < cells.length; i++) if (to.has(cells[i])) cells[i] = to.get(cells[i]);
  }
}

export const listed = (names) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0]);

function connected(ids, next) {
  const left = new Set(ids), groups = [];
  for (const id of ids) {
    if (!left.delete(id)) continue;
    const group = [id];
    for (const a of group) for (const b of next.get(a)) if (left.delete(b)) group.push(b);
    groups.push(group);
  }
  return groups;
}

function makeBonuses(shape, land, next, byCountry, rand) {
  const { ids, spots, area } = shape;
  const keyOf = (id) => (byCountry ? land.get(id).country.part : land.get(id).country);
  const homes = new Map();
  for (const id of ids) homes.set(keyOf(id), [...(homes.get(keyOf(id)) ?? []), id]);
  const middle = (of) => ({ x: of.reduce((s, id) => s + spots.get(id).x, 0) / of.length, y: of.reduce((s, id) => s + spots.get(id).y, 0) / of.length });
  const apart = (a, b) => Math.hypot(middle(a).x - middle(b).x, middle(a).y - middle(b).y);
  const meet = (a, b) => a.some((id) => b.some((n) => next.get(id).has(n)));
  const joinSmall = (groups, most) => {
    for (;;) {
      const small = groups.filter((g) => g.length < 3).sort((a, b) => a.length - b.length);
      const pair = small.map((g) => [g, groups.filter((o) => o !== g && o.length + g.length <= most && meet(g, o)).sort((a, b) => a.length - b.length || apart(g, a) - apart(g, b))[0]]).find(([, o]) => o);
      if (!pair) return groups;
      pair[1].push(...pair[0]);
      groups.splice(groups.indexOf(pair[0]), 1);
    }
  };
  let groups = [...homes.values()].flatMap((of) => connected(of, next)).flatMap((of) => {
    if (of.length < 9) return [of];
    const inside = new Set(of);
    const near = new Map(of.map((id) => [id, new Set([...next.get(id)].filter((n) => inside.has(n)))]));
    return joinSmall(suggestGroups(of, near, spots, rand), 9);
  });
  const single = groups.filter((g) => g.length < 3), rest = groups.filter((g) => g.length >= 3);
  groups = [...rest, ...joinSmall(single, 7)];
  groups = joinSmall(groups, 9);

  const used = new Set();
  return groups.map((of) => {
    const count = (h) => of.filter((id) => keyOf(id) === h).length;
    const homesHere = [...new Set(of.map(keyOf))].sort((a, b) => count(b) - count(a)), home = homesHere[0];
    const largest = [...of].sort((a, b) => area.get(b) - area.get(a));
    const name = (h) => (byCountry ? h : shortName(h));
    const partOf = (h) => {
      const all = homes.get(h), here = of.filter((id) => keyOf(id) === h);
      const reach = Math.sqrt(all.reduce((s, id) => s + area.get(id), 0)) * CELL * 0.14;
      return all.length === here.length ? name(h) : `${wayFrom(middle(all), middle(here), reach)} ${name(h)}`;
    };
    const teams = new Set(of.map((id) => land.get(id).group)), parts = new Set(of.map((id) => land.get(id).country.part));
    const each = homesHere.map(partOf), together = listed(each.length > 3 ? [...each.slice(0, 2), `${each.length - 2} more`] : each), region = parts.size === 1 && !byCountry && [...parts][0];
    const wanted = homesHere.length > 1
      ? [!byCountry && together.length <= 36 && together, region, !byCountry && together]
      : [homes.get(home).length === of.length && name(home), !byCountry && teams.size === 1 && plain([...teams][0]), partOf(home)];
    const title = [...wanted, ...largest.map((id) => land.get(id).whole ?? land.get(id).name), `${name(home)} ${used.size + 1}`].find((t) => t && linkName(t) && !used.has(linkName(t)));
    used.add(linkName(title));
    return { name: title, ids: of };
  });
}

function frameOf(outline) {
  const xs = outline.map((p) => p[0]), ys = outline.map((p) => p[1]);
  const area = Math.abs(outline.reduce((s, [x, y], i) => s + x * outline[(i + 1) % outline.length][1] - y * outline[(i + 1) % outline.length][0], 0)) / 2;
  return { outline, area, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
}

const frameAll = (list) => list.reduce((b, o) => [Math.min(b[0], o.box[0]), Math.min(b[1], o.box[1]), Math.max(b[2], o.box[2]), Math.max(b[3], o.box[3])], [Infinity, Infinity, -Infinity, -Infinity]);

// Tiny regions far from everything else would shrink the rest of the map, as Okinawa does to Japan.
function farBits(outlines) {
  const total = outlines.reduce((s, o) => s + o.area, 0);
  const size = (b) => (b[2] - b[0]) * (b[3] - b[1]);
  const out = new Set();
  for (let k = 0; k < 4; k++) {
    const rest = outlines.filter((o) => !out.has(o.outline));
    const edge = frameAll(rest), now = size(edge);
    const best = rest.filter((o) => o.area < total * 0.015 && o.box.some((v, i) => v === edge[i])).map((o) => [o.outline, size(frameAll(rest.filter((r) => r !== o)))]).sort((a, b) => a[1] - b[1])[0];
    if (!best || best[1] > now * 0.8) break;
    out.add(best[0]);
  }
  return out;
}

export const countRegions = (chosen) => chosen.reduce((s, c) => s + c.regions.length, 0);

// How many times the average a territory may grow before it's split, and how small before it's joined. Evenness runs from
// 0, which keeps as many real regions as the number allows, to 100.
export function limitsFor(evenness) {
  const t = evenness / 100;
  return { large: t < 0.5 ? 1 / t : 2.5 - t, small: t / 2 };
}

export function fromBorders(borders, { codes, mode, territories = 100, evenness = 50, context = true, join = false, wastes = [], size = 1.4e6 }, rand = Math.random) {
  const wanted = new Set(codes), limits = limitsFor(evenness);
  const chosen = borders.countries.filter((c) => wanted.has(c.code));
  const project = projection(chosen);
  const flat = chosen.map((c) => c.regions.map((r) => r.rings.map(project)));
  const outlines = flat.flatMap((c) => c.map(([outline]) => outline)).filter(Boolean).map(frameOf);
  const outlying = mode === "fitted" ? farBits(outlines) : new Set();
  const box = frameAll(outlines.filter((o) => !outlying.has(o.outline)));
  const wide = box[2] - box[0], high = box[3] - box[1], ratio = Math.min(2.2, Math.max(0.6, wide / high));
  const side = (v, most) => 2 * Math.round(Math.min(most, v) / 2);
  const width = side(Math.sqrt(size * ratio), 3500), height = side(Math.sqrt(size / ratio), 2500);
  const scale = Math.min((width * 0.9) / wide, (height * 0.88) / high) / CELL;
  const left = width / CELL / 2 - ((box[0] + box[2]) / 2) * scale, top = height / CELL / 2 - ((box[1] + box[3]) / 2) * scale;
  const place = (rings) => rings.filter(Boolean).map((ring) => ring.map(([x, y]) => [x * scale + left, y * scale + top]));

  const grid = createGrid(width, height);
  const { cells } = grid;
  if (context) for (const c of borders.countries) if (!wanted.has(c.code)) for (const r of c.regions) fillRings(grid, place(r.rings.map(project)), LAND);
  const land = new Map();
  chosen.forEach((country, k) => country.regions.forEach((r, j) => {
    if (mode !== "countries" || !j) land.set(land.size + 1, { name: mode === "countries" ? shortName(country) : r.name, group: r.group, country });
    fillRings(grid, place(flat[k][j]), outlying.has(flat[k][j][0]) ? LAND : land.size);
  }));
  const water = { ...grid, cells: new Uint16Array(cells.length) };
  for (const ring of borders.lakes) fillRings(water, place([project(ring)]), 1);
  const areas = wastes.map(({ index, pass }) => ({ name: borders.wastes[index].name, pass, outlines: borders.wastes[index].outlines.map(project).filter(Boolean).map((ring) => place([ring])[0]) }));
  return { width, height, ...finish(grid, land, { water, areas, mode, territories, limits, join }, rand), title: titleOf(chosen) };
}

// A world from azgaar.js, already drawn on a grid of the map's size.
export function fromWorld({ width, height, countries, regions, cells, ranges, title, nameless = false }, { territories = 100, evenness = 50, mountains = "land" }, rand = Math.random) {
  const grid = createGrid(width, height), water = createGrid(width, height);
  grid.cells = decode(cells, grid.cells.length);
  grid.cells.forEach((v, i) => v === LAKE && ((water.cells[i] = 1), (grid.cells[i] = LAND)));
  const homes = countries.map((name) => ({ name }));
  const land = new Map(regions.map(([name, country], k) => [k + 1, { name, country: homes[country] }]));
  const areas = mountains === "land" ? [] : rangeAreas(grid, land, decode(ranges, grid.cells.length), mountains === "pass");
  const made = finish(grid, land, { water, areas, mode: "fitted", territories, limits: limitsFor(evenness), mend: true }, rand);
  if (nameless) Object.assign(made, { names: {}, bonuses: made.bonuses.map(({ ids }, k) => ({ name: `Bonus ${k + 1}`, ids })) });
  return { width, height, ...made, title };
}

function rangeAreas({ cells }, land, marks, pass) {
  const areas = [], most = [];
  marks.forEach((k, i) => {
    if (!k) return;
    areas[k - 1] ??= { pass, mask: new Uint16Array(cells.length) };
    areas[k - 1].mask[i] = 1;
    if (isTerritory(cells[i])) (most[k - 1] ??= new Map()).set(cells[i], (most[k - 1].get(cells[i]) ?? 0) + 1);
  });
  return areas.flatMap((a, k) => (most[k] ? [{ ...a, name: `the mountains in ${land.get([...most[k]].sort((p, q) => q[1] - p[1])[0][0]).country.name}` }] : []));
}

function finish(grid, land, { water, areas, mode, territories, limits, join = false, mend = false }, rand) {
  const { cells } = grid;
  const count = cells.reduce((s, v) => s + (isTerritory(v) ? 1 : 0), 0);
  const typical = count / (mode === "fitted" ? territories : land.size);
  const lakes = new Uint8Array(cells.length);
  for (const { value, cells: patch } of patches(water).list) if (value && patch.length > Math.max(60, typical * 0.15)) for (const i of patch) if (cells[i] !== SEA) (cells[i] = SEA), (lakes[i] = 1);

  let walls = null;
  if (areas.length) {
    const before = new Map();
    for (const v of cells) if (isTerritory(v)) before.set(land.get(v).country, (before.get(land.get(v).country) ?? 0) + 1);
    walls = raiseWalls(grid, areas, typical, rand);
    settleSides(grid, land, before, typical);
  }

  tidy(grid, mode === "regions" ? 12 : Math.max(12, typical * 0.06), Math.min(400, typical * 0.4), lakes);
  if (mend) mendSplits(grid, land);
  if (mode === "fitted") joinRegions(grid, land, territories, limits);
  if (mode !== "regions") {
    for (let round = 0; round < 5; round++) {
      if (mode === "fitted") splitLargest(grid, land, territories, rand);
      if (join && !round) joinCountries(grid, land, typical, mode === "fitted" ? territories : Infinity, limits.large);
      if (mend) mendSplits(grid, land);
      makeRoom(grid, land);
      if (mode !== "fitted" || census(grid).area.size >= territories) break;
    }
    tidy(grid, 12, 12, lakes);
    widenContacts(grid);
    if (mend) mendSplits(grid, land);
    dropTight(grid);
    if (mend) mendSplits(grid, land);
  }
  nameParts(grid, land);

  const order = new Map(), byNumber = new Map();
  for (let i = 0; i < cells.length; i++) if (isTerritory(cells[i])) {
    if (!order.has(cells[i])) order.set(cells[i], order.size + 1), byNumber.set(order.size, land.get(cells[i]));
    cells[i] = order.get(cells[i]);
  }
  const shape = measure({ grid });
  const passes = walls ? findPasses(grid, shape, walls, areas) : [];
  const links = waterLinks(grid, shape, passes);
  const noPass = walls ? withoutPass(grid, shape, walls, areas, links) : [];
  const next = neighbours(shape.ids, shape.touching, links.slice(passes.length));
  const names = {}, taken = new Set(), homes = new Set([...land.values()].map((l) => l.country));
  const often = new Map();
  for (const { name } of byNumber.values()) often.set(name.toLowerCase(), (often.get(name.toLowerCase()) ?? 0) + 1);
  for (const [id, { name, country, also = [] }] of byNumber) {
    const own = often.get(name.toLowerCase()) > 1 && homes.size > 1 ? `${name} (${shortName(country)})` : name;
    const all = [own, ...new Set(also)];
    const full = listed(all.length > 4 ? [...all.slice(0, 3), `${all.length - 3} more`] : all);
    let title = full;
    for (let k = 2; taken.has(title.toLowerCase()); k++) title = `${full} ${k}`;
    taken.add(title.toLowerCase());
    names[id] = title;
  }
  const bonuses = makeBonuses(shape, byNumber, next, mode === "countries", rand);
  return { cells, count: shape.ids.length, names, links, noPass, bonuses };
}

function titleOf(chosen) {
  const parts = [...new Set(chosen.map((c) => c.part))], continents = [...new Set(chosen.map((c) => c.continent).filter(Boolean))];
  if (chosen.length < 4) return listed(chosen.map(shortName));
  return parts.length === 1 ? parts[0] : continents.length < 3 ? listed(continents.length ? continents : parts.slice(0, 2)) : "World";
}
