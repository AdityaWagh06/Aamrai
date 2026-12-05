/* Aamrai 3D layer: Three.js dishes + spice vortex over the page, choreographed by scroll (Lenis).
   Every section has data-scene; each scene gives every dish a pose, and scroll blends between them. */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import gsap from "gsap";
import Lenis from "lenis";

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s) => document.querySelector(s);

/* ---------- smooth scroll ---------- */
const lenis = calm ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, prevent: () => false }) // lenis 1.1.0 calls options.prevent unguarded on wheel;
window.lenis = lenis;
lenis?.stop();

/* ---------- renderer ---------- */
const canvas = $("#gl");
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
camera.position.set(0, 0, 10);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
const key = new THREE.DirectionalLight(0xfff1dc, 2.2); key.position.set(-4, 6, 6);
const rim = new THREE.DirectionalLight(0xf0c070, 1.6); rim.position.set(5, 2, -4);
scene.add(key, rim, new THREE.AmbientLight(0xffffff, 0.25));

/* ---------- assets ---------- */
const manager = new THREE.LoadingManager();
const loader = new THREE.TextureLoader(manager);
const tex = (src) => { const t = loader.load(src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
let progress = 0;
manager.onProgress = (_, done, total) => (progress = done / total);

/* ---------- dishes: photo top + ceramic body ---------- */
const dishes = SIGNATURE.map((d) => {
  const g = new THREE.Group(), spin = new THREE.Group();
  const top = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
    new THREE.MeshStandardMaterial({ map: tex(`img/3d/${d.img}.webp`), transparent: true, roughness: 0.5, metalness: 0, envMapIntensity: 0.7 }));
  top.position.z = 0.041; spin.add(top);
  if (d.side) {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.494, 0.45, 0.08, 72, 1, true),
      new THREE.MeshPhysicalMaterial({ color: d.side, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.2, metalness: d.side === 0xb8893a ? 0.75 : 0, side: THREE.DoubleSide }));
    body.rotation.x = Math.PI / 2; spin.add(body);
    const base = new THREE.Mesh(new THREE.CircleGeometry(0.45, 72), body.material); base.position.z = -0.04; base.rotation.y = Math.PI; spin.add(base);
  }
  g.add(spin); scene.add(g);
  return { g, spin, cur: { x: 0, y: -9, z: 0, rx: -1, ry: 0, s: 1 }, spinV: 0.08 + Math.random() * 0.06 };
});

/* soft gold glow behind the focus dish */
function radial(stops) {
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d");
  const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([o, col]) => gr.addColorStop(o, col));
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial([[0, "rgba(240,190,90,.55)"], [0.45, "rgba(212,150,60,.16)"], [1, "rgba(0,0,0,0)"]]), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
glow.renderOrder = -1; scene.add(glow);

/* ---------- whole spices orbiting in 3D ---------- */
const SPICE = [["chili", 0.62], ["anise", 0.22], ["leaf", 0.4], ["cardamom", 0.17], ["chili-dry", 0.56], ["anise-2", 0.2], ["cinnamon", 0.46], ["leaf", 0.32],
  ["chili-2", 0.5], ["cardamom-2", 0.15], ["anise-3", 0.2], ["cardamom", 0.14], ["chili", 0.48], ["leaf", 0.28], ["anise", 0.18], ["cinnamon", 0.36],
  ["chili-dry", 0.44], ["cardamom-2", 0.13], ["anise-2", 0.16], ["leaf", 0.24]];
const spiceTex = {};
const spices = SPICE.map(([n, sz], k) => {
  spiceTex[n] ??= tex(`img/3d/${n}.webp`);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: spiceTex[n], transparent: true, alphaTest: 0.08, side: THREE.DoubleSide, roughness: 0.6 }));
  m.scale.setScalar(sz); scene.add(m);
  return { m, sz, a: (k / SPICE.length) * Math.PI * 2, r: 1.15 + Math.random() * 0.9, h: (Math.random() - 0.5) * 1.6, w: (0.12 + Math.random() * 0.18) * (k % 3 ? 1 : -1),
    tilt: Math.random() * Math.PI, tumble: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(0.8) };
});

