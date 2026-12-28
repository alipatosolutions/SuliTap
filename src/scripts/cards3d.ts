/* The 3D cards. Has no page access, so it can run in a worker (see cards3d-client.ts). */
import * as THREE from "three";
import gsap from "gsap";
import { cards } from "../data/cards";

const W = 3.28, H = 2, R = 0.13, D = 0.03, BEVEL = 0.012;
const STEP = Math.PI / 3;
const REST = { x: 0.13, y: -0.32, z: 0.035 };

const FINISH: Record<string, THREE.MeshPhysicalMaterialParameters> = {
  kapihan: { roughness: 0.28, bumpScale: 2.4 },
  rosal: { roughness: 0.34, clearcoat: 0.6, bumpScale: 1.6 },
  gupit: { roughness: 0.58, clearcoat: 0.35, bumpScale: 1.2 },
  panaderia: { roughness: 0.42, metalness: 0.25, clearcoat: 0.5, bumpScale: 2 },
  linis: { roughness: 0.12, bumpScale: 1.4 },
  ganda: { roughness: 0.36, metalness: 0.55, clearcoat: 0.3, bumpScale: 2 },
};

function roundedRect() {
  const s = new THREE.Shape(), w = W / 2, h = H / 2;
  s.moveTo(-w + R, -h);
  s.lineTo(w - R, -h).absarc(w - R, -h + R, R, -Math.PI / 2, 0, false);
  s.lineTo(w, h - R).absarc(w - R, h - R, R, 0, Math.PI / 2, false);
  s.lineTo(-w + R, h).absarc(-w + R, h - R, R, Math.PI / 2, Math.PI, false);
  s.lineTo(-w, -h + R).absarc(-w + R, -h + R, R, Math.PI, Math.PI * 1.5, false);
  return s;
}

/** Softboxes for the card surfaces to reflect. */
function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x5a5a5a);
  const panel = (w: number, h: number, power: number, p: [number, number, number]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(power), side: THREE.DoubleSide }));
    m.position.set(...p); m.lookAt(0, 0, 0); room.add(m);
  };
  panel(9, 3, 5, [0, 8, 3]); panel(2, 9, 6, [-8, 2, 4]); panel(1.2, 9, 5, [8, 0, 3]); panel(5, 1, 3, [2, -7, 5]);
  const gen = new THREE.PMREMGenerator(renderer);
  const tex = gen.fromScene(room, 0.03).texture;
  gen.dispose();
  return tex;
}


export interface View { width: number; height: number; dpr: number; x: number; y: number; w: number; h: number }
export interface Point { type: "down" | "move" | "up" | "cancel"; x: number; y: number; nx: number; ny: number; px: number; py: number; touch: boolean }
export interface Options { still: boolean; bg: string; view: View; onPick(i: number): void }

const nextFrame = () => new Promise((r) => requestAnimationFrame(r));

async function photo(url: string) {
  const blob = await (await fetch(url)).blob();
  return createImageBitmap(blob, { imageOrientation: "flipY", premultiplyAlpha: "none", colorSpaceConversion: "none" });
}
function toTexture(image: ImageBitmap | ImageData) {
  const t = new THREE.Texture(image as any);
  t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.needsUpdate = true;
  return t;
}

