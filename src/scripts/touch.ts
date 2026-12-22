/**
 * How things on this page answer a cursor or a finger. Everything behaves like a stamp or a card:
 * press (sinks, springs back, leaves ink), peek (a small preview), tilt (cards lean), carry (a stamp in hand).
 * Only position, size and opacity move. With reduced motion none of it runs, and every button still works.
 */
export const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
const SPRING = "cubic-bezier(.3, 1.6, .5, 1)";

/** Runs `fn` with the latest pointer position, at most once per frame. */
function onMove(area: HTMLElement, fn: (e: PointerEvent) => void) {
  let last: PointerEvent | null = null, frame = 0;
  area.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    last = e;
    frame ||= requestAnimationFrame(() => { frame = 0; if (last) fn(last); });
  }, { passive: true });
  area.addEventListener("pointerleave", () => { last = null; });
}

/** Lime ink on dark parts of the page, green on light ones. */
function inkColor(el: Element) {
  const [r, g, b] = (getComputedStyle(el).color.match(/[\d.]+/g) ?? []).map(Number);
  return r + g + b > 380 ? "#D9F99D" : "#059669";
}

/** A square ring of ink spreads from a point on the page. */
export function ink(x: number, y: number, color: string, size = 54) {
  if (still) return;
  const ring = document.createElement("i");
  ring.ariaHidden = "true";
  ring.style.cssText = `position:absolute;left:${x + scrollX - size / 2}px;top:${y + scrollY - size / 2}px;width:${size}px;height:${size}px;border:2.5px solid ${color};border-radius:26%;pointer-events:none;z-index:45`;
  document.body.append(ring);
  ring.animate([{ transform: "scale(.35) rotate(-8deg)", opacity: 0.85 }, { transform: "scale(1.5)", opacity: 0 }], { duration: 480, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = () => ring.remove();
}
export function inkOn(el: Element, size?: number) {
  const b = el.getBoundingClientRect();
  ink(b.left + b.width / 2, b.top + b.height / 2, inkColor(el), size ?? Math.max(54, b.width));
}

/** Items jump one after another. */
export function hop(items: Iterable<Element>, gap = 40, by = 7) {
  if (still) return;
  [...items].forEach((el, i) => el.animate(
    [{ translate: "0 0" }, { translate: `0 ${-by}px`, offset: 0.4 }, { translate: "0 0" }],
    { duration: 420, delay: i * gap, easing: "ease-in-out", composite: "add" },
  ));
}
/** One item lands like a stamp. */
export function land(el: Element | null | undefined, from = 1.7) {
  if (still || !el) return;
  el.animate([{ scale: from, rotate: "-14deg" }, { scale: 0.94, rotate: "0deg", offset: 0.6 }, { scale: 1, rotate: "0deg" }], { duration: 360, easing: "cubic-bezier(.5,0,.6,1)" });
}

let turn = Promise.resolve();
/** Hovering shows a preview. Phones have no hover, so there it plays once, one at a time, when it comes into view. */
export function peek(el: HTMLElement, start?: () => void) {
  if (still) return;
  if (canHover) {
    el.addEventListener("pointerenter", () => { el.classList.add("is-peek"); start?.(); });
    el.addEventListener("pointerleave", () => el.classList.remove("is-peek"));
    return;
  }
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    turn = turn.then(() => new Promise((next) => {
      el.classList.add("is-peek"); start?.();
      setTimeout(() => { el.classList.remove("is-peek"); next(); }, 1000);
    }));
  }, { rootMargin: "-35% 0px -35% 0px" });
  io.observe(el);
}

/** `target` leans toward the cursor while it is over `area`. The look is `.tilt` in global.css. */
export function tilt(area: HTMLElement, target: HTMLElement = area, max = 9) {
  if (still || !canHover) return;
  target.classList.add("tilt");
  const limit = (n: number) => Math.max(-1, Math.min(1, n));
  onMove(area, (e) => {
    if (e.buttons) return;
    const a = area.getBoundingClientRect(), t = target.getBoundingClientRect();
    const x = limit((e.clientX - t.left - t.width / 2) / (a.width / 2)), y = limit((e.clientY - t.top - t.height / 2) / (a.height / 2));
    target.classList.add("is-tilted");
    target.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
    target.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
    target.style.setProperty("--gx", `${(x * 60).toFixed(1)}%`);
  });
  area.addEventListener("pointerleave", () => requestAnimationFrame(() => {
    target.classList.remove("is-tilted");
    ["--rx", "--ry", "--gx"].forEach((v) => target.style.removeProperty(v));
  }));
}

