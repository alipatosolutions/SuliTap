import { landed } from "./later";

/**
 * A browser prepares each kind of drawing (turning cards, shiny stamps) the first time it is shown,
 * which can stop a first visitor's scroll for half a second. This shows tiny, almost invisible copies
 * while the opening cards stand still, so that work is over before anyone scrolls.
 */
const BOX = 150;
/** Selector, pose, and whether to keep the real size (stamps are drawn differently when shrunk). */
const parts: [string, string?, boolean?][] = [
  [".story .phone"],
  [".story .flip", "perspective(700px) rotateY(48deg)"],
  [".story .staff", "rotate(6deg)"],
  ...["perlas", "gupit", "panaderia", "linis", "ganda"].map((k): [string, string, boolean] => [`#cards .stamp.k-${k}.is-on`, "", true]),
  ["#cards .wrap"],
  ["#seasons .wrap"],
  ["#wallet .wrap"],
  ["#app-screens .device"],
  ["#faq .wrap"],
];
const frames = (n: number) => new Promise<void>((done) => { const f = () => (n-- ? requestAnimationFrame(f) : done()); f(); });

landed.then(async () => {
  if (scrollY > 40 || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = document.createElement("div");
  box.ariaHidden = "true"; box.inert = true;
  box.style.cssText = `position:fixed;left:0;bottom:0;width:${BOX}px;height:${BOX}px;overflow:hidden;opacity:.004;pointer-events:none;z-index:90;contain:strict`;
  document.body.append(box);
  for (const [selector, pose = "", real] of parts) {
    const el = document.querySelector<HTMLElement>(selector);
    if (scrollY > 40) break;
    if (!el) continue;
    const w = el.offsetWidth || 84, h = el.offsetHeight || 84;
    const copy = el.cloneNode(true) as HTMLElement;
    copy.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
    copy.querySelectorAll("img").forEach((n) => { n.loading = "eager"; });
    copy.removeAttribute("id");
    copy.style.cssText += `;position:absolute;left:0;top:0;margin:0;visibility:visible;opacity:1;width:${w}px;height:${h}px;transform-origin:0 0;transform:scale(${real ? 1 : BOX / Math.max(w, h)}) ${pose}`;
    box.replaceChildren(copy);
    await frames(3);
  }
  box.remove();
});