/* ---------- spice powder: a swirling cloud of grains ---------- */
const NP = innerWidth < 700 ? 900 : 1800;
const pGeo = new THREE.BufferGeometry(), pPos = new Float32Array(NP * 3), pCol = new Float32Array(NP * 3), pSeed = [];
const PCOL = ["#e1a62b", "#d06a24", "#a8341a", "#7b5231", "#e9c678", "#6f8a35"].map((c) => new THREE.Color(c));
for (let i = 0; i < NP; i++) {
  const c = PCOL[i % PCOL.length]; pCol.set([c.r, c.g, c.b], i * 3);
  pSeed.push({ a: Math.random() * Math.PI * 2, r: 0.7 + Math.pow(Math.random(), 0.6) * 2.6, h: (Math.random() - 0.5) * 2.2, w: 0.08 + Math.random() * 0.35 });
}
pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
const powder = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.04, vertexColors: true, transparent: true, depthWrite: false, opacity: 0.9,
  map: radial([[0, "rgba(255,255,255,1)"], [0.5, "rgba(255,255,255,.8)"], [1, "rgba(255,255,255,0)"]]) }));
scene.add(powder);

/* ---------- poses per scene ---------- */
let W = 5, H = 2.87, mob = false;
const P = (x, y, z, rx, s, ry = 0) => ({ x, y, z, rx, ry, s });
const down = (i) => P((i - 2.5) * 1.3, -H * 2.6, -2, -1.3, 1.2);
const up = (i) => P((i - 2.5) * 1.6, H * 2.7, -3, -1.5, 1.2);
let ringRot = 0;
const ring = (i) => {
  const a = i * (Math.PI / 3) - ringRot, R = mob ? 1.9 : 3.1, cx = mob ? 0 : W * 0.3, cz = -2.2;
  const f = (Math.cos(a) + 1) / 2; // 1 = front
  return P(cx + Math.sin(a) * R, (mob ? H * 0.12 : -0.15) - Math.cos(a) * 0.35, cz + Math.cos(a) * R, -1.05 + f * 0.25, (mob ? 0.95 : 1.15) + f * f * (mob ? 0.95 : 1.55));
};
const SCENES = {
  hero: (i) => mob
    ? [P(0, H * 0.32, 0, -0.75, Math.min(W * 1.25, 3.2)), P(W * 1.0, H * 0.95, -3, -1, 2), down(2), down(3), down(4), P(-W * 1.05, H * 0.1, -3, -1, 1.8)][i]
    : [P(W * 0.4, -0.1, 0.2, -0.95, 3.3), P(W * 0.98, H * 0.82, -3.5, -1.05, 2.6), down(2), down(3), P(W * 0.04, -H * 1.02, -2.6, -1.1, 1.9), down(5)][i],
  name: (i) => i === 0 ? (mob ? P(0, H * 0.5, 0, -0.55, Math.min(W * 1.05, 2.8)) : P(-W * 0.48, 0, 0.6, -0.5, 2.9, 0.15)) : i === 4 ? (mob ? down(4) : P(-W * 0.85, -H * 0.88, -2.5, -0.8, 1.4)) : down(i),
  sig: ring,
  chef: up, room: up,
  sunday: (i) => i === 1 ? (mob ? P(0, H * 0.48, 0, -0.75, Math.min(W * 1.1, 3)) : P(-W * 0.45, -0.1, 0.5, -0.85, 3.2)) : i === 4 ? (mob ? P(W * 0.8, H * 0.1, -2, -0.9, 1.2) : P(-W * 0.88, -H * 0.8, -1.8, -0.8, 1.4)) : up(i),
  menu: down, words: down, events: down, visit: down,
};
// where the spices swirl, how wide, how visible
const SPICES = {
  hero: () => ({ ...pick(SCENES.hero(0)), r: 1.05, o: 1 }),
  name: () => ({ ...pick(SCENES.name(0)), r: 0.95, o: 1 }),
  sig: () => ({ x: mob ? 0 : W * 0.3, y: 0, z: -1.4, sc: 3, r: 1.9, o: 0.85 }),
  chef: () => ({ x: 0, y: H * 2, z: -3, sc: 3, r: 2, o: 0 }), room: () => ({ x: 0, y: H * 2, z: -3, sc: 3, r: 2, o: 0 }),
  sunday: () => ({ ...pick(SCENES.sunday(1)), r: 1, o: 1 }),
  menu: () => ({ x: 0, y: -H * 2, z: -2, sc: 3, r: 1, o: 0 }), words: () => ({ x: 0, y: -H * 2, z: -2, sc: 3, r: 1, o: 0 }),
  events: () => ({ x: 0, y: -H * 2, z: -2, sc: 3, r: 1, o: 0 }), visit: () => ({ x: 0, y: -H * 2, z: -2, sc: 3, r: 1, o: 0 }),
};
function pick(p) { return { x: p.x, y: p.y, z: p.z, sc: p.s }; }

