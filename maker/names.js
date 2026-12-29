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
