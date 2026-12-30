// Reads the reply of war.app's GetMapDetails service, following warlight.shared.MapDetails in war.app's ujs.js.
export function readDetails(hex) {
  const b = Buffer.from(hex.trim(), "hex");
  for (let start = 0; start < 200; start++) {
    try {
      const r = reader(b, start);
      const details = mapDetails(r);
      if (r.at === b.length && details.territories.length) return details;
    } catch {}
  }
  throw new Error("no map details in this reply");
}

function reader(b, at) {
  const r = {
    at,
    need(n) {
      if (r.at + n > b.length) throw new Error("past the end");
      const i = r.at;
      r.at += n;
      return i;
    },
    byte: () => b[r.need(1)],
    flag: () => r.byte() !== 0,
    int: () => b.readInt32LE(r.need(4)),
    short: () => b.readInt16LE(r.need(2)),
    double: () => b.readDoubleLE(r.need(8)),
    string() {
      if (!r.flag()) return null;
      let len = 0;
      for (let shift = 0; ; shift += 7) {
        const x = r.byte();
        len |= (x & 127) << shift;
        if (!(x & 128)) break;
      }
      return b.toString("utf8", r.need(len), r.at);
    },
    list(item) {
      const n = r.int();
      if (n === -1) return null;
      if (n < 0 || n > 1e6) throw new Error("bad count");
      return Array.from({ length: n }, item);
    },
    dict(key, value) {
      return r.list(() => [key(), value()]);
    },
    maybe: (read) => (r.flag() ? read() : null),
  };
  return r;
}

function bonus(r) {
  const value = r.int();
  const color = r.maybe(() => r.list(() => r.byte()));
  const id = r.int();
  const name = r.string();
  const territories = r.maybe(() => r.list(() => r.int())) ?? [];
  return { id, name, value, color, territories };
}

function distribution(r) {
  const kind = r.byte();
  let territories = null;
  if (kind === 0) territories = r.maybe(() => r.list(() => r.int()));
  else if (kind === 1) {
    r.maybe(() => r.dict(() => r.short(), () => r.string()));
    r.maybe(() => r.dict(() => r.int(), () => r.short()));
  } else throw new Error("distribution kind " + kind);
  const description = r.string();
  const id = r.int();
  const name = r.string();
  return { id, name, description, scenario: kind === 1, territories };
}

function family(r) {
  r.int();
  r.double();
  r.double();
  r.maybe(() => r.double());
  r.string();
  const id = r.int();
  r.flag();
  r.double();
  const name = r.string();
  r.string();
  r.int();
  r.maybe(() => r.list(() => r.string()));
  r.int();
  return { id, name };
}

function territory(r) {
  const next = r.maybe(() => r.dict(() => r.int(), () => r.maybe(() => (r.int(), r.byte())))) ?? [];
  const id = r.int();
  const x = r.double();
  const y = r.double();
  const name = r.string();
  const bonuses = r.maybe(() => r.list(() => r.int())) ?? [];
  return { id, name, center: [x, y], next: next.map(([k]) => k), bonuses };
}

function mapDetails(r) {
  const bonuses = (r.maybe(() => r.dict(() => r.int(), () => r.maybe(() => bonus(r)))) ?? []).map(([, v]) => v);
  r.double();
  r.int();
  const distributions = (r.maybe(() => r.dict(() => r.int(), () => r.maybe(() => distribution(r)))) ?? []).map(([, v]) => v);
  const fam = r.maybe(() => family(r));
  r.int();
  const id = r.int();
  r.double();
  if (r.flag()) r.flag();
  r.byte();
  const territories = (r.maybe(() => r.dict(() => r.int(), () => r.maybe(() => territory(r)))) ?? []).map(([, v]) => v);
  r.int();
  r.string();
  const revision = r.int();
  return { id, family: fam, revision, bonuses, distributions, territories };
}