/* scroll anchors: the scroll position at which each scene is fully in place */
let anchors = [], sigRange = [0, 1];
function measure() {
  W = H * camera.aspect; mob = camera.aspect < 0.9;
  anchors = [];
  document.querySelectorAll("[data-scene]").forEach((el) => {
    const top = el.getBoundingClientRect().top + scrollY, h = el.offsetHeight, name = el.dataset.scene;
    if (name === "hero") anchors.push({ s: 0, name });
    else if (name === "sig") { sigRange = [top, top + h - innerHeight]; anchors.push({ s: top, name }, { s: top + h - innerHeight, name }); }
    else anchors.push({ s: top + Math.min(h, innerHeight) / 2 - innerHeight / 2, name });
  });
}
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mix = (a, b, t) => { const o = {}; for (const k in a) o[k] = a[k] + (b[k] - a[k]) * t; return o; };
function blend(y, table, i) {
  let k = anchors.length - 1;
  for (let j = 0; j < anchors.length - 1; j++) if (y < anchors[j + 1].s) { k = j; break; }
  const A = anchors[k], B = anchors[Math.min(k + 1, anchors.length - 1)];
  const t = B === A ? 0 : ease(Math.min(1, Math.max(0, (y - A.s) / (B.s - A.s))));
  return mix(table[A.name](i), table[B.name](i), t);
}

/* ---------- resize ---------- */
function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  measure();
}
addEventListener("resize", resize);
new ResizeObserver(() => measure()).observe(document.body);
resize();

/* ---------- pointer ---------- */
const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
addEventListener("pointermove", (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; });

/* ---------- intro state (tweened by gsap) ---------- */
const intro = { drop: calm ? 0 : 1, burst: calm ? 1 : 0, swirl: 0 };

