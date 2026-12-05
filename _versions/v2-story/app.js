/* Aamrai Indian Kitchen & Bar
   MENU: real items & prices from Aamrai's online ordering listing (Uber Eats, Nov 2026).
   Obvious spelling slips were tidied (e.g. "Chicken Chillii" -> "Chicken Chilli"); see README.
   HOURS: from the Google Business Profile (matches Uber Eats). */

// v = vegetarian, top = "most liked" on the ordering app, p = price (USD)
const MENU = {
  "Veg Starters": [
    { n: "Punjabi Samosa", d: "Flaky pastry stuffed with spiced potatoes and green peas, served with chutneys.", p: 7, v: 1 },
    { n: "Vada Pav", d: "Mumbai's favourite potato dumpling in a buttered bun with garlic chutney.", p: 9, v: 1 },
    { n: "Onion Pakoda", d: "Crispy onion fritters seasoned with traditional Indian spices.", p: 9, v: 1 },
    { n: "Masala Papad", d: "Roasted papad topped with onions, tomatoes, cilantro and house spices.", p: 9, v: 1 },
    { n: "Crispy Okra", d: "Thinly sliced okra fried until crisp, with a tangy dipping sauce.", p: 14, v: 1 },
    { n: "Gobi 65", d: "South Indian-style crispy cauliflower in bold spices and curry leaves.", p: 14, v: 1 },
    { n: "Lasooni Gobi", d: "Crispy cauliflower tossed with garlic, chili and a tangy Indo-Chinese sauce.", p: 14, v: 1 },
    { n: "Veg Dragon Roll", d: "Crispy vegetable roll tossed in a sweet-spicy dragon sauce.", p: 14, v: 1 },
    { n: "Veg Manchurian", d: "Vegetable dumplings tossed in a savoury Manchurian sauce.", p: 15, v: 1 },
  ],
  "Non-Veg Starters": [
    { n: "Chicken 65", d: "Classic South Indian crispy chicken marinated with yogurt, curry leaves and spices.", p: 14 },
    { n: "Karampodi Chicken", d: "Crispy chicken tossed with spicy Andhra-style karam podi.", p: 14 },
    { n: "Chicken Pepper Fry", d: "Chicken stir-fried with crushed black pepper, curry leaves and aromatic spices.", p: 14 },
    { n: "Chicken Chilli", d: "Crispy chicken with onions, bell peppers and Indo-Chinese chili sauce.", p: 15 },
    { n: "Lamb Ghee Roast", d: "Tender lamb slow-roasted in aromatic ghee and coastal spices.", p: 22 },
  ],
  "Tandoor": [
    { n: "Paneer Tikka Kebab", d: "Soft paneer marinated in yogurt and spices, grilled in the tandoor.", p: 16, v: 1 },
    { n: "Paneer Afghani Tikka", d: "Paneer in a creamy cashew-yogurt marinade, grilled with mild spices.", p: 16, v: 1 },
    { n: "Paneer Hariyali Kebab", d: "Paneer with mint, cilantro and fresh herbs, charred.", p: 16, v: 1 },
    { n: "Chicken Tikka Kebab", d: "Chicken marinated with yogurt and spices, grilled over charcoal.", p: 16 },
    { n: "Malai Chicken Tikka", d: "Creamy chicken marinated with cheese, cream and mild spices.", p: 16 },
    { n: "Chicken Hariyali Kebab", d: "Succulent chicken infused with green herbs, grilled in the tandoor.", p: 16 },
    { n: "Chicken Pahadi Tikka", d: "Chicken marinated with fresh herbs, mint, cilantro and cream.", p: 16 },
    { n: "Lamb Chop", d: "From the clay oven.", p: 32 },
  ],
  "Entrées": [
    { n: "Aamrai Butter Masala", d: "Your choice of protein in a rich tomato-butter sauce with aromatic spices.", p: 14, top: 1 },
    { n: "Saffron Korma", d: "Creamy saffron curry enriched with cashews, cream and mild spices. Choice of protein.", p: 14, top: 1 },
    { n: "Tikka Masala", d: "Tandoori-grilled protein in a creamy tomato-onion masala.", p: 14 },
    { n: "Vindaloo Curry", d: "A spicy, tangy Goan curry with vinegar, chilies and aromatic spices.", p: 14 },
    { n: "Kolhapuri Tadka", d: "Bold Maharashtrian curry with roasted spices and fiery Kolhapuri masala.", p: 14 },
    { n: "Aamrai Saag", d: "Creamy spinach curry with your choice of protein and traditional spices.", p: 14 },
    { n: "Chana Masala", d: "Chickpeas simmered in an onion-tomato gravy with aromatic spices.", p: 14, v: 1 },
    { n: "Shev Tamatar Saar", d: "", p: 15.99, v: 1 },
    { n: "Aamrai Egg Curry", d: "Boiled eggs in a rich, mildly spiced tomato-onion curry.", p: 16 },
    { n: "Malai Kofta", d: "Paneer and vegetable dumplings in a creamy tomato-cashew gravy.", p: 17, v: 1 },
    { n: "Malvani Fish Curry", d: "Coastal-style fish in a coconut gravy with Malvani spices.", p: 18 },
    { n: "Awadhi Goat", d: "Slow-cooked goat in a rich Lucknow-style gravy with fragrant spices.", p: 24 },
    { n: "Rogan Josh", d: "Kashmiri-style lamb curry slow-cooked with aromatic spices. Served with lamb chop.", p: 24 },
  ],
  "Biryani": [
    { n: "Hyderabadi Chicken Dum Biryani", d: "Authentic Hyderabadi-style chicken biryani with fragrant basmati rice.", p: 16, top: 1 },
    { n: "Vijayawada Boneless Dum Biryani", d: "Spicy Andhra-style boneless chicken biryani with bold regional flavours.", p: 16 },
    { n: "Hyderabadi Mutton Dum Biryani", d: "Tender mutton layered with basmati rice and slow-cooked under dum.", p: 18 },
    { n: "Paneer Biryani", d: "Marinated paneer layered with basmati rice, dum-cooked.", p: 14, v: 1 },
    { n: "Veg Dum Biryani", d: "Seasonal vegetables and basmati rice slow-cooked the traditional dum way.", p: 14, v: 1 },
  ],
  "Dal": [
    { n: "Dal Tadka", d: "Comforting lentils finished with sizzling ghee, garlic and whole spices.", p: 12, v: 1 },
    { n: "Dal Fry", d: "Yellow lentils tempered with cumin, garlic, onions and fresh herbs.", p: 12, v: 1 },
    { n: "Dal Palak", d: "Lentils cooked with fresh spinach and aromatic spices.", p: 13, v: 1 },
    { n: "Dal Makhani", d: "Black lentils and kidney beans slow-cooked with butter and cream.", p: 14, v: 1 },
    { n: "Dal Aamrai", d: "House-special slow-cooked lentils finished with butter and signature spices.", p: 14, v: 1 },
  ],
  "Breads & Rice": [
    { n: "Butter Naan", d: "Soft tandoor-baked naan brushed with butter.", p: 4, v: 1 },
    { n: "Tandoori Roti", d: "Whole-wheat flatbread baked in the clay oven.", p: 4, v: 1 },
    { n: "Rosemary Naan", d: "Soft naan infused with fresh rosemary and butter.", p: 5, v: 1 },
    { n: "Garlic Naan", d: "Fresh naan topped with garlic, herbs and butter.", p: 6, v: 1 },
    { n: "Peshawari Naan", d: "Stuffed with cashews, raisins, coconut and dry fruits.", p: 7, v: 1 },
    { n: "Steamed Rice", d: "Long-grain basmati.", p: 3, v: 1 },
    { n: "Jeera Rice", d: "Basmati tempered with roasted cumin seeds.", p: 4, v: 1 },
    { n: "Saffron Pulao", d: "Basmati cooked with saffron, dry fruits and aromatic spices.", p: 6, v: 1 },
  ],
  "Soups & Desserts": [
    { n: "Manchow Soup", d: "Hearty Indo-Chinese soup with vegetables, soy and crispy noodles.", p: 6, v: 1 },
    { n: "Sweet Corn Soup", d: "Creamy sweet corn soup with vegetables.", p: 6, v: 1 },
    { n: "Tomato Dhaniya Shorba", d: "Tomato soup with fresh cilantro, spices and black pepper.", p: 7, v: 1 },
    { n: "Mutton Soup", d: "Slow-cooked mutton broth with herbs and traditional spices.", p: 10 },
    { n: "Kala Jamun", d: "Warm fried milk dumplings in cardamom syrup.", p: 10, v: 1 },
    { n: "Rasmalai", d: "Soft cottage cheese dumplings in sweet saffron milk.", p: 10, v: 1 },
  ],
};

