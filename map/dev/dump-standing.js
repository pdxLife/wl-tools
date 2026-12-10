(() => {
  const hooks = window.UJS_Hooks;
  const holder = hooks && Object.keys(hooks).map((k) => hooks[k]).find((v) => v && typeof v === "object" && "Map" in v);
  if (!holder) {
    console.error("No war.app game with a map on this page. Open the game, wait for the map, then run this again.");
    return;
  }
  const seen = new Set();
  let nodes = 0;
  function dump(v, depth) {
    if (v === null || typeof v !== "object") return typeof v === "function" ? undefined : v;
    if (v === holder.Map) return "$map";
    if (typeof Node !== "undefined" && v instanceof Node) return "$dom";
    if (seen.has(v)) return "$seen";
    seen.add(v);
    if (++nodes > 300000) return "$cut";
    if (ArrayBuffer.isView(v)) return Array.from(v);
    if (depth <= 0) return "$depth";
    if (Array.isArray(v)) return v.slice(0, 5000).map((x) => dump(x, depth - 1));
    const out = {};
    for (const k of Object.keys(v)) {
      let x;
      try { x = v[k]; } catch { continue; }
      const d = dump(x, depth - 1);
      if (d !== undefined) out[k] = d;
    }
    return out;
  }
  const json = JSON.stringify({ page: location.pathname + location.search, when: new Date().toISOString(), game: dump(holder, 10) });
  const gameId = (location.search.match(/GameID=(\d+)/i) || [])[1] || "game";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
  a.download = `warapp-standing-${gameId}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  console.log(`Saved ${a.download} (${(json.length / 1e6).toFixed(1)} MB, ${nodes} objects).`);
})();
