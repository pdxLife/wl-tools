import { trace } from "./trace.js";

const SCALE = 4;
const done = new Map();
let canvas;

export function letter(text, size) {
  const key = `${size} ${text}`;
  if (done.has(key)) return done.get(key);
  canvas ??= document.createElement("canvas");
  const font = `700 ${size * SCALE}px Arial, Helvetica, sans-serif`;
  let ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.font = font;
  const m = ctx.measureText(text);
  const left = Math.ceil(m.actualBoundingBoxLeft) + 2, up = Math.ceil(m.actualBoundingBoxAscent) + 2;
  const w = left + Math.ceil(m.actualBoundingBoxRight) + 2, h = up + Math.ceil(m.actualBoundingBoxDescent) + 2;
  canvas.width = w;
  canvas.height = h;
  ctx.font = font;
  ctx.fillText(text, left, up);
  const { data } = ctx.getImageData(0, 0, w, h);
  const cells = new Uint16Array(w * h);
  for (let i = 0; i < cells.length; i++) cells[i] = data[i * 4 + 3] > 127 ? 1 : 0;
  const rings = trace({ w, h, cells }, { cell: 1 / SCALE }).get(1);
  const out = rings ? { w: w / SCALE, h: h / SCALE, rings } : null;
  done.set(key, out);
  return out;
}
