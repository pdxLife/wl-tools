// Azgaar's page shares this site's storage, and its Reset Options clears all of it. Here it only sees its own entries.
{
  const mark = "azgaar.", real = window.localStorage;
  const own = () => Object.keys(real).filter((k) => k.startsWith(mark));
  const kept = {
    getItem: (k) => real.getItem(mark + k),
    setItem: (k, v) => real.setItem(mark + k, v),
    removeItem: (k) => real.removeItem(mark + k),
    clear: () => own().forEach((k) => real.removeItem(k)),
    key: (n) => own()[n]?.slice(mark.length) ?? null,
  };
  Object.defineProperty(window, "localStorage", {
    value: new Proxy({}, {
      get: (_, k) => (k === "length" ? own().length : typeof k === "string" ? kept[k] ?? kept.getItem(k) ?? undefined : undefined),
      set: (_, k, v) => (kept.setItem(k, v), true),
      deleteProperty: (_, k) => (kept.removeItem(k), true),
      has: (_, k) => real.getItem(mark + String(k)) !== null,
      ownKeys: () => own().map((k) => k.slice(mark.length)),
      getOwnPropertyDescriptor: (_, k) => ({ value: kept.getItem(k), enumerable: true, configurable: true, writable: true }),
    }),
  });
  window.addEventListener("map:generated", () => (window.worldMade = true));
  if (navigator.serviceWorker) navigator.serviceWorker.register = () => new Promise(() => {});
}
