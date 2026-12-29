import { readFileSync } from "node:fs";

const [regionFile, lakeFile, wasteFile] = process.argv.slice(2);
const read = (file) => JSON.parse(readFileSync(file, "utf8")).features;

const PLACES = {
  Europe: {
    "Northern Europe": "NOR SWE FIN DNK ISL FRO ALD EST LVA LTU",
    "British Isles": "GBR IRL IMN JEY GGY",
    "Western Europe": "FRA BEL NLD LUX MCO",
    "Central Europe": "DEU POL CZE SVK AUT CHE LIE HUN SVN",
    "Eastern Europe": "UKR BLR MDA RUS",
    "Iberia": "ESP PRT AND GIB",
    "Southern Europe": "ITA MLT SMR VAT",
    "Balkans": "HRV BIH SRB MNE KOS MKD ALB GRC BGR ROU",
  },
  Asia: {
    "Middle East": "TUR SYR LBN ISR PSX JOR IRQ CYP IRN",
    "Arabia": "SAU YEM OMN ARE QAT BHR KWT",
    "Caucasus": "GEO ARM AZE",
    "Central Asia": "KAZ UZB TKM KGZ TJK AFG MNG",
    "South Asia": "IND PAK BGD NPL BTN LKA MDV IOT",
    "East Asia": "CHN JPN KOR PRK TWN HKG MAC",
    "Indochina": "THA VNM LAO KHM MMR",
    "Malay Archipelago": "MYS IDN PHL SGP BRN TLS PGA IOA",
  },
  Africa: {
    "North Africa": "MAR DZA TUN LBY EGY SAH",
    "West Africa": "MRT SEN GMB GNB GIN SLE LBR CIV GHA TGO BEN NGA BFA MLI NER CPV",
    "Central Africa": "TCD CAF CMR GNQ GAB COG COD STP AGO",
    "East Africa": "SDN SDS ETH ERI DJI SOM KEN UGA RWA BDI TZA SYC",
    "Southern Africa": "ZAF NAM BWA ZWE ZMB MWI MOZ SWZ LSO MDG COM MUS SHN",
  },
  "North America": {
    "Northern America": "USA CAN GRL SPM BMU",
    "Central America": "MEX GTM BLZ SLV HND NIC CRI PAN CLP",
    "Caribbean": "CUB JAM HTI DOM PRI BHS TTO BRB LCA VCT GRD ATG DMA KNA AIA TCA CYM VGB VIR MSR MAF SXM BLM ABW CUW",
  },
  "South America": {
    "Andes": "COL VEN ECU PER BOL",
    "Guianas": "GUY SUR",
    "Brazil": "BRA",
    "Southern Cone": "ARG CHL URY PRY FLK",
  },
  Oceania: {
    "Australasia": "AUS NZL NFK",
    "Melanesia": "PNG SLB VUT NCL FJI",
    "Polynesia": "WSM ASM TON TUV COK NIU PYF WLF PCN KIR",
    "Micronesia": "FSM MHL PLW NRU GUM MNP",
  },
};
const placeOf = new Map(Object.entries(PLACES).flatMap(([continent, parts]) => Object.entries(parts).flatMap(([part, codes]) => codes.split(" ").map((c) => [c, [continent, part]]))));
const RECOGNISED = { CYN: "CYP", SOL: "SOM", KAB: "KAZ", USG: "CUB", KAS: "IND" };
const NAMES = {
  SRB: "Serbia", TZA: "Tanzania", BHS: "Bahamas", MKD: "North Macedonia", SWZ: "Eswatini", SDS: "South Sudan", TLS: "Timor-Leste", CZE: "Czechia",
  USA: "United States", PSX: "Palestine", HKG: "Hong Kong", MAC: "Macau", COG: "Republic of the Congo", COD: "DR Congo", GNB: "Guinea-Bissau", ALD: "Åland",
  PGA: "Spratly Islands", FSM: "Micronesia", NLD: "Netherlands", UKR: "Ukraine", CYP: "Cyprus", SOM: "Somalia", KAZ: "Kazakhstan", CUB: "Cuba", STP: "São Tomé and Príncipe",
};
// Parts of a country far from the rest of it are chosen on their own. Those with a continent join that continent.
const PARTS = {
  "Alaska": ["Alaska", "North America", "Northern America"],
  "Guyane française": ["French Guiana", "South America", "Guianas"],
  "Asia": ["Asian part", "Asia", "Siberia"],
  "La Réunion": ["Réunion", "", "Southern Africa"],
  "Mayotte": ["Mayotte", "", "Southern Africa"],
  "Martinique, Guadeloupe": ["Martinique and Guadeloupe", "", "Caribbean"],
  "Bonaire": ["Bonaire", "", "Caribbean"],
  "St. Eustatius, Saba": ["Saba and Sint Eustatius", "", "Caribbean"],
  "Canary Is.": ["Canary Islands", "", "North Africa"],
  "Hawaii": ["Hawaii", "", "Polynesia"],
};
const INNER = /^(Cordillera (Occidental|Oriental|Real|Blanca)|Punjab|Caatinga|Libyan Desert|Calabria|Hardangervidda|Vatnajökull|Saharan Atlas|Moyen Atlas|High Atlas|Tell Atlas|Trarza|Akchâr|Big Bend|Pacific Coast Ranges|Great Salt Lake Desert|Danakil Desert|Mogollon Rim|Jabal .*)$/;
const WASTE_NAMES = {
  "Appennino Ligure": "Apennines", "Ahag": "Hoggar Mountains", "Serra da Mantiquiera": "Serra da Mantiqueira", "Böhmerwald": "Bohemian Forest", "Cruach nam Miseag": "Grampian Mountains",
  "Southern Alps/Kā Tiritiri o te Moana": "Southern Alps", "Columbia Kootenay Mountain": "Columbia Mountains", "Central Highlands": "Vietnamese Central Highlands", "Kyzyl Kum": "Kyzylkum Desert",
  "Chaine des Mongos": "Bongo Massif", "Crystal Mountain": "Crystal Mountains",
};
const FAR = 500, KM = 111.32;