// Jackson local time (America/Chicago). 0 = Sunday. [open, close] 24h.
const HOURS = {
  0: [["11:00", "15:00"], ["17:00", "21:00"]],
  1: [["11:30", "21:00"]],
  2: [["11:30", "21:00"]],
  3: [["11:30", "21:00"]],
  4: [["11:30", "21:00"]],
  5: [["11:30", "21:30"]],
  6: [["11:30", "21:30"]],
};
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* ---------------- helpers ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const fmt = (t) => {
  let [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12;
  return m ? `${h}:${String(m).padStart(2, "0")}${ap}` : `${h}${ap}`;
};
const money = (p) => "$" + (Number.isInteger(p) ? p : p.toFixed(2));
function jacksonNow() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")), min: Number(get("hour")) * 60 + Number(get("minute")) };
}

/* ---------------- menu ---------------- */
const catsEl = $("#cats"), listEl = $("#menuList"), vegEl = $("#vegOnly");
const CATS = Object.keys(MENU);
let current = CATS[0];
const renderCats = () => {
  catsEl.innerHTML = CATS.map((c) => `<button class="cat" role="tab" aria-selected="${c === current}" data-c="${c}">${c}</button>`).join("");
};
function renderMenu() {
  const items = MENU[current].filter((d) => !vegEl.checked || d.v);
  listEl.innerHTML = items.length ? items.map((d, i) => `
    <div class="dish" style="animation-delay:${i * 30}ms">
      <span class="dish__n">${d.n}${d.v ? "<small>(v)</small>" : ""}${d.top ? '<i title="Most liked">★</i>' : ""}</span>
      <span class="dish__p">${money(d.p)}</span>
      ${d.d ? `<p class="dish__d">${d.d}</p>` : ""}
    </div>`).join("")
    : `<p class="menu__empty">Nothing vegetarian in this section. Try Veg Starters, Dal or Breads &amp; Rice.</p>`;
}
const select = (c, focus) => {
  current = c; renderCats(); renderMenu();
  const b = catsEl.querySelector(`[data-c="${CSS.escape(c)}"]`);
  b.scrollIntoView({ block: "nearest", inline: "center" }); if (focus) b.focus();
};
catsEl.addEventListener("click", (e) => { const b = e.target.closest(".cat"); if (b) select(b.dataset.c); });
catsEl.addEventListener("keydown", (e) => {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  select(CATS[(CATS.indexOf(current) + (e.key === "ArrowRight" ? 1 : -1) + CATS.length) % CATS.length], true);
});
vegEl.addEventListener("change", renderMenu);
renderCats(); renderMenu();

