import { createStage, type Stage } from "./cards3d";

let stage: Promise<Stage>;
self.onmessage = ({ data: [name, ...args] }: MessageEvent) => {
  if (name === "start") {
    const [canvas, options] = args;
    stage = createStage(canvas, { ...options, onPick: (i) => self.postMessage(["pick", i]) });
    stage.then(() => self.postMessage(["ready"]), (e) => self.postMessage(["failed", String(e)]));
  } else stage.then((s) => (s as any)[name](...args)).catch(() => {});
};
