/** Runs once the element is within a screen or so of the viewport. */
export function whenNear(el: Element, run: () => void, margin = "900px") {
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    io.disconnect();
    run();
  }, { rootMargin: `${margin} 0px` });
  io.observe(el);
}

/** Settles when the opening card animation has landed (at once on pages without it). */
export const landed = Promise.resolve((document.getElementById("top") as any)?.fanned);

/** Runs when the browser is free after load and the opening has finished, or at once if the visitor starts scrolling. */
export function whenIdle(run: () => void) {
  let done = false;
  const go = () => { if (done) return; done = true; events.forEach((e) => removeEventListener(e, go)); run(); };
  const events = ["wheel", "pointerdown", "touchstart", "keydown"] as const;
  if (scrollY > 40 || location.hash) return go();
  events.forEach((e) => addEventListener(e, go, { passive: true }));
  const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(go, { timeout: 2500 }) : setTimeout(go, 400));
  const settled = () => landed.then(idle);
  if (document.readyState === "complete") settled();
  else addEventListener("load", settled, { once: true });
}