/* ---------- loop ---------- */
const clock = new THREE.Clock();
let time = 0, sigIdx = -1;
const damp = (a, b, l, dt) => a + (b - a) * (1 - Math.exp(-l * dt));
function frame(now) {
  lenis?.raf(now);
  const dt = Math.min(clock.getDelta(), 0.05); time += dt;
  const y = scrollY;

  // carousel: scroll inside the pinned section turns the ring, resting on each dish
  const sp = Math.min(1, Math.max(0, (y - sigRange[0]) / (sigRange[1] - sigRange[0] || 1)));
  const f = sp * (SIGNATURE.length - 1), base = Math.floor(f), fr = f - base;
  const rest = base + Math.min(1, Math.max(0, (fr - 0.25) / 0.5)) ** 2 * (3 - 2 * Math.min(1, Math.max(0, (fr - 0.25) / 0.5)));
  ringRot = rest * (Math.PI / 3);
  const idx = Math.min(SIGNATURE.length - 1, Math.round(f));
  if (y > sigRange[0] - innerHeight && y < sigRange[1] + innerHeight) window.setSig?.(idx, sp);

  mouse.sx = damp(mouse.sx, mouse.x, 3, dt); mouse.sy = damp(mouse.sy, mouse.y, 3, dt);
  camera.position.x = mouse.sx * 0.5; camera.position.y = -mouse.sy * 0.3; camera.lookAt(0, 0, 0);

  let anyVisible = false;
  dishes.forEach((d, i) => {
    const p = blend(y, SCENES, i), c = d.cur, L = 5.5;
    for (const k in p) c[k] = damp(c[k], p[k], L, dt);
    const drop = i === 0 ? intro.drop : 0;
    d.g.position.set(c.x, c.y + drop * 5, c.z);
    d.g.rotation.set(c.rx - drop * 0.8 + mouse.sy * 0.12, c.ry + mouse.sx * 0.18, 0);
    d.g.scale.setScalar(c.s * (1 - drop * 0.35));
    d.spin.rotation.z += dt * d.spinV + drop * dt * 6;
    d.g.position.y += Math.sin(time * 0.9 + i) * 0.04;
    d.g.visible = Math.abs(c.y) < H * 2.3;
    anyVisible ||= d.g.visible;
  });

  const sp3 = blend(y, SPICES, 0);
  const cx = sp3.x, cy = sp3.y, cz = sp3.z, R = sp3.r * (sp3.sc ? sp3.sc / 3 + 0.25 : 1) * intro.burst, vis = sp3.o * Math.min(1, intro.burst * 1.4);
  glow.position.set(cx, cy, cz - 0.6); glow.scale.setScalar((sp3.sc || 3) * 1.9); glow.material.opacity = vis * 0.9;
  const sw = intro.swirl;
  spices.forEach((s) => {
    const a = s.a + time * s.w + sw * 4, r = s.r * R;
    s.m.position.set(cx + Math.cos(a) * r, cy + s.h * R * 0.55 + Math.sin(a) * r * 0.32, cz + Math.sin(a) * r * 0.8);
    s.m.rotation.set(Math.sin(time * s.tumble.x + s.tilt) * 0.55, Math.sin(time * s.tumble.y + s.a) * 0.55, s.tilt + time * s.tumble.z);
    s.m.scale.setScalar(s.sz * Math.max(0.001, vis));
    s.m.visible = vis > 0.02;
  });
  for (let i = 0; i < NP; i++) {
    const q = pSeed[i], a = q.a + time * q.w + sw * 6, r = q.r * R * 0.85;
    pPos[i * 3] = cx + Math.cos(a) * r; pPos[i * 3 + 1] = cy + q.h * R * 0.6 + Math.sin(a * 2) * 0.08; pPos[i * 3 + 2] = cz + Math.sin(a) * r * 0.75;
  }
  pGeo.attributes.position.needsUpdate = true;
  powder.material.opacity = 0.85 * vis; powder.visible = vis > 0.02;

  canvas.style.visibility = anyVisible || vis > 0.02 ? "visible" : "hidden";
  if (canvas.style.visibility === "visible") renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------- loader -> intro ---------- */
const num = $("#ldNum"), bar = $("#ldBar"), shown = { v: 0 };
const tick = gsap.to(shown, { v: 100, duration: 2.2, ease: "power2.inOut", paused: false,
  onUpdate() { const v = Math.min(shown.v, 15 + progress * 85); num.textContent = Math.round(v); bar.style.width = v + "%"; } });
manager.onLoad = () => { measure(); const wait = () => (shown.v >= 99 ? go() : requestAnimationFrame(wait)); wait(); };
function go() {
  num.textContent = 100; bar.style.width = "100%";
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.to("#loader", { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" })
    .add(() => { document.body.classList.remove("is-loading"); $("#loader").remove(); lenis?.start(); }, "-=0.3")
    .to(intro, { drop: 0, duration: 1.9, ease: "expo.out" }, "-=0.55")
    .to(intro, { burst: 1, duration: 2.4, ease: "elastic.out(1, 0.6)" }, "-=1.35")
    .fromTo(intro, { swirl: 1.4 }, { swirl: 0, duration: 3, ease: "expo.out" }, "<")
    .to(".hero__h .w", { y: 0, duration: 1.4, stagger: 0.07 }, "-=3")
    .to(".rise", { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, "-=1.1");
}
if (calm) { tick.progress(1); }
window.__sceneReady = true;
