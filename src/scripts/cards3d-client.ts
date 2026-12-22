import type { Stage, View, Point } from "./cards3d";

export interface CardStage { select(index: number): void; flip(): void; enter(index: number, back: boolean): void }

export async function mountCards(canvas: HTMLCanvasElement, slot: HTMLElement, onPick: (i: number) => void): Promise<CardStage> {
  const hero = canvas.parentElement!;
  const measure = (): View => {
    const b = hero.getBoundingClientRect(), s = slot.getBoundingClientRect();
    return { width: b.width, height: b.height, dpr: devicePixelRatio, x: s.left - b.left, y: s.top - b.top, w: s.width, h: s.height };
  };
  const options = { still: matchMedia("(prefers-reduced-motion: reduce)").matches, bg: getComputedStyle(hero).backgroundColor, view: measure() };

  let send: (name: keyof Stage, ...args: any[]) => void;
  const inPage = async (target: HTMLCanvasElement) => {
    const stage = await (await import("./cards3d")).createStage(target, { ...options, onPick });
    send = (name, ...args) => (stage as any)[name](...args);
  };
  if ("transferControlToOffscreen" in canvas && typeof Worker !== "undefined") {
    // Building the scene takes seconds on modest graphics chips. In a worker the page stays free.
    const spare = canvas.cloneNode() as HTMLCanvasElement;
    const worker = new Worker(new URL("./cards3d.worker.ts", import.meta.url), { type: "module" });
    const off = canvas.transferControlToOffscreen();
    const started = new Promise<void>((ok, no) => {
      worker.onmessage = ({ data: [name, value] }) => { if (name === "pick") onPick(value); else if (name === "ready") ok(); else no(value); };
      worker.onerror = no;
    });
    worker.postMessage(["start", off, options], [off]);
    send = (name, ...args) => worker.postMessage([name, ...args]);
    try { await started; } catch {
      worker.terminate(); canvas.replaceWith(spare); canvas = spare;
      await inPage(canvas);
    }
  } else await inPage(canvas);

  const point = (type: Point["type"]) => (e: PointerEvent) => {
    if (type === "down") canvas.setPointerCapture(e.pointerId);
    const b = canvas.getBoundingClientRect();
    send("point", {
      type, x: e.clientX, y: e.clientY, touch: e.pointerType === "touch",
      nx: ((e.clientX - b.left) / b.width) * 2 - 1, ny: 1 - ((e.clientY - b.top) / b.height) * 2,
      px: e.clientX / innerWidth - 0.5, py: e.clientY / innerHeight - 0.5,
    } satisfies Point);
  };
  canvas.addEventListener("pointerdown", point("down"));
  canvas.addEventListener("pointermove", point("move"));
  canvas.addEventListener("pointerup", point("up"));
  canvas.addEventListener("pointercancel", point("cancel"));

  let near = true, first = true;
  const show = () => send("show", near && !document.hidden);
  new IntersectionObserver(([e]) => { near = e.isIntersecting; show(); }).observe(canvas);
  document.addEventListener("visibilitychange", show);
  new ResizeObserver(() => { if (first) first = false; else send("view", measure()); }).observe(hero);
  show();

  return { select: (i) => send("select", i), flip: () => send("flip"), enter: (i, back) => send("enter", i, back) };
}
