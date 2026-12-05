/* Aamrai: page behaviour. Needs data.js (MENU, TAGS, HOURS). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const stop = () => window.lenis && window.lenis.stop();
  const start = () => window.lenis && window.lenis.start();
  const find = (n) => MENU.flatMap((s) => s.items).find((d) => d.n === n);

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
  const SHOT = 3.5, vids = $$("#heroReel video"), small = innerWidth < 900;
  const load = (v, i) => { const [hd, sd, t0, focus] = REEL[i]; v.style.objectPosition = focus || ""; v.src = (small ? sd : hd) + (t0 ? "#t=" + t0 : ""); v.load(); };
  let shot = 0, layer = 0;  // layer: which <video> is showing; kept apart from shot so an odd number of clips still alternates
  load(vids[0], 0);
  if (calm) vids[0].removeAttribute("src");  // reduced motion: the poster photo only
  else {
    vids[0].play().catch(() => {});
    load(vids[1], 1);
    const cut = () => {
      const now = vids[layer], next = vids[1 - layer];
      if (document.hidden || next.readyState < 3) return setTimeout(cut, 200);  // never cut to a black, still-loading clip
      next.play().catch(() => {});
      next.classList.add("on"); now.classList.remove("on");
      shot = (shot + 1) % REEL.length; layer = 1 - layer;
      setTimeout(() => { now.pause(); load(now, (shot + 1) % REEL.length); }, 800);  // after the fade, queue the shot after next
      setTimeout(cut, SHOT * 1000);
    };
    setTimeout(cut, SHOT * 1000);
  }

  /* header */
  const hd = $("#hd");
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    hd.classList.toggle("scrolled", y > 40);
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

  /* menu: chips + search over the whole printed menu (ordering-platform browse) */
  const COURSES = [
    ["Starters & Chaat", ["Appetizer · Veg", "Appetizer · Non-Veg", "Soup", "Chaat Snack Corner"]],
    ["Grills & Tandoor", ["Tandoori · Veg", "Tandoori · Non-Veg"]],
    ["Indo-Chinese", ["Indo-Chinese · Veg", "Indo-Chinese · Non-Veg"]],
    ["Curries & Paneer", ["Paneer Special", "Authentic Indian · Veg", "Authentic Indian · Non-Veg"]],
    ["Biryani", ["Biryani Special"]],
    ["Breads & Desserts", ["Bread Specials", "Dessert"]],
  ];
  const used = COURSES.flatMap((c) => c[1]);
  console.assert(used.length === MENU.length && MENU.every((s) => used.includes(s.c)), "courses must cover every menu section exactly once");
  const total = MENU.reduce((a, s) => a + s.items.length, 0);
  $("#dishCount").textContent = total;
  $("#legend").textContent = Object.entries(TAGS).map(([k, v]) => `${k} ${v}`).join(" · ") + ". A gratuity is added for parties of 6 or more.";
  let course = 0, q = "";
  $("#chips").innerHTML = ["All", ...COURSES.map((c) => c[0])].map((n, i) => `<button class="chip" data-i="${i - 1}" aria-pressed="${i === 1}">${esc(n)}</button>`).join("");
  const menuRow = (d) => `<article class="mrow glass${PHOTOS[d.n] ? " mrow--ph" : ""}"><div class="mrow__t"><h4>${esc(d.n)}${d.top ? '<span class="fav">Most liked</span>' : ""}</h4>
    ${d.d ? `<p>${esc(d.d)}</p>` : ""}<div class="mrow__f"><b>$${d.p}</b>${d.t.map((t) => `<span class="tag" title="${TAGS[t] || t}">${t}</span>`).join("")}</div></div>
    ${PHOTOS[d.n] ? `<img class="mrow__ph" src="${PHOTOS[d.n]}" alt="" loading="lazy">` : ""}</article>`;
  const renderMenu = () => {
    const words = q.toLowerCase().trim();
    const secs = (course < 0 || words ? MENU : MENU.filter((s) => COURSES[course][1].includes(s.c)))
      .map((s) => ({ c: s.c, items: s.items.filter((d) => !words || (d.n + " " + d.d + " " + s.c).toLowerCase().includes(words)) })).filter((s) => s.items.length);
    const n = secs.reduce((a, s) => a + s.items.length, 0);
    $("#mcount").textContent = words ? `${n} of ${total} dishes match “${q.trim()}”` : `${n} dishes`;
    $("#mgrid").innerHTML = n ? secs.map((s) => `<h3 class="mgrid__h">${esc(s.c)}</h3>${s.items.map(menuRow).join("")}`).join("")
      : `<p class="mgrid__none">Nothing on the menu matches that. Try “paneer”, “biryani” or “naan”.</p>`;
  };
  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    course = +b.dataset.i; q = ""; $("#msearch").value = ""; $("#chips").classList.remove("off");
    $$(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
    renderMenu();
  });
  $("#msearch").addEventListener("input", (e) => { q = e.target.value; $("#chips").classList.toggle("off", !!q.trim()); renderMenu(); });
  renderMenu();
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !nav.hidden) setNav(false); });

  /* most-liked dish cards (plates are placeholders until the real shoot) */
  const CARDS = [
    ["Most Liked", "Aamrai Butter Chicken Masala", "img/3d/butter-masala.webp"],
    ["Most Liked", "Saffron Korma", "img/3d/tikka-masala.webp"],
    ["Most Liked", "Chicken Dum Biryani", "img/3d/biryani.webp"],
    ["To Share", "Tandoori Platter", "img/3d/samosa.webp"],
  ];
  $("#dishCards").innerHTML = CARDS.map(([b, n, img], i) => { const d = find(n); console.assert(d, n + " must be on the menu");
    return `<article class="dish-card glass"><div class="dish-card__top"><span class="badge">${b}</span><span class="dish-card__price">$${d.p}</span></div>
      <div class="dish-card__img"><img src="${img}" alt=""></div><div class="dish-card__body"><h3>${esc(d.n)}</h3><p>${esc(d.d)}</p></div></article>`; }).join("");

  /* signature plates: scrolling down slides the row sideways (sticky frame inside a tall section; height set from the row's width) */
  const PLATES = [["Aamrai Butter Chicken Masala", "img/3d/butter-masala.webp"], ["Chicken Dum Biryani", "img/3d/biryani.webp"],
    ["Chicken Tikka Masala", "img/3d/tikka-masala.webp"], ["Samosa", "img/3d/samosa.webp"]];  // dal-makhani.webp left out: its cut-out edge is ragged
  const hs = $("#plates"), track = $("#hsTrack");
  track.innerHTML = PLATES.map(([n, img], i) => { const d = find(n); console.assert(d, n + " must be on the menu");
    return `<article class="hs__card"><div class="hs__ph"><img src="${img}" alt="${esc(d.n)}" loading="lazy" draggable="false"></div>
      <div class="hs__meta"><span class="hs__no">${String(i + 1).padStart(2, "0")}</span><h3>${esc(d.n)}</h3><b>$${d.p}</b><p>${esc(d.d)}</p></div></article>`; }).join("");
  $("#hsAll").textContent = String(PLATES.length).padStart(2, "0");
  const hsImgs = $$(".hs__ph img", track);
  let hsRun = 0;
  const hsSize = () => { hsRun = Math.max(0, track.scrollWidth - innerWidth); hs.style.height = hsRun + innerHeight + "px"; };
  if (calm) hs.classList.add("hs--free");
  else { hsSize(); addEventListener("resize", hsSize); addEventListener("load", hsSize); }
  const hsFrame = (vh) => {
    if (calm) return;
    const r = hs.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
    const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
    track.style.transform = `translate3d(${(-p * hsRun).toFixed(1)}px,0,0)`;
    $("#hsBar").style.transform = `scaleX(${p.toFixed(4)})`;
    $("#hsNow").textContent = String(Math.min(PLATES.length, 1 + Math.round(p * (PLATES.length - 1)))).padStart(2, "0");
    hsImgs.forEach((img) => { const b = img.parentElement.getBoundingClientRect(); img.style.transform = `rotate(${(((b.left + b.width / 2) / innerWidth - 0.5) * 40).toFixed(2)}deg)`; });  // each plate turns a little as it travels, like it is rolling
  };

  /* quotes */
  const qs = $$("#quotes blockquote");
  let qi = 0;
  setInterval(() => { qs[qi].classList.remove("on"); qi = (qi + 1) % qs.length; qs[qi].classList.add("on"); }, 6000);

  /* hours + live status (restaurant time) */
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
  const fmt = (s) => { let [h, m] = s.split(":").map(Number); const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return h + (m ? ":" + String(m).padStart(2, "0") : "") + ap; };
  const span = (d) => HOURS[d].map(([a, b]) => `${fmt(a)} – ${fmt(b)}`).join(", ");
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }));
  const day = now.getDay();
  $("#hours").innerHTML = [[1, "Mon – Thu", [1, 2, 3, 4]], [5, "Fri – Sat", [5, 6]], [0, "Sunday", [0]]]
    .map(([d, l, ds]) => `<li class="${ds.includes(day) ? "today" : ""}"><span>${l}</span><span>${span(d)}</span></li>`).join("");
  console.assert([1, 2, 3, 4].every((d) => span(d) === span(1)) && span(5) === span(6), "hours grouping must match HOURS");
  const m = now.getHours() * 60 + now.getMinutes(), today = HOURS[day];
  const open = today.find(([a, b]) => m >= toMin(a) && m < toMin(b)), next = today.find(([a]) => toMin(a) > m);
  $("#nowH").textContent = open ? "Open now" : "Closed now";
  $("#nowP").textContent = open ? `Until ${fmt(open[1])} tonight. ${span(day)}.` : next ? `Opens at ${fmt(next[0])} today.` : `Opens ${DAYS[(day + 1) % 7]} at ${fmt(HOURS[(day + 1) % 7][0][0])}.`;
  $("#nowDot").classList.toggle("on", !!open);
  $("#status").textContent = open ? `Open now · until ${fmt(open[1])}` : next ? `Closed now · opens at ${fmt(next[0])}` : `Closed now · opens ${DAYS[(day + 1) % 7]} ${fmt(HOURS[(day + 1) % 7][0][0])}`;

  /* reveals */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

  /* 3D tilt on cards */
  if (fine && !calm) $$(".tilt").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(1000px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateZ(0)`;
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });

  /* glass glare: one light source. Desktop: the pointer. Otherwise a fixed light near the top-left of the screen,
     so the glare slides across each pane as it scrolls past, like a real reflection. */
  let lx = innerWidth * 0.3, ly = -innerHeight * 0.1, lit = false;
  if (fine) addEventListener("pointermove", (e) => { lx = e.clientX; ly = e.clientY; lit = true; }, { passive: true });
  const glassEls = document.getElementsByClassName("glass");
  const glare = (vh) => {
    if (!lit) { lx = innerWidth * 0.3; ly = -vh * 0.1; }
    const hit = [];
    for (const g of glassEls) { const r = g.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) hit.push([g, r]); }
    for (const [g, r] of hit) {
      g.style.setProperty("--gx", ((lx - r.left) / r.width * 100).toFixed(1) + "%");
      g.style.setProperty("--gy", ((ly - r.top) / r.height * 100).toFixed(1) + "%");
    }
  };

  /* per-frame: deck, image parallax, glare */
  const tiles = $$(".gtile img, .course__img img");
  const deck = $("#dishes"), dcards = $$(".dish-card", deck);
  const clamp = (v) => Math.min(1, Math.max(0, v)), ease = (t) => 1 - Math.pow(1 - t, 3);
  // deck: card i flies in from below (spinning) during its slot of the pinned scroll; on desktop all four then fan out into a row
  const deckFrame = (vh) => {
    const r = deck.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
    const p = clamp(-r.top / (r.height - vh)), mob = innerWidth < 900, cw = dcards[0].offsetWidth;
    const spread = mob ? 0 : ease(clamp((p - 0.66) / 0.26));
    dcards.forEach((c, i) => {
      const t = ease(clamp((p - i * (mob ? 0.22 : 0.15)) / 0.24)), f = i - 1.5;
      const x = f * (cw * 1.08 * spread + 22 * (1 - spread)) + (1 - t) * f * 160;
      const y = (1 - t) * vh * 1.15 + (mob ? i * 10 - 15 : 0);
      // panes rise tilted back and settle upright (3D), with only a slight turn: glass, not playing cards
      const rot = (1 - t) * (i % 2 ? 10 : -10) + (mob ? [-4, 3, -2, 1][i] : f * 4 * (1 - spread) + f * 1 * spread);
      c.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotateX(${((1 - t) * 48).toFixed(2)}deg) rotate(${rot.toFixed(2)}deg)`;
    });
  };
  const frame = () => {
    if (document.documentElement.classList.contains("ai-on")) return requestAnimationFrame(frame);  // intro on top: keep the main thread free
    const vh = innerHeight;
    deckFrame(vh);
    hsFrame(vh);
    glare(vh);
    tiles.forEach((img) => { const r = img.parentElement.getBoundingClientRect(); if (r.bottom > 0 && r.top < vh) img.style.setProperty("--py", (((r.top + r.height / 2) / vh - 0.5) * -60).toFixed(1)); });
    requestAnimationFrame(frame);
  };
  if (!calm) requestAnimationFrame(frame);
})();