/** Gives each item `--near`, from 0 (far) to 1 (under the cursor). */
export function near(area: HTMLElement, items: HTMLElement[], reach = 110, flat = false) {
  if (still || !canHover) return;
  let at: [number, number][] = [];
  area.addEventListener("pointerenter", () => {
    const a = area.getBoundingClientRect();
    at = items.map((el) => { const b = el.getBoundingClientRect(); return [b.left - a.left + b.width / 2, b.top - a.top + b.height / 2]; });
  });
  onMove(area, (e) => {
    const a = area.getBoundingClientRect(), x = e.clientX - a.left, y = e.clientY - a.top;
    items.forEach((el, i) => {
      if (!at[i]) return;
      const far = Math.hypot(at[i][0] - x, flat ? 0 : at[i][1] - y);
      el.style.setProperty("--near", Math.max(0, 1 - far / reach).toFixed(2));
    });
  });
  area.addEventListener("pointerleave", () => requestAnimationFrame(() => items.forEach((el) => el.style.removeProperty("--near"))));
}

/** A stamp in hand: it follows the cursor over `area`, and `press(target)` brings it down on a spot. */
export function carry(area: HTMLElement, make: () => Element | null, size = 52) {
  if (still || !canHover) return { press: (_: Element) => {} };
  let tool: HTMLElement | null = null, x = 0, y = 0, tx = 0, ty = 0, frame = 0, busy = false;
  const place = () => { if (tool) tool.style.transform = `translate3d(${x}px, ${y}px, 0)`; };
  const step = () => {
    frame = 0;
    if (!tool || busy) return;
    x += (tx - x) * 0.24; y += (ty - y) * 0.24; place();
    if (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) frame = requestAnimationFrame(step);
  };
  const drop = () => {
    const old = tool; tool = null; cancelAnimationFrame(frame); frame = 0; busy = false;
    old?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" }).finished.then(() => old.remove(), () => old.remove());
  };
  const take = () => {
    const face = make();
    if (!face) return;
    tool = document.createElement("div");
    tool.ariaHidden = "true"; tool.className = "in-hand";
    tool.style.cssText = `width:${size}px;height:${size}px;margin:${-size / 2}px`;
    tool.append(face);
    document.body.append(tool); place();
    face.animate([{ scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 300, easing: SPRING });
  };
  onMove(area, (e) => {
    tx = e.clientX + size * 0.62; ty = e.clientY + size * 0.68;
    if (busy) return;
    if (!tool) { x = tx; y = ty; take(); }
    frame ||= requestAnimationFrame(step);
  });
  area.addEventListener("pointerleave", () => { if (!busy) drop(); });
  addEventListener("scroll", () => { if (tool && !busy && !area.matches(":hover")) drop(); }, { passive: true });
  return {
    press(target: Element) {
      if (!tool || busy) return;
      busy = true;
      const b = target.getBoundingClientRect(), k = b.width / size;
      tool.animate(
        [{ transform: `translate3d(${x}px, ${y}px, 0)`, opacity: 1 }, { transform: `translate3d(${b.left + b.width / 2}px, ${b.top + b.height / 2}px, 0) scale(${k * 1.15})`, opacity: 0 }],
        { duration: 260, easing: "cubic-bezier(.4,0,.7,1)", fill: "forwards" },
      ).finished.then(drop, drop);
    },
  };
}

/** Every button on the page springs back when let go. Choices also leave ink where they were pressed. */
if (!still) document.addEventListener("click", (e) => {
  const b = (e.target as Element).closest?.<HTMLElement>("button, a.btn");
  if (!b || b.offsetWidth > 330 || b.closest("[role=switch], .deck, .rail, .screen")) return;
  b.animate([{ scale: 0.93 }, { scale: 1.04, offset: 0.45 }, { scale: 1 }], { duration: 340, easing: "ease-out" });
  if (!b.matches("[aria-pressed], .btn, .act, [data-add]") || b.closest("dialog, [popover]")) return;
  const r = b.getBoundingClientRect(), byKey = !e.detail;
  ink(byKey ? r.left + r.width / 2 : e.clientX, byKey ? r.top + r.height / 2 : e.clientY, inkColor(b.closest(".t, .owner, section, header, footer") ?? b));
});
