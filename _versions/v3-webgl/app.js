/* Aamrai: page logic (menu, hours, header, reveals, cursor). Data lives in data.js; 3D in scene.js. */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmt = (t) => { let [h, m] = t.split(":").map(Number); const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return m ? `${h}:${String(m).padStart(2, "0")}${ap}` : `${h}${ap}`; };
const money = (p) => "$" + (Number.isInteger(p) ? p : p.toFixed(2));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const tagHtml = (t) => t.map((x) => `<i title="${TAGS[x]}">${x}</i>`).join("");
function jacksonNow() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")), min: Number(get("hour")) * 60 + Number(get("minute")) };
}

/* ---------------- menu ---------------- */
(function menu() {
  const list = $("#mList"), cats = $("#mCats"), search = $("#mSearch"), diet = $("#mDiet");
  const FILTERS = [["V", "Vegetarian"], ["GF", "Gluten free"], ["DF", "Dairy free"], ["NF", "No nuts"]];
  const on = new Set();
  diet.innerHTML = FILTERS.map(([k, l]) => `<button class="chip" aria-pressed="false" data-k="${k}">${l}</button>`).join("");
  $("#mLegend").innerHTML = Object.entries(TAGS).map(([k, v]) => `<span><b>${k}</b>${v}</span>`).join("");
  // "No nuts" = anything not marked N
  const pass = (d) => [...on].every((k) => (k === "NF" ? !d.t.includes("N") : d.t.includes(k)));
  function render() {
    const q = search.value.trim().toLowerCase();
    const secs = MENU.map((s) => ({ ...s, items: s.items.filter((d) => pass(d) && (!q || (d.n + " " + d.d).toLowerCase().includes(q))) })).filter((s) => s.items.length);
    cats.innerHTML = secs.map((s) => `<a href="#m-${slug(s.c)}" data-c="${slug(s.c)}">${s.c}<span>${String(s.items.length).padStart(2, "0")}</span></a>`).join("");
    list.innerHTML = secs.length ? secs.map((s, k) => `
      <div class="mcat" id="m-${slug(s.c)}">
        <h3 class="mcat__h"><small>${String(k + 1).padStart(2, "0")}</small>${s.c}</h3>
        <div class="mcat__items">${s.items.map((d) => `
          <div class="dish">
            <span class="dish__n">${d.n}${d.top ? '<i title="Most liked">★</i>' : ""}</span>
            <span class="dish__p">${money(d.p)}</span>
            ${d.d ? `<p class="dish__d">${d.d}</p>` : ""}
            ${d.t.length ? `<span class="tags">${tagHtml(d.t)}</span>` : ""}
          </div>`).join("")}</div>
      </div>`).join("") : `<p class="menu__empty">Nothing matches that. Try another search or filter.</p>`;
    spy();
  }
  diet.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    const k = b.dataset.k; on.has(k) ? on.delete(k) : on.add(k);
    b.setAttribute("aria-pressed", on.has(k)); render();
  });
  search.addEventListener("input", render);
  cats.addEventListener("click", (e) => {
    const a = e.target.closest("a"); if (!a) return;
    e.preventDefault(); const el = $(a.getAttribute("href"));
    window.lenis ? window.lenis.scrollTo(el, { offset: innerWidth < 1000 ? -170 : -110 }) : el.scrollIntoView({ behavior: "smooth" });
  });
  // scroll-spy: highlight the section being read
  let spyIO;
  function spy() {
    spyIO?.disconnect();
    spyIO = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      $$("a", cats).forEach((a) => a.classList.toggle("on", a.dataset.c === en.target.id.slice(2)));
      const a = $(`a[data-c="${en.target.id.slice(2)}"]`, cats);
      if (a && innerWidth < 1000) cats.scrollTo({ left: a.offsetLeft - 20, behavior: "smooth" });
    }), { rootMargin: "-30% 0px -60% 0px" });
    $$(".mcat", list).forEach((m) => spyIO.observe(m));
  }
  render();
})();

