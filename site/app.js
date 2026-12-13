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
  vids[0].addEventListener("playing", () => $("#heroReel").classList.add("live"), { once: true });  // lift the still photo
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
  const card = (d) => `<article class="dish"><div class="dish__ph"><img src="${dishImg(d.n)}" alt="${esc(d.n)}" loading="lazy" decoding="async">${d.top ? '<span class="seal"><span>Most<br>liked</span></span>' : ""}</div>
    <div class="dish__top"><h4>${esc(d.n)}</h4><b>$${d.p}</b></div>${d.d ? `<p>${esc(d.d)}</p>` : ""}
    <div class="dish__f"><span class="dish__tags">${d.t.map((t) => `<span class="tag" title="${TAGS[t] || t}">${t}</span>`).join("")}</span>
    <a class="dish__order" href="${ORDER}" target="_blank" rel="noopener" aria-label="Order ${esc(d.n)} online">Order <svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12"/></svg></a></div></article>`;
  const dishes = MENU.flatMap((s) => s.items);

  /* home: a few plates, the rest on menu.html */
  const TEASER = ["Saffron Korma", "Tandoori Platter", "Paneer Tikka Masala", "Garlic Naan"];
  if ($("#teaser")) {
    // a framed menu card beside one large arched photo; the photo follows the dish you point at, tap or focus,
    // and turns to the next plate on its own every few seconds until someone picks one
    const ts = TEASER.map((n) => dishes.find((d) => d.n === n)), RN = ["I", "II", "III", "IV"], el = $("#teaser");
    console.assert(ts.every(Boolean), "every teaser dish must be on the menu");
    el.innerHTML = `<figure class="taste__ph">${ts.map((d, i) => `<img src="${dishImg(d.n)}" alt="${esc(d.n)}" loading="lazy" decoding="async"${i ? "" : ' class="on"'}>`).join("")}
      <span class="taste__fav"${ts[0].top ? "" : " hidden"}>Most liked</span><figcaption>${esc(ts[0].n)}</figcaption></figure>
      <div class="taste__card"><p class="taste__k">Aamrai · Jackson</p><span class="taste__orn" aria-hidden="true"></span><ol>${ts.map((d, i) => `
        <li class="tdish${i ? "" : " on"}"><img class="tdish__th" src="${dishImg(d.n)}" alt="" loading="lazy" decoding="async">
          <div><button class="tdish__b" type="button" aria-pressed="${!i}"><span class="tdish__no">${RN[i]}</span><span class="tdish__n">${esc(d.n)}</span><i aria-hidden="true"></i><b>$${d.p}</b></button>
          ${d.d ? `<p>${esc(d.d)}</p>` : ""}<div class="tdish__f"><span class="dish__tags">${d.t.map((t) => `<span class="tag" title="${TAGS[t] || t}">${t}</span>`).join("")}</span>
          <a class="tdish__o" href="${ORDER}" target="_blank" rel="noopener" aria-label="Order ${esc(d.n)} online">Order <svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3h7v7M13 3 4 12"/></svg></a></div></div></li>`).join("")}</ol></div>`;
    const imgs = $$(".taste__ph img", el), rows = $$(".tdish", el), cap = $("figcaption", el), fav = $(".taste__fav", el);
    let cur = 0, picked = false;
    const show = (i) => { if (i === cur) return; cur = i;
      imgs.forEach((m, k) => m.classList.toggle("on", k === i)); rows.forEach((r, k) => { r.classList.toggle("on", k === i); $(".tdish__b", r).setAttribute("aria-pressed", k === i); });
      cap.textContent = ts[i].n; fav.hidden = !ts[i].top; };
    rows.forEach((r, i) => { r.addEventListener("mouseenter", () => show(i)); $(".tdish__b", r).addEventListener("click", () => { picked = true; show(i); });
      r.addEventListener("focusin", () => { picked = true; show(i); }); });
    // tablets/phones: the photo is pinned as a band; whichever dish has scrolled up to the band's lower edge is shown
    const pinned = matchMedia("(max-width:900px)"), band = $(".taste__ph", el);
    addEventListener("scroll", () => { if (!pinned.matches) return;
      const b = band.getBoundingClientRect(), line = b.bottom + 30; let i = -1;
      band.classList.toggle("stuck", b.top <= parseFloat(getComputedStyle(band).top) + 4);
      rows.forEach((r, k) => { if (r.getBoundingClientRect().top < line) i = k; });
      if (i >= 0) { picked = true; show(i); } }, { passive: true });
    if (!calm) setInterval(() => { if (!picked && !document.hidden && !el.matches(":hover") && el.getBoundingClientRect().top < innerHeight) show((cur + 1) % ts.length); }, 3800);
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
      const span = row.scrollWidth - row.clientWidth; wrap.style.setProperty("--p", span > 0 ? (row.scrollLeft / span).toFixed(3) : "1");  // progress line
    };
    const step = (d) => row.scrollBy({ left: d * (row.firstElementChild.offsetWidth + 16), behavior: calm ? "auto" : "smooth" });
    prev.addEventListener("click", () => step(-1)); next.addEventListener("click", () => step(1));
    row.addEventListener("scroll", sync, { passive: true }); addEventListener("resize", sync); addEventListener("load", sync); sync();
  }

  /* experiences: glare tilt on the photos (mouse/trackpad only) */
  const svcs = $("#services");
  if (svcs) {
    // glare tilt: mouse/trackpad only
    if (!calm && matchMedia("(hover:hover) and (pointer:fine)").matches) $$(".svc__ph", svcs).forEach((ph) => {
      ph.addEventListener("pointermove", (e) => { const r = ph.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        ph.classList.add("tilt"); ph.style.setProperty("--ry", (x - .5) * 10 + "deg"); ph.style.setProperty("--rx", (.5 - y) * 8 + "deg");
        ph.style.setProperty("--gx", x * 100 + "%"); ph.style.setProperty("--gy", y * 100 + "%"); });
      ph.addEventListener("pointerleave", () => { ph.classList.remove("tilt"); ph.style.setProperty("--rx", "0deg"); ph.style.setProperty("--ry", "0deg"); });
    });
  }

  /* the room: the panorama opens from an arched window to the full width as it scrolls in; the three framed photos
     drift at slightly different speeds on desktop. Both still for reduced motion. */
  const pano = $(".room__pano");
  if (pano && !calm) {
    const frames = $$(".rframe"), wide = matchMedia("(min-width:901px)");
    let tick = false;
    const room = () => { tick = false; const vh = innerHeight, r = pano.getBoundingClientRect();
      pano.style.setProperty("--p", Math.min(1, Math.max(0, (vh - r.top) / (vh * .8))).toFixed(3));
      frames.forEach((f) => { const c = f.getBoundingClientRect(); f.style.setProperty("--y", wide.matches ? ((c.top + c.height / 2 - vh / 2) * f.dataset.speed).toFixed(1) + "px" : "0px"); }); };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(room); } }, { passive: true }); addEventListener("resize", room); room();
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

  /* catering enquiry: a short form in a dialog. With a Web3Forms key it is sent straight to the restaurant's inbox;
     without one (or if sending fails) the visitor's email app opens with every answer filled in. */
  const enq = $("#enquire");
  if (enq) {
    const FORM_KEY = "";  // shortcut: empty until the restaurant creates a free Web3Forms key for info@aamraijackson.com
    const TO = "info@aamraijackson.com", f = $("form", enq), done = $(".enq__done", enq);
    const LABELS = [["name", "Name"], ["phone", "Phone"], ["email", "Email"], ["date", "Date"], ["guests", "Guests"], ["occasion", "Occasion"], ["where", "Where"], ["notes", "Notes"]];
    const body = (fd) => LABELS.map(([k, l]) => `${l}: ${fd.get(k) || "-"}`).join("\n");
    console.assert(body(new Map([["name", "A"], ["guests", "40"]])).split("\n").length === 8, "enquiry lists every field");
    $("input[name=date]", enq).min = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);  // today, local time
    $$("[data-enquire]").forEach((a) => a.addEventListener("click", (e) => { if (!enq.showModal) return; e.preventDefault(); f.hidden = false; done.hidden = true; $(".enq__go", enq).hidden = false; enq.showModal(); }));
    $("[data-close]", enq).addEventListener("click", () => enq.close());
    enq.addEventListener("click", (e) => { if (e.target === enq) enq.close(); });  // a click on the backdrop closes it
    const finish = (msg) => { done.textContent = msg; done.hidden = false; $(".enq__go", enq).hidden = true; done.scrollIntoView({ block: "nearest" }); };
    const mail = (fd) => { location.href = `mailto:${TO}?subject=${encodeURIComponent(`Catering enquiry: ${fd.get("occasion")}, ${fd.get("date")}`)}&body=${encodeURIComponent(body(fd))}`;
      finish("Your email app has opened with your enquiry filled in. Press send, and the team will be in touch."); };
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!f.reportValidity()) return;
      const fd = new FormData(f);
      if (!FORM_KEY) return mail(fd);
      try {
        const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: FORM_KEY, subject: `Catering enquiry: ${fd.get("occasion")}, ${fd.get("date")}`, from_name: "Aamrai website", ...Object.fromEntries(fd) }) });
        if (!r.ok) throw new Error(r.status);
        f.reset(); finish("Thank you. Your enquiry is with the Aamrai team, and they will be in touch soon.");
      } catch { mail(fd); }  // never lose an enquiry: fall back to the email app
    });
  }

  /* guest clips on phones: an endless swipe row that opens on clip 1. A copy of the clips sits on each side of the real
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
    const setW = () => real[0].offsetLeft - grow.firstElementChild.offsetLeft;  // one full set, gaps included
    const home = () => { if (phone.matches) grow.scrollLeft = setW(); };
    let t;
    const wrap = () => {
      if (!phone.matches) return;
      const w = setW(), x = grow.scrollLeft;
      if (x < w * 0.5) grow.scrollLeft = x + w; else if (x >= w * 1.5) grow.scrollLeft = x - w;
    };
    grow.addEventListener("scroll", () => { clearTimeout(t); t = setTimeout(wrap, 140); }, { passive: true });
    // phones: the centred clip sits full size, its neighbours step back a little; the dots show and pick the clip
    const dots = $$(".guests__dots button"), all = [...grow.children];
    let rt = false;
    const look = () => { rt = false;
      const mid = grow.scrollLeft + grow.clientWidth / 2; let best = 0, bd = 1e9;
      all.forEach((f, k) => { const d = Math.abs(f.offsetLeft + f.offsetWidth / 2 - mid); f.style.setProperty("--k", phone.matches ? Math.min(1, d / f.offsetWidth).toFixed(3) : "0"); if (d < bd) { bd = d; best = k; } });
      dots.forEach((b, k) => b.setAttribute("aria-current", String(k === best % real.length))); };
    grow.addEventListener("scroll", () => { if (!rt) { rt = true; requestAnimationFrame(look); } }, { passive: true });
    dots.forEach((b, k) => b.addEventListener("click", () => { const f = real[k]; grow.scrollTo({ left: f.offsetLeft - (grow.clientWidth - f.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" }); }));
    addEventListener("resize", look);
    phone.addEventListener("change", () => { home(); look(); }); addEventListener("load", () => { home(); look(); }); home(); look();
    console.assert(grow.children.length === real.length * 3, "guest row holds a copy on each side");
  }

  /* guest clips: play only while on screen; the speaker button gives one clip sound (and mutes the others) */
  const gvs = $$(".gv video");
  const seen = new Set();
  const gio = new IntersectionObserver((es) => es.forEach((e) => { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
    e.isIntersecting && !calm ? e.target.play().catch(() => {}) : e.target.pause(); }), { threshold: 0.25 });
  gvs.forEach((v) => { gio.observe(v); v.addEventListener("playing", () => v.parentElement.classList.add("live"), { once: true }); });
  // autoplay refused (iPhone Low Power Mode, battery saver): a touch is allowed to start video, so start the clips on screen then
  if (!calm) ["touchend", "click"].forEach((ev) => addEventListener(ev, () => seen.forEach((v) => v.paused && v.play().catch(() => {})), { passive: true }));
  $$(".gv__sound").forEach((btn) => btn.addEventListener("click", () => {
    const v = btn.parentElement.querySelector("video"), on = v.muted;
    gvs.forEach((o) => { o.muted = true; o.parentElement.querySelector(".gv__sound").setAttribute("aria-pressed", "false"); });
    v.muted = !on; btn.setAttribute("aria-pressed", String(on)); btn.setAttribute("aria-label", on ? "Mute" : "Play with sound");
    if (on) { v.currentTime = 0; v.play().catch(() => {}); }
  }));

  /* reveals */
  // cards in a sideways swipe row all show together, so ones swiped in later don't rise as they arrive
  // (and their photos start loading now, not when swiped to: lazy loading only looks ahead vertically)
  const show = (el) => { el.classList.add("in"); io.unobserve(el); $$("img[loading=lazy]", el).forEach((i) => { i.loading = "eager"; }); };
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return;
    const r = e.target.closest(".svcs__row, .guests__row"); (r ? $$(".reveal", r) : [e.target]).forEach(show); }), { rootMargin: "0px 0px -8% 0px" });
  $$(".reveal").forEach((el) => io.observe(el));

})();
