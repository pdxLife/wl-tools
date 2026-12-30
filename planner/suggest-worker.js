import { suggest } from "./suggest.js";

self.onmessage = (e) => {
  const { id, defenders, others, ...args } = e.data;
  const armies = new Map(defenders);
  const result = suggest({ ...args, others: new Set(others), defendersOf: (t) => armies.get(t) ?? 2 });
  self.postMessage({ id, result });
};
