/* Aamrai intro (4 s, once per visit; any click, key or scroll skips it).
   Gold ground, faint rosette; eight plates rise one at a time in the middle (with the place they come from) and take their
   seats round one table; a ring draws round it, flattens into the line under the logo, a light crosses the logo, and an
   Indian arch opens into the site. window.introDone resolves when the arch starts opening, so the hero animates in behind it.
   URL helpers: ?intro (force), ?nointro, ?t=2.4 (freeze a frame). */
(function () {
  "use strict";
  const Q = new URLSearchParams(location.search);
  const html = document.documentElement;
  let release; window.introDone = new Promise((r) => (release = r));
  const seen = (() => { try { return sessionStorage.getItem("aamrai-intro"); } catch (e) { return null; } })();
  if (Q.has("nointro") || (seen && !Q.has("intro") && !Q.has("t"))) { release(); return; }
  try { sessionStorage.setItem("aamrai-intro", "1"); } catch (e) {}

  const GOLD = "#d6ad56", RING = "#8f6a22", INK = "#2a0c12";
  // shortcut: plates are the site's placeholder cut-outs plus the two real photos; swap in real cut-outs as they arrive
  const DISHES = [
    // img/intro/*: 400px copies with the shadow (and the photos' round rim) baked in, so phones never redraw a filter
    ["biryani", "Dum Biryani", "Hyderabad"],
    ["vada-pav", "Vada Pav", "Mumbai"],
    ["dal-makhani", "Dal Makhani", "Punjab"],
    ["butter-masala", "Butter Chicken", "Delhi"],
    ["veg-dragon-roll", "Dragon Roll", "Kolkata"],
    ["samosa", "Samosa", ""],
    ["naan", "Naan", ""],
    ["tikka-masala", "Tikka Masala", "Jackson, Tennessee"],
  ];
  const FIRST = 0.45, BEAT = 0.3, RISE = 0.28, FLOAT = 0.4;
  const T = { ring: [3.1, 3.5], logo: [3.5, 4.0], flat: [3.95, 4.45], drift: [3.95, 4.55], tag: [4.0, 4.4], shine: [4.45, 4.87], open: [4.9, 5.6] };
  const END = 5.6, SPEED = 1.4;  // timeline is written in 5.6 "beats"; SPEED 1.4 plays it in 4 s

  const c01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v), prog = (t, a, b) => c01((t - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k;
  const out3 = (x) => 1 - Math.pow(1 - x, 3), io3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const el = (cls, parent, tag = "div") => { const e = document.createElement(tag); e.className = cls; parent.appendChild(e); return e; };
  const box = (e, w, h) => { e._w = w; e._h = h; e.style.width = w + "px"; e.style.height = h + "px"; };
  const put = (e, x, y, s = 1, o = 1, r = 0) => {
    const w = e._w, h = e._h;
    e.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px,${(y - h / 2).toFixed(1)}px,0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(4)})`;
    e.style.opacity = o < 0.002 ? "0" : o.toFixed(3);
  };

  const root = document.createElement("div"); root.className = "ai"; root.setAttribute("aria-hidden", "true");
  const cv = el("", root, "canvas"), cx = cv.getContext("2d");
  const plates = DISHES.map(([src, name, place]) => {
    const e = el("ai__el ai__dish", root), im = el("", e, "img"); im.src = "img/intro/" + src + ".webp"; im.alt = "";
    const lb = el("ai__el ai__lb", root); lb.textContent = name;
    const pl = place ? el("ai__el ai__lb ai__place", root) : null; if (pl) pl.textContent = place;
    return { e, lb, pl, im };
  });
  const logo = el("ai__el ai__logo", root), shine = el("ai__shine", logo);
  const tag = el("ai__el ai__lb ai__tag", root); tag.textContent = "Jackson · Tennessee";
  html.classList.add("ai-on");
  (document.body ? Promise.resolve() : new Promise((r) => addEventListener("DOMContentLoaded", r))).then(() => document.body.prepend(root));

  let W, H, dpr, R, D, S, ringR;
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const m = Math.min(W, H), port = W < H;
    R = port ? Math.min(W * 0.36, H * 0.3) : m * 0.36;   // table radius (seat centres)
    D = port ? W * 0.46 : m * 0.3;                         // plate size while it rises in the middle
    S = port ? W * 0.2 : m * 0.135;                        // plate size in its seat
    ringR = R - S * 0.95;
    const lw = Math.min(300, W * 0.62);
    plates.forEach((p) => { box(p.e, D, D); box(p.lb, 160, 14); if (p.pl) box(p.pl, 280, 14); });
    box(logo, lw, lw * 336 / 432); box(tag, 360, 14);
  };
  size(); addEventListener("resize", size);
  const seat = (j) => { const a = (-90 + j * 45) * Math.PI / 180; return [W / 2 + Math.cos(a) * R, H / 2 + Math.sin(a) * R, a]; };

  // Indian (ogee) arch, cut out of the gold cover so the site shows through
  const arch = (c, top, w, h) => {
    const l = c - w / 2, r = c + w / 2, s = top + h * 0.36;
    cx.moveTo(l, top + h); cx.lineTo(l, s);
    cx.bezierCurveTo(l, top + h * 0.17, c - w * 0.3, top + h * 0.11, c - w * 0.1, top + h * 0.05);
    cx.bezierCurveTo(c - w * 0.04, top + h * 0.03, c - w * 0.01, top + h * 0.012, c, top);
    cx.bezierCurveTo(c + w * 0.01, top + h * 0.012, c + w * 0.04, top + h * 0.03, c + w * 0.1, top + h * 0.05);
    cx.bezierCurveTo(c + w * 0.3, top + h * 0.11, r, top + h * 0.17, r, s);
    cx.lineTo(r, top + h); cx.closePath();
  };

  const draw = (t) => {
    const mx = W / 2, my = H / 2, op = prog(t, T.open[0], T.open[1]);
    cx.clearRect(0, 0, W, H);
    // gold cover (with the arch hole once it opens)
    cx.beginPath(); cx.rect(0, 0, W, H);
    if (op > 0) { root.classList.add("is-open"); const k = io3(op), aw = lerp(S * 1.2, Math.max(W, H) * 1.9, k), ah = aw * 1.45; arch(mx, lerp(my - ah * 0.25, H - ah * 0.86, k), aw, ah); }
    cx.fillStyle = GOLD; cx.fill("evenodd");
    // rosette: seat circles + dots, fading as the plates arrive
    const ro = Math.min(prog(t, 0, 0.5), 1 - prog(t, 2.6, 3.3)) * 0.5;
    if (ro > 0) {
      cx.strokeStyle = RING; cx.fillStyle = RING; cx.globalAlpha = ro; cx.lineWidth = 1;
      for (let j = 0; j < 8; j++) { const [x, y] = seat(j); cx.beginPath(); cx.arc(x, y, S * 0.55, 0, 6.283); cx.stroke(); cx.beginPath(); cx.arc(x, y, 2, 0, 6.283); cx.fill(); }
      cx.beginPath(); cx.arc(mx, my, R * 0.62, 0, 6.283 * prog(t, 0, 0.9)); cx.stroke(); cx.globalAlpha = 1;
    }
    // ring round the table, then it flattens and slides into the line under the logo
    const rg = prog(t, T.ring[0], T.ring[1]), fl = io3(prog(t, T.flat[0], T.flat[1]));
    if (rg > 0 && op === 0) {
      const lw = Math.min(300, W * 0.62), ly = my + lw * 0.4;
      cx.strokeStyle = RING; cx.lineWidth = lerp(2, 1.5, fl); cx.globalAlpha = 1 - prog(t, 4.6, 4.9) * 0.6;
      cx.beginPath(); cx.ellipse(mx, lerp(my, ly, fl), lerp(ringR, lw * 0.42, fl), lerp(ringR, 0.5, fl), 0, -Math.PI / 2, -Math.PI / 2 + 6.283 * out3(rg)); cx.stroke(); cx.globalAlpha = 1;
    }
    // plates: rise in the middle, float to their seat, drift out as the logo arrives
    const dr = io3(prog(t, T.drift[0], T.drift[1]));
    plates.forEach((p, j) => {
      const at = FIRST + j * BEAT, rise = out3(prog(t, at, at + RISE)), fly = io3(prog(t, at + RISE, at + RISE + FLOAT));
      const [sx, sy, a] = seat(j), ox = mx + Math.cos(a) * R * 1.5, oy = my + Math.sin(a) * R * 1.5;
      const x = lerp(lerp(mx, sx, fly), ox, dr), y = lerp(lerp(my + (1 - rise) * 40, sy, fly), oy, dr);
      const o = rise * (1 - dr);
      put(p.e, x, y, lerp(1, S / D, fly) * lerp(0.75, 1, rise), o, (1 - rise) * -12 + fly * (j % 2 ? 6 : -6) * (1 - fly));
      const lo = prog(t, at + RISE + FLOAT * 0.7, at + RISE + FLOAT + 0.15) * (1 - dr);
      put(p.lb, sx, sy + S * 0.5 + 14, 1, lo);
      if (p.pl) { const last = j === plates.length - 1, po = Math.min(prog(t, at + 0.02, at + 0.12), 1 - prog(t, last ? T.ring[1] : at + BEAT - 0.06, last ? T.logo[0] : at + BEAT + 0.01)); put(p.pl, mx, W < H ? my - R - S * 0.5 - 40 : my + D * 0.5 + 26, 1, po); }  // phones: above the table, clear of the seat labels
    });
    // logo + tagline, then they lift away as the arch opens
    const lg = out3(prog(t, T.logo[0], T.logo[1])), up = io3(op), lw = Math.min(300, W * 0.62);
    put(logo, mx, my - (1 - lg) * 24 - up * H * 0.32, lerp(0.92, 1, lg), lg * (1 - prog(t, 4.95, 5.25)));
    put(tag, mx, my + lw * 0.52 - up * H * 0.32, 1, prog(t, T.tag[0], T.tag[1]) * (1 - prog(t, 5.0, 5.3)));
    shine.style.transform = `translateX(${lerp(-200, 400, prog(t, T.shine[0], T.shine[1]))}%) skewX(-20deg)`;
    if (op > 0) release();
  };

  let done = false;
  const finish = () => { if (done) return; done = true; release(); html.classList.remove("ai-on"); root.remove(); removeEventListener("resize", size); };
  const skip = () => { if (done) return; release(); root.style.transition = "opacity .35s"; root.style.opacity = "0"; root.style.pointerEvents = "none"; html.classList.remove("ai-on"); setTimeout(finish, 380); };
  ["pointerdown", "keydown", "wheel", "touchmove"].forEach((n) => addEventListener(n, skip, { passive: true, once: true }));

  const freeze = Q.has("t") ? +Q.get("t") : null;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // first frame now; give the (small) plates up to 0.4 s to decode, then run. The first plate isn't due until 0.45 s.
  draw(0);
  const loaded = Promise.race([Promise.all(plates.map((p) => p.im.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 400))]);
  loaded.then(() => {
    if (freeze != null) { const f = () => { draw(freeze); }; f(); addEventListener("resize", f); return; }
    if (calm) { draw(4.4); setTimeout(skip, 1200); return; }
    const t0 = performance.now();
    const tick = (now) => { if (done) return; const t = (now - t0) / 1000 * SPEED; if (t >= END) return finish(); draw(t); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  console.assert(DISHES.length === 8, "the table has eight seats");
})();
