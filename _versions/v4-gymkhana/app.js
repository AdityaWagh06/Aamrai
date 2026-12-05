/* Aamrai: page behaviour. Needs data.js (MENU, TAGS, HOURS). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const money = (p) => "$" + p;
  const stop = () => window.lenis && window.lenis.stop();
  const start = () => window.lenis && window.lenis.start();

  requestAnimationFrame(() => document.body.classList.add("ready"));
  $("#yr").textContent = new Date().getFullYear();

  /* header hides on scroll down */
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    $("#hd").classList.toggle("hide", y > 200 && y > lastY && !document.body.classList.contains("nav-open"));
    lastY = y;
  }, { passive: true });

  /* full-screen nav */
  const nav = $("#nav"), navBtn = $("#navBtn");
  const setNav = (open) => {
    navBtn.setAttribute("aria-expanded", open);
    document.body.classList.toggle("nav-open", open);
    if (open) { nav.hidden = false; requestAnimationFrame(() => nav.classList.add("on")); stop(); }
    else { nav.classList.remove("on"); setTimeout(() => { if (!nav.classList.contains("on")) nav.hidden = true; }, 500); start(); }
  };
  navBtn.addEventListener("click", () => setNav(nav.hidden));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setNav(false)));

  $(".news__x").addEventListener("click", () => $("#news").classList.add("gone"));

  /* menu index: Gymkhana-style ruled columns */
  const GROUPS = [
    ["starters", ["Appetizer · Veg", "Appetizer · Non-Veg", "Tandoori · Veg", "Tandoori · Non-Veg", "Indo-Chinese · Veg", "Indo-Chinese · Non-Veg", "Soup", "Chaat Snack Corner"]],
    ["mains", ["Paneer Special", "Authentic Indian · Veg", "Authentic Indian · Non-Veg", "Biryani Special"]],
    ["breads & sweets", ["Bread Specials", "Dessert"]],
  ];
  const order = GROUPS.flatMap(([, cs]) => cs);
  console.assert(order.length === MENU.length && order.every((c) => MENU.some((s) => s.c === c)), "menu groups must cover every section");
  $("#menuCols").innerHTML = GROUPS.map(([g, cs]) => `<div class="col"><h3>${g}</h3>${cs.map((c) =>
    `<button data-sec="${esc(c)}"><span>${esc(c)}</span><small>${MENU.find((s) => s.c === c).items.length}</small></button>`).join("")}</div>`).join("");

  const dlg = $("#dlg");
  let cur = 0, opener = null;
  $("#legend").textContent = Object.entries(TAGS).map(([k, v]) => `${k} ${v.toLowerCase()}`).join(" · ") +
    " — a gratuity is added for parties of 6 or more.";
  const show = (i) => {
    cur = (i + order.length) % order.length;
    const sec = MENU.find((s) => s.c === order[cur]);
    $("#dlgGroup").textContent = GROUPS.find(([, cs]) => cs.includes(sec.c))[0];
    $("#dlgH").textContent = sec.c;
    $("#dlgList").innerHTML = sec.items.map((d) => `<div class="dish">
      <div class="dish__r"><b>${esc(d.n)}${d.top ? '<span class="dish__fav">most liked</span>' : ""}</b><i></i><span>${money(d.p)}</span></div>
      ${d.d ? `<p>${esc(d.d)}</p>` : ""}
      ${d.t.length ? `<div class="dish__t">${d.t.join(" · ")}</div>` : ""}</div>`).join("");
    $(".card--dlg").scrollTop = 0;
  };
  const openDlg = (i) => { opener = document.activeElement; show(i); dlg.hidden = false; stop(); $(".dlg__x").focus(); };
  const closeDlg = () => { dlg.hidden = true; start(); opener && opener.focus(); };
  $("#menuCols").addEventListener("click", (e) => { const b = e.target.closest("[data-sec]"); if (b) openDlg(order.indexOf(b.dataset.sec)); });
  $$("[data-close]", dlg).forEach((b) => b.addEventListener("click", closeDlg));
  $("#dlgPrev").addEventListener("click", () => show(cur - 1));
  $("#dlgNext").addEventListener("click", () => show(cur + 1));
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!dlg.hidden) closeDlg(); else if (!nav.hidden) setNav(false);
  });

  /* hours + live open/closed (restaurant time, America/Chicago) */
  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
  const fmt = (t) => { let [h, m] = t.split(":").map(Number); const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return h + (m ? ":" + String(m).padStart(2, "0") : "") + ap; };
  const span = (d) => HOURS[d].map(([a, b]) => `${fmt(a)} – ${fmt(b)}`).join(", ");
  $("#hours").innerHTML = `Sunday<br>${span(0)}<br>Monday – Thursday<br>${span(1)}<br>Friday – Saturday<br>${span(5)}`;
  console.assert([1, 2, 3, 4].every((d) => span(d) === span(1)) && span(5) === span(6), "hours grouping must match HOURS");
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }));
  const m = now.getHours() * 60 + now.getMinutes(), today = HOURS[now.getDay()];
  const open = today.find(([a, b]) => m >= toMin(a) && m < toMin(b));
  const next = today.find(([a]) => toMin(a) > m);
  $("#status").textContent = open ? `Open now until ${fmt(open[1])}` :
    next ? `Closed now · opens at ${fmt(next[0])}` : `Closed now · opens ${DAYS[(now.getDay() + 1) % 7]} at ${fmt(HOURS[(now.getDay() + 1) % 7][0][0])}`;

  /* rotating quotes */
  const qs = $$("#quotes blockquote");
  let qi = 0;
  setInterval(() => { qs[qi].classList.remove("on"); qi = (qi + 1) % qs.length; qs[qi].classList.add("on"); }, 5500);

  /* reveals */
  const rv = $$(".lbl:not(.lbl--sm), .orn, .big:not(blockquote), .quotes, .cite, .score, .blk > .hex, .full__in > *, .menu .card, .ft__grid > *");
  rv.forEach((el) => el.classList.add("rv"));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
  rv.forEach((el) => io.observe(el));

  /* scroll-driven: frames expand, full-bleed photos settle */
  const frames = $$(".frame"), fulls = $$(".full__img img");
  const tick = () => {
    const vh = innerHeight;
    frames.forEach((f) => {
      const r = f.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.9)));
      f.style.setProperty("--s", (0.86 + p * 0.14).toFixed(4));
    });
    fulls.forEach((img) => {
      const r = img.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      img.style.setProperty("--z", (1.18 - p * 0.18).toFixed(4));
    });
    requestAnimationFrame(tick);
  };
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) tick();
})();
