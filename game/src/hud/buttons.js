// Clickable regions for the current frame: screens and HUD register them as they draw, and the
// mouse handler asks which one is under the pointer.
let regions = [];

export function clearButtons() {
  regions = [];
}

export function addButton(id, x, y, w, h, onClick, data = null) {
  regions.push({ id, x, y, w, h, onClick, data });
}

export function buttonAt(mx, my) {
  for (let i = regions.length - 1; i >= 0; i--) {
    const r = regions[i];
    if (mx >= r.x && my >= r.y && mx < r.x + r.w && my < r.y + r.h) return r;
  }
  return null;
}
