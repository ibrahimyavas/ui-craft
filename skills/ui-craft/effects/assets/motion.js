// Small motion helpers without dependencies. Copy only the functions you need.
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Follow a target with weight. damping 26 = no overshoot, 14 = bouncy.
export function spring(onUpdate, { from = 0, stiffness = 170, damping = 26 } = {}) {
  let x = from, v = 0, target = from, last = 0, raf = 0;
  const tick = (now) => {
    let dt = Math.min((now - last) / 1000, 0.064);
    last = now;
    for (; dt > 0; dt -= 0.008) { // small fixed steps keep it stable on slow frames
      const h = Math.min(dt, 0.008);
      v += (stiffness * (target - x) - damping * v) * h;
      x += v * h;
    }
    const done = Math.abs(target - x) < 0.01 && Math.abs(v) < 0.01;
    if (done) { x = target; v = 0; }
    raf = done ? 0 : requestAnimationFrame(tick);
    onUpdate(x);
  };
  return {
    to(value) {
      target = value;
      if (calm()) { cancelAnimationFrame(raf); raf = 0; x = value; v = 0; onUpdate(x); return; }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    },
    stop() { cancelAnimationFrame(raf); raf = 0; v = 0; },
  };
}

// Adds .in when elements enter the view. Siblings are staggered (max 8 steps).
export function reveal(selector = ".reveal", stagger = 50) {
  document.documentElement.classList.add("js");
  const seen = new Map();
  const io = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) if (isIntersecting) { target.classList.add("in"); io.unobserve(target); }
  }); // no negative rootMargin: it would keep items at the very end of the page hidden
  for (const el of document.querySelectorAll(selector)) {
    const i = seen.get(el.parentNode) ?? 0;
    seen.set(el.parentNode, i + 1);
    el.style.setProperty("--d", `${Math.min(i, 8) * stagger}ms`);
    io.observe(el);
  }
  return () => io.disconnect();
}

// Calls onUpdate(0..1) while the element crosses the screen. Returns a cleanup function.
export function scrollProgress(el, onUpdate) {
  let raf = 0;
  const measure = () => {
    raf = 0;
    const r = el.getBoundingClientRect();
    onUpdate(Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height))));
  };
  const queue = () => { raf ||= requestAnimationFrame(measure); };
  const io = new IntersectionObserver(([e]) => {
    removeEventListener("scroll", queue);
    if (e.isIntersecting) addEventListener("scroll", queue, { passive: true });
    queue();
  });
  io.observe(el);
  addEventListener("resize", queue);
  return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", queue); removeEventListener("resize", queue); };
}

// Hanging rope. Call step() once per frame, then draw points. Move points[0] to move the anchor;
// add to a point's x to push it.
export function rope({ x = 0, y = 0, count = 14, length = 12, gravity = 0.5, friction = 0.985 } = {}) {
  const points = Array.from({ length: count }, (_, i) => ({ x, y: y + i * length, px: x, py: y + i * length }));
  const step = () => {
    for (const p of points.slice(1)) {
      const vx = (p.x - p.px) * friction, vy = (p.y - p.py) * friction;
      p.px = p.x; p.py = p.y;
      p.x += vx; p.y += vy + gravity;
    }
    for (let k = 0; k < 12; k++) for (let i = 1; i < count; i++) {
      const a = points[i - 1], b = points[i];
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-6;
      const f = (d - length) / d, w = i === 1 ? 1 : 0.5; // the anchor never moves
      if (i > 1) { a.x += dx * f * 0.5; a.y += dy * f * 0.5; }
      b.x -= dx * f * w; b.y -= dy * f * w;
    }
  };
  return { points, step };
}

// Rubber banding: how far to show when pulled `over` px past the edge. Never exceeds `limit`.
export const rubber = (over, limit = 120) => Math.sign(over) * limit * (1 - 1 / ((Math.abs(over) * 0.55) / limit + 1));

// Hold a button to confirm. A short press, or a click from assistive tech, calls onShortPress
// instead: show an ordinary confirmation there.
export function holdToConfirm(button, onDone, onShortPress, ms = 1200) {
  let timer = 0, done = false;
  button.style.setProperty("--hold", `${ms}ms`);
  const cancel = () => { clearTimeout(timer); timer = 0; button.classList.remove("holding"); };
  const start = () => {
    if (timer) return;
    done = false;
    button.classList.add("holding");
    timer = setTimeout(() => { cancel(); done = true; onDone(); }, ms);
  };
  const isKey = (e) => e.key === "Enter" || e.key === " ";
  button.addEventListener("pointerdown", (e) => { if (e.button === 0) start(); });
  for (const type of ["pointerup", "pointerleave", "pointercancel", "blur"]) button.addEventListener(type, cancel);
  // Keys are handled here, because Enter would click on keydown, before any holding.
  button.addEventListener("keydown", (e) => { if (isKey(e)) { e.preventDefault(); if (!e.repeat) start(); } });
  button.addEventListener("keyup", (e) => { if (isKey(e)) { e.preventDefault(); if (timer) { cancel(); onShortPress(); } } });
  button.addEventListener("click", () => { if (!done) onShortPress(); done = false; });
}

// Keeps --l and --r on a .glide list in line with its selected tab. Call the returned function after a change.
export function glide(list) {
  const update = () => {
    const tab = list.querySelector('[aria-selected="true"], [aria-current]');
    if (!tab) return;
    list.style.setProperty("--l", `${tab.offsetLeft}px`);
    list.style.setProperty("--r", `${list.clientWidth - tab.offsetLeft - tab.offsetWidth}px`);
  };
  update();
  requestAnimationFrame(() => requestAnimationFrame(() => list.classList.add("ready"))); // no slide on first paint
  new ResizeObserver(update).observe(list);
  return update;
}

// Rolls the digits of el to a new value. Pass the text already formatted, e.g. "1.248,50".
export function roll(el, text) {
  el.classList.add("roll");
  el.setAttribute("role", "img");
  el.setAttribute("aria-label", text);
  const chars = [...text], shape = chars.map((c) => (/\d/.test(c) ? "0" : c)).join("");
  if (el.dataset.shape !== shape) { // a different length or format: rebuild
    el.dataset.shape = shape;
    el.replaceChildren(...chars.map((c) => {
      const box = document.createElement("span");
      if (!/\d/.test(c)) { box.textContent = c; box.style.whiteSpace = "pre"; return box; }
      box.className = "d";
      box.innerHTML = `<span>${[..."0123456789"].map((n) => `<i>${n}</i>`).join("")}</span>`;
      return box;
    }));
    el.offsetWidth; // start from 0
  }
  chars.forEach((c, i) => { if (/\d/.test(c)) el.children[i].firstChild.style.transform = `translateY(${c * -10}%)`; });
}
