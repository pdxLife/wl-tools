(() => {
  const hooks = window.UJS_Hooks;
  if (!hooks) {
    console.error("No UJS_Hooks on this page. Open a war.app game with the map showing, then run this again.");
    return;
  }
  const holder = Object.keys(hooks).map((k) => [k, hooks[k]]).find(([, v]) => v && typeof v === "object" && "Map" in v);
  if (!holder) {
    console.error("Found UJS_Hooks but no game with a map in it. Wait until the map has loaded, then run this again.");
    return;
  }

  const MAX_ITEMS = 5000, MAX_NUMS = 500000, MAX_NODES = 600000;
  const seen = new Map();
  const classes = new Map();
  let nodes = 0;

  function className(v) {
    const c = v.constructor;
    return (c && (c.$$fullname || c.$$name || c.name)) || "";
  }

  function noteClass(v) {
    const name = className(v);
    if (classes.has(name) || classes.size >= 80) return;
    const methods = {};
    let proto = Object.getPrototypeOf(v);
    for (let level = 0; proto && proto !== Object.prototype && level < 3; level++, proto = Object.getPrototypeOf(proto)) {
      for (const k of Object.getOwnPropertyNames(proto)) {
        if (k === "constructor" || k in methods) continue;
        const d = Object.getOwnPropertyDescriptor(proto, k);
        const fn = d && (d.value || d.get);
        if (typeof fn === "function") methods[k] = String(fn).slice(0, 600);
      }
    }
    classes.set(name, methods);
  }

  function dump(v, path, depth, trackClasses) {
    if (v === null || typeof v === "boolean" || typeof v === "number") return v;
    if (typeof v === "string") return v.length > 2000 ? v.slice(0, 2000) + "…" : v;
    if (typeof v === "bigint") return String(v);
    if (typeof v !== "object") return undefined;
    if (v === window) return "$window";
    if (typeof Node !== "undefined" && v instanceof Node) return "$dom:" + v.nodeName;
    if (seen.has(v)) return "$ref:" + seen.get(v);
    seen.set(v, path);
    if (++nodes > MAX_NODES) return "$cut";
    if (ArrayBuffer.isView(v)) return { $typed: v.constructor.name, data: Array.from(v).slice(0, MAX_NUMS) };
    if (depth <= 0) return "$depth";
    if (Array.isArray(v)) {
      if (v.length && v.every((x) => typeof x === "number")) return v.slice(0, MAX_NUMS);
      return v.slice(0, MAX_ITEMS).map((x, i) => dump(x, `${path}[${i}]`, depth - 1, trackClasses));
    }
    if (v instanceof Map) return { $map: [...v].slice(0, MAX_ITEMS).map(([k, x], i) => [dump(k, `${path}<k${i}>`, depth - 1, trackClasses), dump(x, `${path}<${i}>`, depth - 1, trackClasses)]) };
    if (trackClasses) noteClass(v);
    const out = { $c: className(v) };
    for (const k of Object.keys(v)) {
      let x;
      try { x = v[k]; } catch { continue; }
      const d = dump(x, `${path}.${k}`, depth - 1, trackClasses);
      if (d !== undefined) out[k] = d;
    }
    return out;
  }

  const [holderKey, game] = holder;
  const map = dump(game.Map, `hooks.${holderKey}.Map`, 12, true);
  const rest = dump(hooks, "hooks", 6, false);

  const report = {
    page: location.pathname + location.search,
    when: new Date().toISOString(),
    hooksKeys: Object.keys(hooks),
    gameKey: holderKey,
    gameKeys: Object.keys(game),
    map,
    classes: Object.fromEntries(classes),
    hooks: rest,
    resources: performance.getEntriesByType("resource").map((e) => e.name).filter((u) => !u.startsWith("data:")).slice(0, 800),
    canvases: [...document.querySelectorAll("canvas")].map((c) => ({ id: c.id, w: c.width, h: c.height })),
    svgs: document.querySelectorAll("svg path").length,
    nodes,
  };

  const json = JSON.stringify(report);
  const gameId = (location.search.match(/GameID=(\d+)/i) || [])[1] || "game";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
  a.download = `warapp-map-${gameId}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  console.log(`Saved ${a.download} (${(json.length / 1e6).toFixed(1)} MB, ${nodes} objects, ${classes.size} classes).`);
})();
