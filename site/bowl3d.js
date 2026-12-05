/* Story section: the butter-chicken bowl as a real 3D object.
   The bowl is a 256×256 mesh lifted by a depth map made from the photo (Depth Anything V2), so the rim, the sunken curry and the
   chicken have true relief and catch real light. Whole spices float round it. Scroll turns the bowl and swings the camera from
   overhead down to the table; the mouse nudges it. Renders only while the section is on screen. Falls back to the still photo. */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const host = document.getElementById("bowl3d");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const phone = matchMedia("(max-width: 900px)").matches;

const loadImg = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

async function start() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);

  const key = new THREE.DirectionalLight(0xfff1dc, 2.2);
  key.position.set(-2.2, 4, 1.6); key.castShadow = true;
  key.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 0.5, far: 10 });
  key.shadow.radius = 6; key.shadow.bias = -0.0008;
  scene.add(key);

  // soft contact shadow on the (invisible) table
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShadowMaterial({ opacity: 0.22 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.002; ground.receiveShadow = true;
  scene.add(ground);

  // ---- the bowl: displaced mesh ----
  const [colorImg, depthImg] = await Promise.all([loadImg("img/bowl/color.webp"), loadImg("img/bowl/depth.png")]);
  const cv = document.createElement("canvas"); cv.width = cv.height = 256;
  const c2 = cv.getContext("2d"); c2.drawImage(depthImg, 0, 0, 256, 256);
  const dpx = c2.getImageData(0, 0, 256, 256).data;
  const SEG = phone ? 160 : 256, HEIGHT = 0.34;
  const geo = new THREE.PlaneGeometry(2, 2, SEG, SEG);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const u = uv.getX(i), v = 1 - uv.getY(i);
    const px = Math.min(255, Math.round(u * 255)), py = Math.min(255, Math.round(v * 255));
    pos.setY(i, (dpx[(py * 256 + px) * 4] / 255) * HEIGHT);
  }
  geo.computeVertexNormals();
  const tex = new THREE.Texture(colorImg); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.needsUpdate = true;
  const bowl = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, alphaTest: 0.5, alphaToCoverage: true, roughness: 0.42, metalness: 0, side: THREE.DoubleSide, envMapIntensity: 0.9 }));
  bowl.castShadow = true;
  const turn = new THREE.Group(); turn.add(bowl); scene.add(turn);

  // ---- whole spices floating round the bowl ----
  const SPICES = [
    ["chili", -1.55, 0.9, 0.45, 0.5, 30], ["anise", 1.5, 0.8, -0.6, 0.32, -20], ["cardamom", 1.2, 1.3, 0.8, 0.22, 50],
    ["cinnamon", -1.3, 1.4, -0.9, 0.46, -35], ["leaf", 1.65, 0.45, 0.75, 0.38, 15], ["anise-2", -0.6, 1.7, 1.1, 0.26, 70],
    ["chili-dry", 0.5, 1.6, -1.25, 0.4, -60], ["cardamom-2", -1.75, 0.4, -0.3, 0.2, 10],
  ];
  const spices = await Promise.all(SPICES.map(async ([name, x, y, z, s, r]) => {
    const t = new THREE.Texture(await loadImg(`img/3d/${name}.webp`)); t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true;
    const a = t.image.width / t.image.height;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(s * a, s), new THREE.MeshStandardMaterial({ map: t, alphaTest: 0.5, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 0.6 }));  // no shadow: floating cut-outs cast flat, fake-looking shadows
    m.userData = { x, y, z, r: THREE.MathUtils.degToRad(r), ph: Math.random() * 6.28 };
    scene.add(m); return m;
  }));

  // ---- size ----
  const size = () => {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  size(); new ResizeObserver(size).observe(host);

  // ---- motion: everything lerped ----
  const sec = host.closest("section");
  let mx = 0, my = 0, smx = 0, smy = 0, sp = 0, visible = true, raf = 0;
  if (matchMedia("(pointer: fine)").matches) sec.addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  const L = (a, b, k) => a + (b - a) * k;
  const look = new THREE.Vector3(0, 0.12, 0);

  const draw = (now) => {
    const t = now / 1000, r = sec.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));  // 0 entering … 1 leaving
    sp = L(sp, p, 0.08); smx = L(smx, mx, 0.06); smy = L(smy, my, 0.06);
    // camera swings from nearly overhead down towards the table as you scroll
    const elev = THREE.MathUtils.degToRad(L(74, 30, sp) - smy * 8), az = THREE.MathUtils.degToRad(-18 + smx * 14), dist = phone ? 6.6 : 5.3;
    camera.position.set(Math.sin(az) * Math.cos(elev) * dist, Math.sin(elev) * dist, Math.cos(az) * Math.cos(elev) * dist);
    camera.lookAt(look);
    turn.rotation.y = sp * Math.PI * 0.9 + (calm ? 0 : t * 0.06);
    turn.position.y = calm ? 0 : Math.sin(t * 0.8) * 0.02;
    spices.forEach((m, i) => {
      const u = m.userData, drift = calm ? 0 : Math.sin(t * 0.7 + u.ph) * 0.06;
      m.position.set(u.x, u.y + drift + (sp - 0.5) * (0.5 + i * 0.07), u.z);
      m.quaternion.copy(camera.quaternion);                 // face the camera, then a gentle tumble
      m.rotateZ(u.r + (calm ? 0 : t * 0.15 * (i % 2 ? 1 : -1)) + sp * 1.2);
      m.rotateX(Math.sin(t * 0.5 + u.ph) * 0.35);
    });
    renderer.render(scene, camera);
    if (visible && !calm) raf = requestAnimationFrame(draw);
  };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(draw); }, { rootMargin: "100px" }).observe(host);
  if (calm) { draw(0); addEventListener("scroll", () => requestAnimationFrame(draw), { passive: true }); }
  host.classList.add("is-3d");
}

if (host && !new URLSearchParams(location.search).has("nobowl")) start().catch((e) => console.warn("3D bowl unavailable, showing the photo", e));