/* ---------------- hours + live status ---------------- */
(function hours() {
  const { day, min } = jacksonNow();
  $("#hours").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => `<tr class="${d === day ? "is-today" : ""}"><td>${DAYS[d]}</td><td>${HOURS[d].map(([o, c]) => `${fmt(o)}–${fmt(c)}`).join(", ")}</td></tr>`).join("");
  const s = $("#status"), today = HOURS[day];
  const open = today.find(([o, c]) => min >= toMin(o) && min < toMin(c));
  if (open) { s.classList.add("is-open"); s.textContent = `Open until ${fmt(open[1])}`; return; }
  const later = today.find(([o]) => toMin(o) > min);
  s.textContent = later ? `Opens at ${fmt(later[0])}` : `Opens tomorrow ${fmt(HOURS[(day + 1) % 7][0][0])}`;
})();

/* ---------------- signature card (driven by scene.js) ---------------- */
(function sig() {
  $("#sList").innerHTML = SIGNATURE.map((d) => `<li>${d.n}</li>`).join("");
  let last = -1;
  window.setSig = (i, p) => {
    $("#sBar").style.width = (p * 100).toFixed(1) + "%";
    if (i === last) return; last = i;
    const d = SIGNATURE[i], c = $("#sigCard");
    $("#sNo").textContent = String(i + 1).padStart(2, "0");
    $("#sName").textContent = d.n; $("#sDesc").textContent = d.d; $("#sPrice").textContent = money(d.p);
    $("#sTags").innerHTML = tagHtml(d.t);
    $$("#sList li").forEach((li, k) => li.classList.toggle("on", k === i));
    c.classList.remove("swap"); void c.offsetWidth; c.classList.add("swap");
  };
  window.setSig(0, 0);
})();

/* ---------------- header ---------------- */
const hd = $("#hd"), tog = $(".hd__toggle"), sheet = $("#sheet");
let lastY = 0;
addEventListener("scroll", () => {
  const y = scrollY;
  hd.classList.toggle("is-solid", y > 60 || !sheet.hidden);
  hd.classList.toggle("is-hidden", y > 400 && y > lastY + 2 && sheet.hidden);
  if (y < lastY - 2) hd.classList.remove("is-hidden");
  lastY = y;
}, { passive: true });
const setSheet = (open) => { sheet.hidden = !open; tog.setAttribute("aria-expanded", open); hd.classList.toggle("is-solid", open || scrollY > 60); open ? window.lenis?.stop() : window.lenis?.start(); };
tog.addEventListener("click", () => setSheet(sheet.hidden));
sheet.addEventListener("click", (e) => { if (e.target.closest("a")) setSheet(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) setSheet(false); });
$$('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
  const el = a.getAttribute("href").length > 1 && $(a.getAttribute("href"));
  if (el && window.lenis && !a.closest("#mCats")) { e.preventDefault(); window.lenis.scrollTo(el, { offset: 0, duration: 1.8 }); }
}));

/* ---------------- split text + reveals + parallax ---------------- */
$$(".split").forEach((el) => {
  let i = 0;
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="wd"><span style="--i:${i++}">${w}</span></span>`).join(" ");
});
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
  { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
$$(".rv, .split, .reveal").forEach((el) => io.observe(el));
const par = $$("[data-speed]");
const parallax = () => par.forEach((im) => {
  const r = im.parentElement.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  im.style.transform = `translateY(${((r.top + r.height / 2 - innerHeight / 2) * +im.dataset.speed).toFixed(1)}px)`;
});
addEventListener("scroll", parallax, { passive: true }); parallax();

/* ---------------- cursor + magnetic buttons (mouse only) ---------------- */
if (matchMedia("(pointer: fine)").matches) {
  const cur = $("#cursor"), txt = $("#cursorTxt");
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; });
  (function loop() { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  document.addEventListener("pointerover", (e) => {
    const m = e.target.closest("[data-cursor]");
    cur.classList.toggle("big", !!m); txt.textContent = m ? m.dataset.cursor : "";
  });
  $$("[data-magnet]").forEach((b) => {
    b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`; });
    b.addEventListener("pointerleave", () => { b.style.transition = "transform .6s cubic-bezier(.16,1,.3,1)"; b.style.transform = ""; setTimeout(() => (b.style.transition = ""), 600); });
  });
}
// if the 3D layer fails to load (old browser, CDN down), show the page anyway
setTimeout(() => { if (!window.__sceneReady) { document.body.classList.remove("is-loading"); document.body.classList.add("no-gl"); $("#loader")?.remove(); } }, 8000);
$("#yr").textContent = new Date().getFullYear();
