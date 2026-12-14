// The canvas: a fixed 1280x800 stage scaled to fit the window, sharp on high-DPI screens, with
// mouse positions mapped back to stage pixels.
import { SCREEN_W, SCREEN_H } from '../core/constants.js';

export const view = { canvas: null, ctx: null, scale: 1, ox: 0, oy: 0, dpr: 1 };

export function setupCanvas(canvas) {
  view.canvas = canvas;
  view.ctx = canvas.getContext('2d');
  resize();
  window.addEventListener('resize', resize);
  return view;
}

export function resize() {
  const c = view.canvas;
  const w = window.innerWidth;
  const h = window.innerHeight;
  view.dpr = window.devicePixelRatio || 1;
  c.width = Math.round(w * view.dpr);
  c.height = Math.round(h * view.dpr);
  view.scale = Math.min(w / SCREEN_W, h / SCREEN_H);
  view.ox = (w - SCREEN_W * view.scale) / 2;
  view.oy = (h - SCREEN_H * view.scale) / 2;
}

export function beginFrame() {
  const { ctx, dpr, scale, ox, oy } = view;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#1d140c';
  ctx.fillRect(0, 0, view.canvas.width, view.canvas.height);
  ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy);
  ctx.beginPath();
  ctx.rect(0, 0, SCREEN_W, SCREEN_H);
  ctx.clip();
  return ctx;
}

export function toStage(clientX, clientY) {
  return { x: (clientX - view.ox) / view.scale, y: (clientY - view.oy) / view.scale };
}
