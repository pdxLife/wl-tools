const STYLES = [
  { start: "Varn Skal Hjor Tor Brek Ulf Grim Sten Frey Hald Rund Eld Vik Nor Kald Bjer Dag Myr Ost Lind", middle: "a e en er in or", end: "holm vik fjord heim gard dal borg nes mark havn lund stad" },
  { start: "Est Mar Cor Val Lun Ser Tar Vel Pal Mir Cal Dor Al Bel Ter Fior Ron Sal Lor Cam", middle: "a e i an ar el en or", end: "ira ona ella essa ano enza ico ia ola etta oria una" },
  { start: "Ash Thorn Wick Black Stone Oak Mill Raven Elder Fern Hart Wolf Winter Alder Briar Marsh Copper Heather High Lang", middle: "", end: "ford bury ton wood mere ley combe field gate moor well stow bridge brook" },
  { start: "Zar Kor Dra Bel Vos Rad Mir Tar Pol Stav Gor Lub Bran Kras Vel Dor Zel Bor Tur Hor", middle: "a e i o en ov", end: "grad ov ice nik sk ava ina itsa ovo etz any um" },
  { start: "Kah Sha Az Tam Zir Qar Nah Bas Dar Fay Jal Sam Mar Hal Rah Kes Suz Ush Nim Tab", middle: "a i u ar ir an", end: "ad abad ira esh oud ran dar im azar iya un ar" },
].map((s) => Object.fromEntries(Object.entries(s).map(([k, v]) => [k, v.split(" ")])));

export const STYLE_COUNT = STYLES.length;

const UNFIT = /(.)\1\1|[^aeiouy]{5}|[aeiou]{3}|fuck|shit|cunt|nig|rape|nazi|cum|anal|anus|cock|dick|slut|fag|arse|penis|porn|sex|isis|jihad|turd|puta|merd/i;

export function namer(rand, taken = []) {
  const used = new Set([...taken].map((n) => n.toLowerCase()));
  const pick = (list) => list[Math.floor(rand() * list.length)];
  return (style) => {
    for (let tries = 0; ; tries++) {
      const { start, middle, end } = STYLES[tries < 60 ? style : Math.floor(rand() * STYLES.length)];
      const name = pick(start) + (rand() < 0.35 || tries >= 60 ? pick(middle) : "") + pick(end);
      if (UNFIT.test(name) || used.has(name.toLowerCase())) continue;
      used.add(name.toLowerCase());
      return name;
    }
  };
}

const PLAIN = /^(bonus|territory|central|(north|south)?(east|west)?(ern)?)$/i;

// "Northern Ardia" and "Southern Ardia 2" share "Ardia". It counts when more than half of the names have it.
export function sharedName(names) {
  const counts = new Map();
  for (const n of names) {
    const base = n.trim().replace(/^(central|(north|south)?(east|west)?(ern)?)\s+/i, "").replace(/\s+\d+$/, "");
    if (base) counts.set(base, (counts.get(base) ?? 0) + 1);
  }
  const [base, count] = [...counts].sort((a, b) => b[1] - a[1])[0] ?? ["", 0];
  return count > 1 && count > names.length / 2 ? base : "";
}

// New names that sound like the ones on the map: each letter is one that follows the two before it in those names, as
// in Azgaar's generator, which does it with syllables. With too few names to learn from, they're in one of the styles above.
export function namesLike(names, count, rand) {
  const words = [...new Set(names.flatMap((n) => n.toLowerCase().match(/\p{L}{4,}/gu) ?? []))].filter((w) => !PLAIN.test(w));
  const pick = (list) => list[Math.floor(rand() * list.length)];
  const after = new Map();
  for (const w of words) [...w, "."].forEach((c, k, all) => {
    const key = `${all[k - 2] ?? "."}${all[k - 1] ?? "."}`;
    after.set(key, [...(after.get(key) ?? []), c]);
  });
  const made = [], known = [...words];
  for (let tries = 0; words.length >= 12 && made.length < count && tries < count * 400; tries++) {
    let word = "..";
    while (word.length < 14) {
      const c = pick(after.get(word.slice(-2)));
      if (c === ".") break;
      word += c;
    }
    word = word.slice(2);
    if (word.length < 5 || word.length > 10 || UNFIT.test(word) || known.some((w) => w.startsWith(word) || word.startsWith(w))) continue;
    known.push(word);
    made.push(word[0].toUpperCase() + word.slice(1));
  }
  const invent = namer(rand, [...names, ...made]), style = Math.floor(rand() * STYLE_COUNT);
  while (made.length < count) made.push(invent(style));
  return made;
}

export const nameLike = (names, rand) => namesLike(names, 1, rand)[0];