const q = (v) => Math.round(v * 1e4);
const parts = (geometry) => (geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates);
const clean = (ring) => {
  const pts = ring.map(([x, y]) => [q(x), q(y)]).filter((p, i, all) => !i || p[0] !== all[i - 1][0] || p[1] !== all[i - 1][1]);
  if (pts.length > 1 && pts[0][0] === pts.at(-1)[0] && pts[0][1] === pts.at(-1)[1]) pts.pop();
  return pts;
};
const area = (ring) => {
  let sum = 0;
  ring.forEach(([x, y], i) => {
    const [u, v] = ring[(i + 1) % ring.length];
    sum += ((u - x) / 1e4) * (Math.sin((y / 1e4) * (Math.PI / 180)) + Math.sin((v / 1e4) * (Math.PI / 180)));
  });
  return Math.abs(sum) * 0.5 * (Math.PI / 180) * 6371 ** 2;
};
const km = ([x, y], [u, v]) => {
  const r = Math.PI / 1.8e6;
  const h = Math.sin(((v - y) * r) / 2) ** 2 + Math.cos(y * r) * Math.cos(v * r) * Math.sin(((u - x) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
};
const sample = (ring, n = 40) => ring.filter((_, i) => i % Math.max(1, Math.floor(ring.length / n)) === 0);
const gap = (a, b) => Math.min(...a.map((p) => Math.min(...b.map((s) => km(p, s)))));

const ukrainian = (name) => name.replaceAll("'", "").replace("Kiev", "Kyiv").replace("Odessa", "Odesa").replace("Khmelnytskyy", "Khmelnytskyi").replace("Vinnytsya", "Vinnytsia").replace("Zaporizhzhya", "Zaporizhzhia").replace("Mykolayiv", "Mykolaiv");
const beyondUrals = (r) => /Urals|Siberia|Far East/.test(r.group);

const countries = new Map();
for (const { properties: p, geometry } of read(regionFile)) {
  if (!p.name && p.adm0_a3 !== "PSX") continue;
  let code = RECOGNISED[p.adm0_a3] ?? p.adm0_a3;
  if (code === "RUS" && /^(Crimea|Sevastopol)$/.test(p.name)) code = "UKR";
  if (!placeOf.has(code)) continue;
  let polygons = parts(geometry).map((rings) => rings.map(clean).filter((r) => r.length > 2)).filter((r) => r.length).map((rings) => ({ rings, km2: area(rings[0]) }));
  polygons.sort((a, b) => b.km2 - a.km2);
  const main = sample(polygons[0].rings[0]);
  polygons = polygons.filter((s) => s.km2 > polygons[0].km2 * 0.1 || gap(main, sample(s.rings[0], 6)) < 300);
  const group = /^(ESP|GBR|FRA|ITA|SVN|USA|JPN|CHN|IND|RUS|LVA|MKD|VNM|AZE|KOS|HUN|IRL|SRB|PRT|BFA|LKA|UGA|SDN|THA)$/.test(code) ? p.region ?? "" : "";
  const name = (p.adm0_a3 === "KAS" ? "Siachen Glacier" : p.name).replace("Maga Buryatdan", "Magadan").replace(/ \[prefecture\]$/, "").replaceAll("`", "'");
  if (!countries.has(code)) countries.set(code, { name: NAMES[code] ?? p.admin, regions: [] });
  countries.get(code).regions.push({ name: code === "UKR" ? ukrainian(name) : name, group, polygons, km2: polygons.reduce((s, x) => s + x.km2, 0), sample: polygons.slice(0, 4).flatMap((s) => sample(s.rings[0], 24)) });
}

const units = [];
for (const [code, { name, regions }] of countries) {
  const clusters = [];
  if (code === "RUS") clusters.push(regions.filter((r) => !beyondUrals(r)), regions.filter(beyondUrals));
  else if (code === "MYS") clusters.push(regions);
  else for (const r of regions) {
    const near = clusters.filter((c) => c.some((s) => gap(r.sample, s.sample) < FAR));
    for (const c of near) clusters.splice(clusters.indexOf(c), 1);
    clusters.push([...near.flat(), r]);
  }
  const size = (c) => c.reduce((s, r) => s + r.km2, 0);
  if (code !== "RUS") clusters.sort((a, b) => size(b) - size(a));
  clusters.forEach((c, k) => {
    const groups = new Set(c.map((r) => r.group));
    const own = code === "RUS" ? "Asia" : c.length === 1 ? c[0].name : groups.size === 1 && c[0].group ? c[0].group : c.map((r) => r.name).join(", ");
    const [part, ...place] = k ? PARTS[own] ?? [own, "", placeOf.get(code)[1]] : ["", ...placeOf.get(code)];
    const title = k ? `${name}: ${part}` : code === "RUS" ? `${name}: European part` : name;
    units.push({ code: k ? `${code}-${k}` : code, name: title, place, km2: size(c), regions: c });
  });
}

for (const u of units) {
  const pts = u.regions.flatMap((r) => r.sample);
  const mid = pts[0];
  u.step = Math.min(2.2, Math.max(0.05, (Math.max(...pts.map((p) => km(mid, p))) * 1.4) / 1300));
}

const lakes = read(lakeFile).filter((f) => f.geometry).flatMap((f) => parts(f.geometry)).map((rings) => rings.map(clean).filter((r) => r.length > 2)).filter((rings) => rings.length && area(rings[0]) > 250);

const key = (p) => p[0] * 4e6 + p[1];
const around = new Map();
const step = new Map();
for (const u of units) for (const r of u.regions) for (const { rings } of r.polygons) for (const ring of rings) ring.forEach((p, i) => {
  const k = key(p);
  if (!around.has(k)) around.set(k, new Set());
  around.get(k).add(key(ring[(i + 1) % ring.length])).add(key(ring.at(i - 1)));
  step.set(k, Math.min(step.get(k) ?? Infinity, u.step));
});

function simplify(pts, tolerance) {
  const squeeze = Math.cos((pts[0][1] / 1e4) * (Math.PI / 180));
  const limit = (tolerance / KM) * 1e4;
  const keep = new Set([0, pts.length - 1]);
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const dx = (pts[b][0] - pts[a][0]) * squeeze, dy = pts[b][1] - pts[a][1], len = Math.hypot(dx, dy);
    let worst = 0, at = -1;
    for (let i = a + 1; i < b; i++) {
      const px = (pts[i][0] - pts[a][0]) * squeeze, py = pts[i][1] - pts[a][1];
      const t = len ? Math.min(1, Math.max(0, (px * dx + py * dy) / len ** 2)) : 0;
      const d = Math.hypot(px - t * dx, py - t * dy);
      if (d > worst) (worst = d), (at = i);
    }
    if (worst > limit) keep.add(at), stack.push([a, at], [at, b]);
  }
  return pts.filter((_, i) => keep.has(i));
}

const arcs = [], known = new Map();
function arcOf(pts, tolerance) {
  const flip = key(pts[0]) > key(pts.at(-1)) || (key(pts[0]) === key(pts.at(-1)) && key(pts[1]) > key(pts.at(-2)));
  if (flip) pts = [...pts].reverse();
  const id = `${key(pts[0])} ${key(pts[1])} ${key(pts.at(-2))} ${key(pts.at(-1))} ${pts.length}`;
  if (!known.has(id)) {
    known.set(id, arcs.length);
    if (pts[0][0] === pts.at(-1)[0] && pts[0][1] === pts.at(-1)[1]) {
      const far = pts.reduce((best, p, i) => (km(p, pts[0]) > km(pts[best], pts[0]) ? i : best), 0);
      const round = (t) => [...simplify(pts.slice(0, far + 1), t), ...simplify(pts.slice(far), t).slice(1)];
      let arc = round(tolerance);
      for (let t = tolerance / 2; arc.length < 6 && t > 0.01; t /= 2) arc = round(t);
      arcs.push(arc);
    } else arcs.push(simplify(pts, tolerance));
  }
  return flip ? ~known.get(id) : known.get(id);
}

function cut(ring) {
  const node = ring.map((p) => around.get(key(p)).size > 2);
  let first = node.indexOf(true);
  if (first < 0) first = ring.reduce((best, p, i) => (key(p) < key(ring[best]) ? i : best), 0);
  const turned = [...ring.slice(first), ...ring.slice(0, first), ring[first]];
  const out = [];
  let from = 0;
  for (let i = 1; i < turned.length; i++) {
    if (i < turned.length - 1 && around.get(key(turned[i])).size === 2) continue;
    const piece = turned.slice(from, i + 1);
    out.push(arcOf(piece, Math.min(...piece.map((p) => step.get(key(p))))));
    from = i;
  }
  return out;
}

const list = units.sort((a, b) => a.name.localeCompare(b.name, "en")).map((u) => [
  u.code, u.name, ...u.place, Math.round(u.km2),
  u.regions.sort((a, b) => a.name.localeCompare(b.name, "en")).map((r) => [
    r.name, r.group,
    r.polygons.filter((s, k) => !k || s.km2 > (u.step * 2.5) ** 2).flatMap((s) => s.rings.filter((ring, k) => !k || area(ring) > (u.step * 2.5) ** 2).map(cut)),
  ]),
]);
const lakeArcs = lakes.flatMap((rings) => rings.filter((ring) => area(ring) > 60)).map((ring) => {
  arcs.push(simplify([...ring, ring[0]], 1));
  return arcs.length - 1;
});

const wastes = new Map();
for (const { properties: p, geometry } of read(wasteFile)) {
  const kind = { "Range/mtn": "mountains", Desert: "desert" }[p.FEATURECLA], title = p.NAME_EN || p.NAME;
  if (!kind || p.REGION === "Antarctica" || p.SCALERANK > 5 || INNER.test(title)) continue;
  const name = WASTE_NAMES[title] ?? title.replace(/ (mountains|hills)$/, (w) => ` ${w[1].toUpperCase()}${w.slice(2)}`);
  const place = `${name} ${p.REGION}`;
  if (!wastes.has(place)) wastes.set(place, { name, kind, outlines: [] });
  wastes.get(place).outlines.push(...parts(geometry).map(([ring]) => clean(ring)).filter((ring) => ring.length > 2));
}
const wasteList = [...wastes.values()].map(({ name, kind, outlines }) => {
  const total = outlines.reduce((s, ring) => s + area(ring), 0);
  return [name, kind, Math.round(total), outlines.filter((ring) => area(ring) > total * 0.1)];
}).filter(([, , total]) => total > 8000).sort((a, b) => a[0].localeCompare(b[0], "en")).map(([name, kind, total, outlines]) => [name, kind, total, outlines.map((ring) => {
  arcs.push(simplify([...ring, ring[0]], Math.min(6, Math.sqrt(total) / 60)));
  return arcs.length - 1;
})]);

const bytes = [];
const put = (n) => {
  n = n < 0 ? -n * 2 - 1 : n * 2;
  while (n > 127) bytes.push((n % 128) | 128), (n = Math.floor(n / 128));
  bytes.push(n);
};
for (const arc of arcs) {
  put(arc.length);
  let x = 0, y = 0;
  for (const [u, v] of arc) put(u - x), put(v - y), ([x, y] = [u, v]);
}
console.log(`// Made by maker/dev/borders.js from Natural Earth (naturalearthdata.com), public domain. Don't edit by hand.
export const COUNTRIES = ${JSON.stringify(list).replaceAll('],["', '],\n["').replaceAll('\n["', "\n[\"")};
export const LAKES = ${JSON.stringify(lakeArcs)};
export const WASTES = ${JSON.stringify(wasteList).replaceAll('],["', '],\n["')};
export const ARCS = "${Buffer.from(bytes).toString("base64")}";`);
console.error(`${units.length} countries and parts, ${list.reduce((s, u) => s + u[5].length, 0)} regions, ${arcs.length} arcs, ${wasteList.length} wastelands, ${arcs.reduce((s, a) => s + a.length, 0)} points`);