export async function createStage(canvas: HTMLCanvasElement | OffscreenCanvas, { still, bg, view: firstView, onPick }: Options) {
  const photos = cards.map((c) => photo(`/app-preview/card-${c.id}.webp`));
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.debug.checkShaderErrors = false;
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  scene.environmentIntensity = 0.92;
  scene.fog = new THREE.Fog(bg, 9, 20);
  const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(-3, 4, 6); scene.add(key);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);

  const shape = roundedRect();
  const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: D, bevelEnabled: true, bevelSize: BEVEL, bevelThickness: BEVEL, bevelSegments: 3, curveSegments: 14 });
  bodyGeo.translate(0, 0, -D / 2);
  const faceGeo = new THREE.ShapeGeometry(shape, 14);
  const uv = faceGeo.attributes.uv, pos = faceGeo.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / W + 0.5, pos.getY(i) / H + 0.5);
  const z = D / 2 + BEVEL + 0.002;

  const items = cards.map((card) => {
    const c = new THREE.Color(card.back[0]).convertLinearToSRGB();
    const blank = () => toTexture(new ImageData(new Uint8ClampedArray([c.r * 255, c.g * 255, c.b * 255, 255]), 1, 1));
    const group = new THREE.Group(), turn = new THREE.Group(), first = blank();
    const front = new THREE.Mesh(faceGeo, new THREE.MeshPhysicalMaterial({ map: first, bumpMap: first, clearcoat: 0.8, clearcoatRoughness: 0.12, ...FINISH[card.id] }));
    front.position.z = z;
    const back = new THREE.Mesh(faceGeo, new THREE.MeshStandardMaterial({ map: blank(), roughness: 0.4 }));
    back.position.z = -z; back.rotation.y = Math.PI;
    turn.add(new THREE.Mesh(bodyGeo, new THREE.MeshStandardMaterial({ color: card.edge, roughness: 0.3 })), front, back);
    group.add(turn); scene.add(group);
    group.userData = { turn, front, back };
    return group;
  });

  const state = { ring: 0, drift: 0, turn: 0, px: 0, py: 0 };
  let active = 0, ringTarget = 0, settled = 0, centerX = 0, centerY = 0, view = firstView, sharpness = 1.5;

  function layout(v: View) {
    view = v;
    renderer.setPixelRatio(Math.min(v.dpr, sharpness));
    renderer.setSize(v.width, v.height, false);
    camera.aspect = v.width / v.height;
    const cardPx = Math.min(v.w * 0.9, v.h * 0.84 * (W / H));
    const visibleH = (W / cardPx) * v.height, unit = visibleH / v.height;
    camera.position.z = visibleH / 2 / Math.tan((camera.fov * Math.PI) / 360);
    camera.updateProjectionMatrix();
    centerX = (v.x + v.w / 2 - v.width / 2) * unit;
    centerY = -(v.y + v.h / 2 - v.height / 2) * unit;
    const fog = scene.fog as THREE.Fog;
    fog.near = camera.position.z + 0.6; fog.far = camera.position.z + 7.5;
  }

  function pose(time: number) {
    items.forEach((item, i) => {
      let d = i - state.ring;
      d -= Math.round(d / 6) * 6;
      const near = Math.max(0, 1 - Math.abs(d)), a = d * STEP;
      // Each card floats and sways on its own timing. Both grow from zero with `drift`.
      const live = still ? 0 : state.drift;
      const bob = Math.sin(time * 0.9 + i * 1.7) * 0.068 * live;
      const swayY = Math.sin(time * 0.62 + i * 2.3) * 0.034 * live, swayX = Math.sin(time * 0.48 + i * 1.3) * 0.018 * live;
      const swayZ = Math.sin(time * 0.54 + i * 1.9) * 0.018 * live;
      item.position.set(
        centerX + Math.sin(a) * 4.4,
        centerY + bob + (1 - near) * 0.18,
        (Math.cos(a) - 1) * 2.9,
      );
      item.userData.turn.rotation.set(REST.x + state.py * near + swayX, REST.y * near - a * 0.62 + (state.turn + state.px) * near + swayY, REST.z - d * 0.05 + swayZ);
    });
  }

  let visible = false, frame = 0, tick = 0, last = 0, slow = 0, counted = 0;
  const loop = (t: number) => {
    frame = 0;
    if (!visible) return;
    if (!still) frame = requestAnimationFrame(loop);
    // At rest the cards only drift, so half the frames are enough.
    const busy = !!drag || gsap.isTweening(state);
    if (!still && !busy && ++tick % 2) return;
    // If this device cannot keep up while cards move, draw fewer pixels.
    if (busy && last && counted < 40) {
      counted++; if (t - last > 24 && t - last < 400) slow++;
      if (counted === 40 && slow > 16 && Math.min(view.dpr, sharpness) > 1) { sharpness = 1; layout(view); }
    }
    last = busy ? t : 0;
    pose(t / 1000);
    renderer.render(scene, camera);
  };
  const wake = () => { if (!frame && visible) frame = requestAnimationFrame(loop); };

  function select(index: number) {
    if (index === active) return;
    let delta = (index - active) % 6;
    if (delta > 3) delta -= 6;
    if (delta < -3) delta += 6;
    active = index;
    ringTarget += delta;
    gsap.to(state, { ring: ringTarget, duration: still ? 0 : 1.15, ease: "power3.inOut", overwrite: "auto", onUpdate: wake });
    settle(Math.round(state.turn / (2 * Math.PI)) * 2 * Math.PI, "power2.out", 0.69);
  }
  function settle(to: number, ease = "elastic.out(1,.62)", duration = 1.3) {
    gsap.killTweensOf(state, "turn");
    settled = to;
    gsap.to(state, { turn: to, duration: still ? 0 : duration, ease, onUpdate: wake });
  }
  const flip = () => settle(settled + Math.PI);

  // Drag turns the card. A tap flips it, or picks a neighbour. A swipe on touch changes card.
  const ray = new THREE.Raycaster();
  let drag: { x: number; y: number; at: number; from: number; v: number } | null = null;
  function point(e: Point) {
    if (e.type === "down") {
      drag = { x: e.x, y: e.y, at: e.x, from: state.turn, v: 0 };
      gsap.killTweensOf(state, "turn"); wake();
    } else if (e.type === "move") {
      if (drag) {
        drag.v = e.x - drag.at; drag.at = e.x;
        state.turn = drag.from + (e.x - drag.x) * (e.touch ? 0.004 : 0.0085); wake();
      } else if (!still && !e.touch) gsap.to(state, { px: e.px * 0.42, py: e.py * 0.3, duration: 0.9, ease: "power2.out", overwrite: "auto" });
    } else if (drag) {
      const { x, y, v, from } = drag, dx = e.x - x; drag = null;
      const nearest = (turn: number) => Math.round(turn / Math.PI) * Math.PI;
      if (e.type === "cancel") return settle(nearest(from));
      if (Math.hypot(dx, e.y - y) < 6) {
        ray.setFromCamera(new THREE.Vector2(e.nx, e.ny), camera);
        const hit = ray.intersectObjects(items, true)[0];
        const i = hit ? items.findIndex((g) => g === hit.object.parent?.parent) : -1;
        if (i === active) return flip();
        settle(nearest(state.turn));
        if (i >= 0) onPick(i);
      } else if (e.touch && Math.abs(dx) > 44) { settle(nearest(from)); onPick((active + (dx < 0 ? 1 : 5)) % 6); }
      else settle(nearest(state.turn + v * 0.06));
    }
  }
  // Shaders build in parallel with the photos. Each photo then gets its own frame.
  layout(view); pose(0);
  await renderer.compileAsync(scene, camera);
  for (const n of [0, 1, 5, 2, 4, 3]) {
    const t = toTexture(await photos[n]);
    renderer.initTexture(t);
    const m = items[n].userData.front.material; m.map = t; m.bumpMap = t;
    await nextFrame();
  }
  pose(0); renderer.render(scene, camera);
  await nextFrame();

  // The backs follow quietly: nobody sees one until a card is flipped.
  (async () => {
    for (const [i, card] of cards.entries()) {
      const t = toTexture(await photo(`/app-preview/back-${card.id}.webp`));
      await nextFrame();
      renderer.initTexture(t);
      items[i].userData.back.material.map = t;
    }
    wake();
  })();

  return {
    select, flip, point,
    view(v: View) { layout(v); pose(performance.now() / 1000); renderer.render(scene, camera); },
    show(on: boolean) { visible = on; last = 0; wake(); },
    /** Takes over from the page's pictures: same card, same side, then slowly starts to drift. */
    enter(index: number, back: boolean) {
      active = ringTarget = state.ring = index;
      settled = state.turn = back ? Math.PI : 0;
      if (!still) gsap.to(state, { drift: 1, duration: 2.5, delay: 0.5, ease: "sine.inOut" });
      wake();
    },
  };
}
export type Stage = Awaited<ReturnType<typeof createStage>>;
