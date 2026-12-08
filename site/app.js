/* Aamrai: page behaviour for index.html and menu.html. Needs data.js (MENU, TAGS, HOURS, dishImg). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stop = () => window.lenis && window.lenis.stop();
  const start = () => window.lenis && window.lenis.start();

  (window.introDone || Promise.resolve()).then(() => requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("ready"))));
  $("#yr").textContent = new Date().getFullYear();

  /* hero reel: short close-ups cut together and looped, two <video> layers crossfading.
     Clips: Pexels (free licence), self-hosted in video/. Add more as [desktop file, phone file, start second, optional crop focus]. */
  const REEL = [  // each file is a 4 s cut (ffmpeg from the Pexels originals in ../footage), so every shot plays the same length
    ["video/hero-1.mp4", "video/hero-1-sm.mp4", 0],  // hot dish in a clay pot
    ["video/hero-2.mp4", "video/hero-2-sm.mp4", 0],  // saag paneer, cream pour
    ["video/hero-3.mp4", "video/hero-3-sm.mp4", 0],  // curry bowl, garnish falling
    ["video/hero-4.mp4", "video/hero-4-sm.mp4", 0],  // cream over lentil curry
  ];
  const SHOT = 2.5, FIRST = 1.5, vids = $$("#heroReel video"), small = innerWidth < 900;
  if (vids.length) {
  const load = (v, i) => { const [hd, sd, t0, focus] = REEL[i]; v.style.objectPosition = focus || ""; v.src = (small ? sd : hd) + (t0 ? "#t=" + t0 : ""); v.load(); };
  let shot = 0, layer = 0;  // layer: which <video> is showing; kept apart from shot so an odd number of clips still alternates
  // The reel plays even with "reduce motion" on (the client wants the food moving); CSS drops the slow zoom for those visitors.
  vids.forEach((v) => { v.muted = v.defaultMuted = true; v.playsInline = true; v.loop = true; });  // loop: a clip never freezes on its last frame while the next one starts
  load(vids[0], 0); load(vids[1], 1);
  // Autoplay can be refused (iPhone Low Power Mode, Android battery/data saver). Keep retrying until it plays: when the clip can play,
  // when the tab comes back, and on any touch, click or key. Only touchend/click/keydown count as a gesture that unlocks video
  // (touchstart, pointerdown and scroll do not), so listeners stay on until playback really starts.
  const KICK = ["touchend", "click", "keydown", "scroll"];
  const stopKick = () => KICK.forEach((e) => removeEventListener(e, kick));
  const kick = () => { const v = vids[layer]; if (!v.paused) return stopKick(); v.play().then(stopKick, () => {}); };
  KICK.forEach((e) => addEventListener(e, kick, { passive: true }));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
  vids.forEach((v) => v.addEventListener("canplay", kick));
  kick();
  const cut = () => {
    const now = vids[layer], next = vids[1 - layer];
    if (document.hidden || now.paused) return setTimeout(cut, 500);
    // iPhone Safari never buffers a paused video, so start the next clip (still invisible) and cross-fade once it is really playing
    let done = false;
    const swap = () => {
      if (done) return; done = true;
      next.classList.add("on"); now.classList.remove("on");
      shot = (shot + 1) % REEL.length; layer = 1 - layer;
      setTimeout(() => { now.pause(); load(now, (shot + 1) % REEL.length); }, 800);  // after the fade, queue the shot after next
      setTimeout(cut, SHOT * 1000);
    };
    next.currentTime = 0;
    next.play().then(() => (next.readyState >= 3 ? swap() : next.addEventListener("playing", swap, { once: true })))
      .catch(() => setTimeout(cut, 1000));
  };
  // the opening shot is short (1.5 s, timed from when it really starts) so a visitor who scrolls straight away still sees the reel change
  vids[0].addEventListener("playing", () => setTimeout(cut, FIRST * 1000), { once: true });
  }

  /* header (pages without a hero keep the solid bar) */
  const hd = $("#hd"), solid = !vids.length;
  let lastY = 0;
  hd.classList.toggle("scrolled", solid);
  addEventListener("scroll", () => {
    const y = scrollY;
    hd.classList.toggle("scrolled", solid || y > 40);
    hd.classList.toggle("hide", y > 500 && y > lastY && !document.body.classList.contains("nav-open"));
    lastY = y;
  }, { passive: true });

  /* nav overlay */
  const nav = $("#nav"), navBtn = $("#navBtn");
  const setNav = (open) => {
    navBtn.setAttribute("aria-expanded", open);
    document.body.classList.toggle("nav-open", open);
    if (open) { nav.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.add("on"))); stop(); }
    else { nav.classList.remove("on"); setTimeout(() => { if (!nav.classList.contains("on")) nav.hidden = true; }, 900); start(); }
  };
  navBtn.addEventListener("click", () => setNav(nav.hidden));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setNav(false)));

  /* dish card, shared by the menu page and the home teaser */
  const ORDER = "https://www.aamraijackson.com/dashboard";  // the restaurant's ordering app; it has no per-dish links
  const card = (d) => `<article class="dish"><div class="dish__ph"><img src="${dishImg(d.n)}" alt="${esc(d.n)}" loading="lazy" decoding="async">${d.top ? '<span class="dish__fav">Most liked</span>' : ""}</div>
    <div class="dish__top"><h4>${esc(d.n)}</h4><b>$${d.p}</b></div>${d.d ? `<p>${esc(d.d)}</p>` : ""}
    <div class="dish__f"><span class="dish__tags">${d.t.map((t) => `<span class="tag" title="${TAGS[t] || t}">${t}</span>`).join("")}</span>
    <a class="dish__order" href="${ORDER}" target="_blank" rel="noopener" aria-label="Order ${esc(d.n)} online">Order <svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12"/></svg></a></div></article>`;
  const dishes = MENU.flatMap((s) => s.items);

  /* home: a few plates, the rest on menu.html */
  const TEASER = ["Saffron Korma", "Tandoori Platter", "Paneer Tikka Masala", "Garlic Naan"];
  if ($("#teaser")) {
    $("#teaser").innerHTML = TEASER.map((n) => dishes.find((d) => d.n === n)).map(card).join("");
    console.assert($$("#teaser .dish").length === TEASER.length, "every teaser dish must be on the menu");
  }

  /* menu page: course tiles + sticky chips + search over the whole printed menu and the bar */
  if ($("#mgrid")) {
  const BAR_C = "Bar & Drinks";
  const COURSES = [  // [label, food sections, tile photo]
    ["Starters & Chaat", ["Appetizer · Veg", "Appetizer · Non-Veg", "Soup", "Chaat Snack Corner"], "samosa"],
    ["Grills & Tandoor", ["Tandoori · Veg", "Tandoori · Non-Veg"], "tandoori-platter"],
    ["Indo-Chinese", ["Indo-Chinese · Veg", "Indo-Chinese · Non-Veg"], "chicken-chilli"],
    ["Curries & Paneer", ["Paneer Special", "Authentic Indian · Veg", "Authentic Indian · Non-Veg"], "aamrai-butter-chicken-masala"],
    ["Biryani", ["Biryani Special"], "chicken-dum-biryani"],
    ["Breads & Desserts", ["Bread Specials", "Dessert"], "garlic-naan"],
    [BAR_C, [], ""],
  ];
  const used = COURSES.flatMap((c) => c[1]);
  console.assert(used.length === MENU.length && MENU.every((s) => used.includes(s.c)), "courses must cover every menu section exactly once");
  const BI = COURSES.length - 1;  // index of the bar
  const nFood = (i) => COURSES[i][1].reduce((a, c) => a + MENU.find((s) => s.c === c).items.length, 0);
  const nBar = BAR.reduce((a, s) => a + s.items.length, 0), total = dishes.length + nBar;
  $("#legend").textContent = Object.entries(TAGS).map(([k, v]) => `${k} ${v}`).join(" · ") + ". A gratuity is added for parties of 6 or more. Photos show the style of each dish; plating may differ.";
  let course = location.hash === "#bar" ? BI : -1, q = "";
  const labels = [["All", total + " items", "img/crest.png"], ...COURSES.map(([n, , ph], i) => [n, i === BI ? nBar + " drinks" : nFood(i) + " dishes", i === BI ? "img/bar/cocktails.jpg" : `img/menu/${ph}.jpg`])];
  $("#tiles").innerHTML = labels.map(([n, c, im], i) => `<button class="ctile${i ? "" : " ctile--all"}" data-i="${i - 1}" aria-pressed="${i - 1 === course}"><span class="ctile__ph"><img src="${im}" alt="" loading="lazy"></span><b>${esc(n)}</b><small>${c}</small></button>`).join("");
  $("#chips").innerHTML = labels.map(([n], i) => `<button class="chip" data-i="${i - 1}" aria-pressed="${i - 1 === course}">${esc(n)}</button>`).join("");
  const drink = (d) => `<div class="drink"><div class="drink__top"><h4>${esc(d[0])}</h4><i aria-hidden="true"></i><b>${esc(d[3])}</b></div>${d[1] ? `<p class="drink__ing">${esc(d[1])}</p>` : ""}${d[2] ? `<p class="drink__d">${esc(d[2])}</p>` : ""}</div>`;
  const barSec = (s, k) => `<section class="bsec${k % 2 ? " bsec--flip" : ""}"><div class="bsec__ph"><img src="${s.img}" alt="" loading="lazy"></div>
    <div class="bsec__in"><h3 class="bsec__h">${esc(s.c)}</h3><p class="bsec__note">${esc(s.note)}</p>${s.items.map(drink).join("")}</div></section>`;
  const renderMenu = () => {
    const words = q.toLowerCase().trim(), has = (t) => !words || t.toLowerCase().includes(words);
    const food = (words || course < 0 ? MENU : course === BI ? [] : MENU.filter((s) => COURSES[course][1].includes(s.c)))
      .map((s) => ({ c: s.c, items: s.items.filter((d) => has(d.n + " " + d.d + " " + s.c)) })).filter((s) => s.items.length);
    const bar = (words || course < 0 || course === BI ? BAR : [])
      .map((s) => ({ ...s, items: s.items.filter((d) => has(d.join(" ") + " " + s.c)) })).filter((s) => s.items.length);
    const n = food.reduce((a, s) => a + s.items.length, 0) + bar.reduce((a, s) => a + s.items.length, 0);
    $("#mcount").textContent = words ? `${n} of ${total} items match “${q.trim()}”` : course === BI ? `${n} drinks` : course < 0 ? `${dishes.length} dishes · ${nBar} drinks` : `${n} dishes`;
    $("#mgrid").innerHTML = !n ? `<p class="mgrid__none">Nothing on the menu matches that. Try “paneer”, “biryani”, “naan” or “lassi”.</p>`
      : food.map((s) => `<h3 class="mgrid__h">${esc(s.c)}<small>${s.items.length} ${s.items.length > 1 ? "dishes" : "dish"}</small></h3>${s.items.map(card).join("")}`).join("")
        + (bar.length ? `<h3 class="mgrid__h mgrid__h--bar" id="bar">The Bar<small>${bar.reduce((a, s) => a + s.items.length, 0)} drinks</small></h3>${bar.map(barSec).join("")}` : "");
  };
  const pick = (i) => {
    course = i; q = ""; $("#msearch").value = ""; $("#chips").classList.remove("off");
    $$("[data-i]").forEach((c) => c.setAttribute("aria-pressed", +c.dataset.i === i));
    renderMenu();
    $(`.chip[data-i="${i}"]`).scrollIntoView({ block: "nearest", inline: "center" });  // keep the chosen chip in view on phones
    const top = $("#mlist").getBoundingClientRect().top + scrollY - 70;  // jump to the start of the list
    window.lenis ? window.lenis.scrollTo(top) : scrollTo({ top, behavior: calm ? "auto" : "smooth" });
  };
  [$("#tiles"), $("#chips")].forEach((el) => el.addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) pick(+b.dataset.i); }));
  $("#msearch").addEventListener("input", (e) => { q = e.target.value; $("#chips").classList.toggle("off", !!q.trim()); renderMenu(); });
  renderMenu();
  console.assert(nBar === 27 && $$(".ctile").length === COURSES.length + 1, "bar menu and course tiles");
  }
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !nav.hidden) setNav(false); });

  /* hours + live status (restaurant time) */
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  const fmt = (s) => { let [h, m] = s.split(":").map(Number); const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return h + (m ? ":" + String(m).padStart(2, "0") : "") + ap; };
  const span = (d) => HOURS[d].map(([a, b]) => `${fmt(a)} – ${fmt(b)}`).join(", ");
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }));
  const day = now.getDay();
  const hoursHtml = [[1, "Mon – Thu", [1, 2, 3, 4]], [5, "Fri – Sat", [5, 6]], [0, "Sunday", [0]]]
    .map(([d, l, ds]) => `<li class="${ds.includes(day) ? "today" : ""}"><span>${l}</span><span>${span(d)}</span></li>`).join("");
  $$(".hours").forEach((u) => (u.innerHTML = hoursHtml));
  console.assert([1, 2, 3, 4].every((d) => span(d) === span(1)) && span(5) === span(6), "hours grouping must match HOURS");
  const m = now.getHours() * 60 + now.getMinutes(), today = HOURS[day];
  const open = today.find(([a, b]) => m >= toMin(a) && m < toMin(b)), next = today.find(([a]) => toMin(a) > m);
  const status = open ? `Open now · until ${fmt(open[1])}` : next ? `Closed now · opens at ${fmt(next[0])}` : `Closed now · opens ${DAYS[(day + 1) % 7]} ${fmt(HOURS[(day + 1) % 7][0][0])}`;
  $$(".status").forEach((p) => { p.textContent = status; p.classList.toggle("open", !!open); });

  /* experiences row (tablets/phones): arrows scroll one card; hidden at either end */
  const row = $(".svcs__row");
  if (row) {
    const wrap = row.parentElement, prev = $(".svcs__arrow--prev"), next = $(".svcs__arrow--next");
    const sync = () => {
      const ph = $(".svc__ph", row); wrap.style.setProperty("--mid", ph.offsetTop + ph.offsetHeight / 2 + "px");  // centre arrows on the photos
      prev.disabled = row.scrollLeft < 8; next.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8;
    };
    const step = (d) => row.scrollBy({ left: d * (row.firstElementChild.offsetWidth + 16), behavior: calm ? "auto" : "smooth" });
    prev.addEventListener("click", () => step(-1)); next.addEventListener("click", () => step(1));
    row.addEventListener("scroll", sync, { passive: true }); addEventListener("resize", sync); addEventListener("load", sync); sync();
  }

  /* experiences: royal mandalas (drawn in on view), incense smoke out of the photos, glare tilt on hover */
  const svcs = $("#services");
  if (svcs) {
    const royal = $(".svcs__royal", svcs), fx = $(".svcs__fx", svcs), wins = $$(".svc__win", svcs);
    // mandala: rings of petals, scallops and dots, all in one gold line; each ring draws in a beat after the last
    const P = (d, k) => `<path class="ln" pathLength="1" style="--d:${k * .35}s" d="${d}"/>`;
    const ring = (n, f) => Array.from({ length: n }, (_, i) => f((i * 2 * Math.PI) / n)).join("");
    const pt = (r, a) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
    const petal = (r1, r2, w, a) => { const m = (r1 + r2) / 2, s = Math.atan2(w, m); return `M${pt(r1, a)}Q${pt(Math.hypot(m, w), a + s)} ${pt(r2, a)}Q${pt(Math.hypot(m, w), a - s)} ${pt(r1, a)}`; };
    const circ = (r, k) => `<circle class="ln" pathLength="1" style="--d:${k * .35}s" r="${r}"/>`;
    const mandala = () => `<svg viewBox="-500 -500 1000 1000">${circ(36, 0)}${circ(52, 0)}
      ${P(ring(12, (a) => petal(56, 150, 26, a)), 1)}${P(ring(12, (a) => petal(70, 128, 11, a)), 1)}${circ(160, 2)}
      ${P(ring(24, (a) => petal(166, 290, 30, a + Math.PI / 24)), 3)}${P(ring(24, (a) => petal(186, 262, 12, a + Math.PI / 24)), 3)}${circ(300, 4)}${circ(312, 4)}
      ${P(ring(48, (a) => `M${pt(312, a)}A17 17 0 0 1 ${pt(312, a + Math.PI / 24)}`), 5)}
      ${P(ring(16, (a) => petal(340, 470, 48, a)), 6)}${P(ring(16, (a) => petal(356, 440, 20, a)), 6)}${circ(480, 7)}
      ${ring(64, (a) => `<circle class="dot" style="--d:2.6s" r="2.6" cx="${(492 * Math.cos(a)).toFixed(1)}" cy="${(492 * Math.sin(a)).toFixed(1)}"/>`)}</svg>`;
    royal.innerHTML = mandala() + mandala();
    let live = false;
    new IntersectionObserver(([e]) => { live = e.isIntersecting; if (live) royal.classList.add("in"); if (live && run) requestAnimationFrame(run.tick); }, { threshold: .08 }).observe(svcs);

    // smoke: two incense threads rise from the foot of every photo, curl, widen and fade; white over the photo, warm grey once they leave it.
    // Each puff's sideways curl depends on its age and birth time, so neighbouring puffs line up into one winding ribbon.
    const g = fx.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 1.5);
    const puff = (rgb) => { const s = document.createElement("canvas"), x = s.getContext("2d"); s.width = s.height = 128;
      for (let i = 0; i < 22; i++) { const r = 16 + Math.random() * 30, cx = 64 + (Math.random() - .5) * 46, cy = 64 + (Math.random() - .5) * 46,
        gr = x.createRadialGradient(cx, cy, 0, cx, cy, r); gr.addColorStop(0, `rgba(${rgb},.09)`); gr.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); }
      return s; };
    const WHITE = puff("255,252,246"), GREY = puff("112,92,70");
    const ps = []; let W = 0, H = 0, last = 0, now = 0, run = null;
    const size = () => { W = svcs.offsetWidth; H = svcs.offsetHeight; fx.width = W * dpr; fx.height = H * dpr; };
    if (!calm) {
      size(); addEventListener("resize", size);
      run = { tick(t) {
        if (!live) { last = 0; return; }
        const dt = last ? Math.min((t - last) / 1000, .05) : 0; last = t; now += dt;
        const top = svcs.getBoundingClientRect(), rs = wins.map((w) => { const r = w.getBoundingClientRect(); return { x: r.left - top.left, y: r.top - top.top, w: r.width, h: r.height }; })
          .filter((r) => r.x + r.w > 0 && r.x < W);
        rs.forEach((r, n) => [.3, .7].forEach((fx_, e) => { if (Math.random() < dt * 12) ps.push({ ex: r.x + r.w * fx_, y: r.y + r.h * .96, born: now, ph: n * 2.1 + e * 3.3,
          dir: e ? -1 : 1, vy: -(40 + Math.random() * 10), s: r.w * .06, gs: r.w * (.11 + Math.random() * .05), t: 0, life: 6 + Math.random() * 1.5, rot: Math.random() * 6.3, vr: (Math.random() - .5) * .6 }); }));
        for (let i = ps.length - 1; i >= 0; i--) { const p = ps[i]; p.t += dt; if (p.t > p.life) { ps.splice(i, 1); continue; }
          p.y += p.vy * dt; p.s += p.gs * dt; p.rot += p.vr * dt;
          p.x = p.ex + p.dir * (5 + p.t * 11) * Math.sin(p.t * 1.25 - p.born * .45 + p.ph) + p.t * p.t * 1.6 * p.dir; }
        g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
        const draw = (img, k) => ps.forEach((p) => { const u = p.t / p.life; g.globalAlpha = Math.min(1, u * 6) * Math.pow(1 - u, 1.3) * k;
          g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.drawImage(img, -p.s / 2, -p.s / 2, p.s, p.s); g.restore(); });
        g.save(); g.beginPath(); g.rect(0, 0, W, H); rs.forEach((r) => g.rect(r.x, r.y, r.w, r.h)); g.clip("evenodd"); draw(GREY, .38); g.restore();
        g.save(); g.beginPath(); rs.forEach((r) => g.rect(r.x, r.y, r.w, r.h)); g.clip(); draw(WHITE, .5); g.restore();
        requestAnimationFrame(run.tick);
      } };
    }

    // glare tilt: mouse/trackpad only
    if (!calm && matchMedia("(hover:hover) and (pointer:fine)").matches) $$(".svc__ph", svcs).forEach((ph) => {
      ph.addEventListener("pointermove", (e) => { const r = ph.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        ph.classList.add("tilt"); ph.style.setProperty("--ry", (x - .5) * 10 + "deg"); ph.style.setProperty("--rx", (.5 - y) * 8 + "deg");
        ph.style.setProperty("--gx", x * 100 + "%"); ph.style.setProperty("--gy", y * 100 + "%"); });
      ph.addEventListener("pointerleave", () => { ph.classList.remove("tilt"); ph.style.setProperty("--rx", "0deg"); ph.style.setProperty("--ry", "0deg"); });
    });
  }

  /* guest book: every 1.5 s the row slides one card left, then that card moves to the end (endless loop). Pauses on hover and in background tabs. */
  const rv = $("#rvTrack");
  if (rv && !calm) setInterval(() => {
    if (document.hidden || rv.matches(":hover")) return;
    const first = rv.firstElementChild, step = first.offsetWidth + parseFloat(getComputedStyle(rv).columnGap);
    rv.style.transition = "transform .9s cubic-bezier(.65,0,.35,1)";
    rv.style.transform = `translate3d(${-step}px,0,0)`;
    setTimeout(() => { rv.style.transition = "none"; rv.append(first); rv.style.transform = "none"; }, 950);
  }, 1500);

  /* guest clips on phones: an endless swipe row that opens on clip 1. A copy of the three clips sits on each side of the real
     ones; when a swipe settles on a copy, the row jumps back by exactly one set, which shows the same picture, so it never ends. */
  const grow = $(".guests__row");
  if (grow) {
    const real = [...grow.children];
    const copies = () => real.map((f) => {
      const c = f.cloneNode(true);
      c.classList.add("gv--clone", "in"); c.classList.remove("gv--mid"); c.setAttribute("aria-hidden", "true");
      c.querySelector("video").preload = "none"; c.querySelector("button").tabIndex = -1;
      return c;
    });
    grow.prepend(...copies()); grow.append(...copies());
    const phone = matchMedia("(max-width:640px)");
    const setW = () => real[0].offsetLeft - grow.firstElementChild.offsetLeft;  // one set of three, gaps included
    const home = () => { if (phone.matches) grow.scrollLeft = setW(); };
    let t;
    const wrap = () => {
      if (!phone.matches) return;
      const w = setW(), x = grow.scrollLeft;
      if (x < w * 0.5) grow.scrollLeft = x + w; else if (x >= w * 1.5) grow.scrollLeft = x - w;
    };
    grow.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(wrap, 140); }, { passive: true });
    phone.addEventListener("change", home); addEventListener("load", home); home();
    console.assert(grow.children.length === real.length * 3, "guest row holds a copy on each side");
  }

  /* guest clips: play only while on screen; the speaker button gives one clip sound (and mutes the others) */
  const gvs = $$(".gv video");
  const gio = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting && !calm ? e.target.play().catch(() => {}) : e.target.pause())), { threshold: 0.25 });
  gvs.forEach((v) => gio.observe(v));
  $$(".gv__sound").forEach((btn) => btn.addEventListener("click", () => {
    const v = btn.parentElement.querySelector("video"), on = v.muted;
    gvs.forEach((o) => { o.muted = true; o.parentElement.querySelector(".gv__sound").setAttribute("aria-pressed", "false"); });
    v.muted = !on; btn.setAttribute("aria-pressed", String(on)); btn.setAttribute("aria-label", on ? "Mute" : "Play with sound");
    if (on) { v.currentTime = 0; v.play().catch(() => {}); }
  }));

  /* reveals */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

})();