/* ---------------- hours + live status ---------------- */
(function hours() {
  const { day, min } = jacksonNow();
  $("#hours").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => {
    const t = HOURS[d].map(([o, c]) => `${fmt(o)}–${fmt(c)}`).join(", ");
    return `<tr class="${d === day ? "is-today" : ""}"><td>${DAYS[d]}</td><td>${t}</td></tr>`;
  }).join("");
  const s = $("#status"), today = HOURS[day];
  const open = today.find(([o, c]) => min >= toMin(o) && min < toMin(c));
  if (open) { s.classList.add("is-open"); s.textContent = `Open now until ${fmt(open[1])}`; return; }
  const later = today.find(([o]) => toMin(o) > min);
  if (later) { s.textContent = `Opens today at ${fmt(later[0])}`; return; }
  const d = (day + 1) % 7;
  s.textContent = `Opens tomorrow at ${fmt(HOURS[d][0][0])}`;
})();

/* ---------------- header ---------------- */
const hd = $("#hd"), tog = $(".hd__toggle"), sheet = $("#sheet");
const solid = () => hd.classList.toggle("is-solid", window.scrollY > 60 || !sheet.hidden);
addEventListener("scroll", solid, { passive: true }); solid();
const setSheet = (open) => {
  sheet.hidden = !open; tog.setAttribute("aria-expanded", open); tog.textContent = open ? "Close" : "Menu";
  document.body.style.overflow = open ? "hidden" : ""; solid();
};
tog.addEventListener("click", () => setSheet(sheet.hidden));
sheet.addEventListener("click", (e) => { if (e.target.closest("a")) setSheet(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) setSheet(false); });

/* ---------------- reveals ---------------- */
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
document.querySelectorAll(".rv, .rv-img").forEach((el) => io.observe(el));

/* ---------------- "The table": sticky photo follows the story ---------------- */
(function table() {
  const stage = [...document.querySelectorAll(".table__stage img")];
  const steps = [...document.querySelectorAll(".step")];
  const show = (k) => {
    stage.forEach((im) => im.classList.toggle("is-on", im.dataset.k === k));
    steps.forEach((st) => st.classList.toggle("is-on", st.dataset.k === k));
  };
  const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) show(e.target.dataset.k); }),
    { rootMargin: "-45% 0px -45% 0px" });
  steps.forEach((s) => so.observe(s));
  show("0");
})();

$("#yr").textContent = new Date().getFullYear();

/* ---------------- hero: the turning table, the spice burst, the travelling plates ---------------- */
(function table3d() {
  const stage = $("#stage"); if (!stage) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ALL = Object.values(MENU).flat(), find = (n) => ALL.find((d) => d.n === n);
  // stock stand-in photos until the owner shoots his own plates top-down (see README)
  const DISHES = [["Aamrai Butter Masala", "butter-masala"], ["Hyderabadi Chicken Dum Biryani", "biryani"], ["Dal Makhani", "dal-makhani"],
    ["Punjabi Samosa", "samosa"], ["Butter Naan", "naan"], ["Tikka Masala", "tikka-masala"]].map(([n, img]) => ({ ...find(n), img: `img/3d/${img}.webp` }));
  const N = DISHES.length, STEP = 360 / N;
  const tbl = $("#tbl"), card = $(".dishcard"), dots = $("#dots"), halo = $("#halo"), burstEl = $("#burst"), cv = $("#dust"), cx = cv.getContext("2d");
  $("#plates").innerHTML = DISHES.map((d, i) => `<button class="plate" style="--a:${i * STEP}deg" data-i="${i}" tabindex="-1"><img src="${d.img}" alt="${d.n}"></button>`).join("");
  dots.innerHTML = DISHES.map(() => "<i></i>").join("");
  const plates = [...stage.querySelectorAll(".plate")];
  let cur = 0, rot = 0;
  const mod = (n) => ((n % N) + N) % N;

  function show(first) {
    const i = mod(cur), d = DISHES[i];
    rot = -cur * STEP; tbl.style.setProperty("--rot", rot + "deg");
    plates.forEach((p, k) => p.classList.toggle("on", k === i));
    [...dots.children].forEach((x, k) => x.classList.toggle("on", k === i));
    $("#dNo").textContent = String(i + 1).padStart(2, "0");
    $("#dTag").textContent = d.top ? "Most liked" : d.v ? "Vegetarian" : "";
    $("#dName").textContent = d.n; $("#dDesc").textContent = d.d; $("#dPrice").textContent = money(d.p);
    $("#fly1 .fly__plate").src = d.img;
    if (!first) { card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap"); gather(); setTimeout(burst, 650); }
  }
  const go = (n) => { cur = n; show(); restart(); };
  $("#next").onclick = () => go(cur + 1);
  $("#prev").onclick = () => go(cur - 1);
  plates.forEach((p) => p.addEventListener("click", () => {
    const k = +p.dataset.i, diff = ((k - mod(cur) + N + N / 2) % N) - N / 2; // shortest way round
    if (diff) go(cur + diff);
  }));

  /* drag the table */
  let drag = null;
  stage.addEventListener("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY, on: false }; });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.on && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - drag.y)) { drag.on = true; tbl.style.transition = "none"; }
    if (drag.on) tbl.style.setProperty("--rot", rot - dx * 0.22 + "deg");
  });
  addEventListener("pointerup", (e) => {
    if (drag?.on) { tbl.style.transition = ""; const r = rot - (e.clientX - drag.x) * 0.22; go(Math.round(-r / STEP)); stage.addEventListener("click", (c) => c.stopPropagation(), { capture: true, once: true }); }
    drag = null;
  });

  /* 3D tilt with the pointer */
  stage.addEventListener("pointermove", (e) => {
    if (drag?.on || scrollY > 2) return;
    const r = stage.getBoundingClientRect();
    tbl.style.setProperty("--tx", ((e.clientY - r.top) / r.height - 0.5) * -10 + "deg");
    tbl.style.setProperty("--ty", ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg");
  });
  stage.addEventListener("pointerleave", () => { tbl.style.setProperty("--tx", "0deg"); tbl.style.setProperty("--ty", "0deg"); });

  /* autoplay, paused on hover, off-screen or for reduced motion */
  let timer;
  const restart = () => { clearInterval(timer); if (!calm) timer = setInterval(() => { if (!document.hidden && scrollY < innerHeight * 0.5 && !stage.matches(":hover") && !card.matches(":hover")) go(cur + 1); }, 6500); };

  /* spice burst: whole spices spiral out of the dish and keep floating round it */
  const SPRITES = [["chili", .34], ["anise", .13], ["leaf", .22], ["cardamom", .1], ["chili-dry", .3], ["anise-2", .12], ["cinnamon", .24],
    ["leaf", .17], ["chili-2", .26], ["cardamom-2", .09], ["anise-3", .12], ["cardamom", .08]];
  const slot = () => { const r = halo.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: plates[0].offsetWidth * 1.12 }; };
  function gather() {
    [...burstEl.children].forEach((el) => el.animate([{}, { transform: "translate(0,0) scale(.2) rotate(-300deg)", opacity: 0 }],
      { duration: 500, easing: "cubic-bezier(.6,0,.8,.4)", fill: "forwards" }).onfinish = () => el.remove());
  }
  function burst() {
    const P = plates[0].offsetWidth, base = Math.random() * Math.PI * 2;
    SPRITES.forEach(([src, size], k) => {
      const i = document.createElement("i"), img = new Image();
      img.src = `img/3d/${src}.webp`; img.alt = ""; img.style.width = size * P + "px";
      img.style.setProperty("--bd", 3.5 + Math.random() * 3 + "s"); img.style.rotate = Math.random() * 360 + "deg";
      i.append(img); burstEl.append(i);
      const th = base + (k / SPRITES.length) * Math.PI * 2 + (Math.random() - 0.5) * 0.4, dist = P * (0.66 + Math.random() * 0.36);
      const frames = [];
      for (let s = 0; s <= 16; s++) {
        const t = s / 16, e = 1 - Math.pow(1 - t, 3), a = th - (1 - e) * 2.6, r = dist * e;
        frames.push({ transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(${0.25 + 0.75 * e}) rotate(${(1 - e) * 560}deg)`, opacity: Math.min(1, t * 4) });
      }
      i.animate(frames, { duration: calm ? 0 : 1500, delay: calm ? 0 : k * 35, easing: "linear", fill: "both" });
    });
    if (!calm) dust();
  }

  /* spice powder: turmeric, chilli, cumin and coriander swirling out in a cloud */
  let parts = [], raf = 0;
  const COLS = ["#e1a62b", "#c8501f", "#9e2d16", "#7b5231", "#d9b56a", "#5f7a2e"];
  function size() { const r = stage.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2); cv.width = r.width * dpr; cv.height = r.height * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function dust() {
    const r = stage.getBoundingClientRect(), s = slot(), ox = s.x - r.left, oy = s.y - r.top, R = s.w / 2;
    for (let k = 0; k < 420; k++) {
      const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 7.5, sw = 0.55 + Math.random() * 0.5;
      parts.push({ x: ox + Math.cos(a) * R * 0.5, y: oy + Math.sin(a) * R * 0.5, vx: Math.cos(a) * v - Math.sin(a) * v * sw, vy: Math.sin(a) * v + Math.cos(a) * v * sw,
        s: 0.6 + Math.random() * 2.4, c: COLS[k % COLS.length], life: 0, max: 70 + Math.random() * 80, cloud: k < 14 });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter((p) => p.life < p.max);
    for (const p of parts) {
      p.life++; p.x += p.vx; p.y += p.vy; p.vx *= 0.94; p.vy *= 0.94; p.vy += 0.015;
      const f = 1 - p.life / p.max;
      if (p.cloud) { // soft coloured puff
        const rad = 30 + p.life * 1.6, g = cx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
        g.addColorStop(0, p.c + "33"); g.addColorStop(1, p.c + "00");
        cx.globalAlpha = f; cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, p.y, rad, 0, 7); cx.fill();
      } else { cx.globalAlpha = Math.min(1, f * 1.6); cx.fillStyle = p.c; cx.fillRect(p.x, p.y, p.s, p.s); }
    }
    cx.globalAlpha = 1;
    raf = parts.length ? requestAnimationFrame(tick) : 0;
  }
  addEventListener("resize", size); size();

  show(true);
  plates[0].classList.add("drop");
  setTimeout(() => { plates[0].classList.remove("drop"); }, 1300);
  setTimeout(burst, calm ? 0 : 950);
  restart();

  /* travelling plates: lift off a dock and fly, spinning on a curve, to the next dock as you scroll */
  const rectOf = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, s: r.top + scrollY + r.height / 2 - innerHeight / 2 }; };
  const heroDock = () => ({ ...slot(), s: 0 });
  const TRAVEL = [
    { el: $("#fly1"), docks: [heroDock, () => rectOf($(".dock--grove"))], arc: 1 },
    { el: $("#fly2"), docks: [() => rectOf($(".dock--sunday")), () => rectOf($(".dock--menu"))], arc: -1 },
  ];
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function fly() {
    const y = scrollY;
    stage.classList.toggle("parked", y > 2);
    if (y > 2) { tbl.style.setProperty("--tx", "0deg"); tbl.style.setProperty("--ty", "0deg"); }
    for (const tr of TRAVEL) {
      const [a, b] = tr.docks.map((f) => f());
      const t = Math.max(0, Math.min(1, (y - a.s) / (b.s - a.s))), e = ease(t);
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1, bend = Math.sin(Math.PI * e) * len * 0.28 * tr.arc;
      const x = a.x + dx * e - (dy / len) * bend, yy = a.y + dy * e + (dx / len) * bend, w = a.w + (b.w - a.w) * e;
      const spin = calm ? 0 : (y - a.s) * 0.14;
      tr.el.style.transform = `translate(${x}px,${yy}px) scale(${w / 100}) rotate(${spin}deg) translate(-50px,-50px)`;
      tr.el.style.setProperty("--o", Math.sin(Math.PI * t).toFixed(3));
      tr.el.classList.toggle("on", tr.el.id === "fly1" ? y > 2 : true);
    }
  }
  addEventListener("scroll", fly, { passive: true }); addEventListener("resize", fly); fly();
  addEventListener("load", fly);
})();
