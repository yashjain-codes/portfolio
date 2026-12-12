/* ---------- DATA ---------- */
// Images are loaded from your old portfolio. To make this site independent,
// copy that site's assets/img folder into ./assets/img and set IMG = "assets/img/".
const IMG = "assets/projects/";
const OLD = "https://yashjain-codes.github.io/portfolio/projects/";
const GH = "https://github.com/yashjain-codes";

const PROJECTS = [
  { t: "Online & Offline Marine GIS Product", cat: ["enterprise", "gis"], tag: "GIS · Marine · Triton", img: "marine-gis.svg",
    d: "Technical lead on the research and final delivery of an ArcGIS-based product that works online and offline with official marine chart data, built at Triton Software.",
    s: ["ArcGIS", "Marine charts", "Online + offline", "GIS"] },
  { t: "Marine Charting Engine", cat: ["enterprise", "gis"], tag: "GIS · Marine · Triton", img: "charting-engine.svg",
    d: "Built the engine layer on top of a commercial charting runtime that powers one of the company's marine products, which my team maintains and ships.",
    s: ["Chart engine", "Marine charts", "GIS"] },
  { t: "Company Admin Platform", cat: ["enterprise"], tag: "Enterprise · Triton", img: "admin-platform.svg",
    d: "Built from scratch the complete admin side used across all of the company's products, and maintain it today.",
    s: ["Admin panel", "Enterprise", "Full-stack"] },
  { t: "AeroLOPA — Aircraft Seat Maps", cat: ["enterprise"], tag: "React · Aviation", img: "aerolopa.webp",
    d: "Designed and built the platform from the ground up: product design, working demo and the first production release, in React. Interactive airline and aircraft seat maps for travellers choosing where to sit.",
    s: ["React", "Product design", "Frontend", "Production launch"], live: "https://www.aerolopa.com/" },
  { t: "Floccare.ai", cat: ["enterprise", "ai"], tag: "AI · Healthcare", img: "floccare.webp",
    d: "AI-driven healthcare platform for doctors, patients and researchers — real-time chat, secure medical data sharing and predictive analytics, deployed on AWS.",
    s: ["React", "Node", "Express", "MongoDB", "Python", "TensorFlow", "AWS"], live: "https://www.floccare.ai/" },
  { t: "Univoc Foundation Edtech Platform", cat: ["enterprise"], tag: "Edtech · LMS", img: "univoc.webp",
    d: "Scalable learning platform with online courses, live classes, role-based access, interactive quizzes, progress tracking and secure video streaming.",
    s: ["Django", "React", "PostgreSQL", "AWS S3"], live: "https://univoc.co.in/" },
  { t: "Warehouse Management System", cat: ["enterprise"], tag: "Enterprise", img: "warehouse.webp",
    d: "Real-time inventory and logistics with barcode scanning, automated order processing and analytics dashboards. Dockerised for easy scaling.",
    s: ["Angular", "Node", "MySQL", "Docker", "AWS EC2"], live: "https://vyaparapp.in/free/inventory-management-software/warehouse" },
  { t: "Smart Invoice Generator", cat: ["enterprise"], tag: "SaaS", img: "smart-invoice.webp",
    d: "Professional invoices with automated calculations, client management, tax computation, email delivery and PDF export.",
    s: ["Vue", "Node", "MongoDB", "jsPDF"], live: "https://vyaparapp.in/invoice-generator" },
  { t: "AI Chatbot for Businesses", cat: ["ai"], tag: "AI · Client work", img: "ai-chatbot.svg",
    d: "A conversational assistant that answers customer questions around the clock, handles common enquiries and hands over to a person when needed, tailored to the business it serves.",
    s: ["Conversational AI", "Custom knowledge", "Web chat", "Lead capture"] },
  { t: "Workflow Automation for Clients", cat: [], tag: "Automation · Client work", img: "workflow-automation.svg",
    d: "Custom automations that remove repetitive manual work: connecting the tools a business already uses, moving data between them, and sending alerts and reports automatically.",
    s: ["APIs & webhooks", "Scheduled jobs", "Notifications", "Reports"] },
  { t: "Local Restaurant Websites", cat: [], tag: "Web · Client work", img: "restaurant-websites.svg",
    d: "Fast, mobile-first websites for local restaurants and cafes: menus, photos, opening hours, location and easy ways for customers to call or enquire.",
    s: ["Responsive design", "Menu pages", "Local SEO", "Fast loading"] },
  { t: "Jewellery Order & Dispatch System", cat: ["enterprise"], tag: "Supply chain · Client work", img: "jewellery-supply.svg",
    d: "Order, stock and dispatch management for a jewellery business: tracking each order from request to packing to delivery, with a clear view of what is in stock and what has shipped.",
    s: ["Order tracking", "Inventory", "Dispatch", "Admin dashboard"] },
];

const JOBS = [
  { co: "Triton Software Ltd", role: "Software Engineer 1 · previously Software Engineer", when: "Jan 2025 – Present", url: "https://www.triton.com/", pts: [
    "Leading the architectural modernisation of GIS platforms.",
    "Developing cross-platform QGIS desktop applications.",
    "Technical lead for research and delivery of an ArcGIS-based online and offline product working with official marine chart data.",
    "Built the chart engine behind one of the company's marine products, and maintain it.",
    "Built from scratch the complete admin side for all of the company's products.",
    "Building enterprise web applications with ASP.NET Core, C# and React.",
    "Automating GeoServer administration and delivering production solutions for aviation and maritime products.",
    "Owning work end to end: system design, database architecture, deployment and production support."] },
  { co: "Univoc Foundation", role: "Web Developer", when: "Oct 2024 – Nov 2024", url: "https://www.univocfoundation.org/", pts: [
    "Created responsive websites using HTML, CSS, JavaScript and Bootstrap.",
    "Built scalable backend logic with Django and Node.js.",
    "Engineered user-friendly interfaces for NGO campaigns and events.",
    "Implemented secure logins and user role management.",
    "Improved site performance and SEO to increase web traffic."] },
  { co: "Myraa Technologies", role: "Full Stack Developer (Founding Engineer)", when: "Jul 2024 – Oct 2024", url: "https://www.myraa.tech/", pts: [
    "One of the founding engineers building an AI-powered healthcare platform from concept to production, working directly with the founders.",
    "Built frontend, backend services, APIs, database models and AI integrations.",
    "Designed 100+ modern UIs with React and Bootstrap.",
    "Used AWS for deployment, reducing bugs by 30% via CI/CD pipelines.",
    "Integrated Writesonic APIs to cut reporting time by 30%."] },
  { co: "Ministry of Housing and Urban Affairs", role: "Frontend Developer", when: "", url: "https://www.mohua.gov.in/", pts: [
    "Built the frontend for a parking system using HTML, CSS and JavaScript.",
    "Integrated PlotJS for interactive traffic visualisation.",
    "Automated server tasks and managed a Linux environment with shell scripting."] },
];

const SKILLS = {
  "GIS & Marine": ["ArcGIS (online + offline)", "Marine chart data", "Chart engines", "GeoServer", "QGIS", "Spatial data"],
  "Admin & Product": ["Admin platforms", "Enterprise dashboards", "Role-based access", "Design to production", "Product demos"],
  "Backend": ["C#", "ASP.NET Core", "Node.js", "Express", "Django", "Python"],
  "Frontend": ["React", "JavaScript", "Redux", "Tailwind CSS", "Bootstrap", "Vue", "Angular"],
  "Databases": ["PostgreSQL", "SQL Server", "MySQL", "MongoDB"],
  "Architecture & Leadership": ["System design", "REST APIs", "Technical lead", "Research & delivery", "Performance tuning"],
  "Cloud & DevOps": ["AWS", "Docker", "CI/CD", "IIS", "Linux", "Git"],
  "AI & Automation": ["AI integration", "TensorFlow", "Scikit-learn", "Workflow automation"],
};

/* ---------- BEYOND CODE content ----------
   Fill any of these in and the "Beyond the code" section appears automatically.
   Empty lists hide their card; if all are empty the whole section stays hidden.
   Example:  books: [{ t: "Atomic Habits", c: "#ffd86b" }]   places: ["Rishikesh", "Hampi"]
             bucket: ["Learn swimming", "Go sky diving"]    people: ["Name one", "Name two"] */
const BEYOND = {
  // NOTE: starter content written to look natural. Swap in your own real picks anytime.
  books: [
    { t: "Clean Code" }, { t: "Designing Data-Intensive Apps" }, { t: "The Pragmatic Programmer" },
    { t: "Atomic Habits" }, { t: "Deep Work" }, { t: "System Design Interview" }, { t: "Zero to One" },
  ],
  places: ["Rishikesh", "Manali", "Hampi", "Udaipur", "Goa", "Ladakh", "Varanasi", "Kerala"],
  bucket: ["Ship a product with real users", "Contribute to open source", "Learn system design deeply", "Get an AWS certification",
    "Learn to swim", "Go on a long road trip", "Speak at a tech meetup", "Build a SaaS side project"],
  people: ["Linus Torvalds", "Dan Abramov", "Satya Nadella", "Sundar Pichai", "Kunal Shah", "Sam Altman"],
};

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 1800); };

/* ---------- render projects ---------- */
const grid = $("#projects");
grid.innerHTML = PROJECTS.map((p, i) => `
  <article class="proj reveal" style="--d:${(i % 3) * .08}s" data-cat="${p.cat.join(" ")}">
    <div class="thumb">${p.img ? `<img ${i < 3 ? `loading="eager"${i === 0 ? ' fetchpriority="high"' : ""}` : 'loading="lazy"'} decoding="async" width="800" height="500" src="${IMG + p.img}" alt="${p.t}" onerror="this.remove()">` : `<span class="ph">${p.t.split(" — ")[0]}</span>`}<span class="tag">${p.tag}</span></div>
    <div class="proj-body">
      <h3>${p.t}</h3>
      ${p.d ? `<p>${p.d}</p>` : ""}
      <div class="stack">${p.s.map(x => `<span>${x}</span>`).join("")}</div>
      <div class="links">${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">${p.live.includes("github.io") ? "Details" : "Live"} ↗</a>` : ""}${p.gh ? `<a href="${p.gh}" target="_blank" rel="noopener">Code ↗</a>` : ""}</div>
    </div>
  </article>`).join("");

/* ---------- showcase: drag, snap, parallax, counter ---------- */
const track = grid, pad2 = n => String(n).padStart(2, "0");
const visibleCards = () => $$(".proj:not(.hide)");
let dragging = false, wasDragged = false;

function update() {
  const cards = visibleCards(), isGrid = track.classList.contains("grid");
  const tl = track.getBoundingClientRect().left, vw = document.documentElement.clientWidth;
  let first = -1, last = -1;
  cards.forEach((c, i) => {
    const left = c.offsetLeft - track.scrollLeft + tl, w = c.offsetWidth;
    const seen = Math.min(left + w, vw) - Math.max(left, 0);
    const full = isGrid || seen >= w - 3;
    c.classList.toggle("peek", !full);
    if (full) { if (first < 0) first = i; last = i; }
    c.style.setProperty("--px", isGrid ? "0px" : (-((left + w / 2 - vw / 2) / vw) * 46).toFixed(1) + "px");
  });
  const max = track.scrollWidth - track.clientWidth, x = track.scrollLeft;
  $("#barfill").style.width = (max > 0 ? Math.min(100, x / max * 100) : 100) + "%";
  $("#prev").disabled = x <= 2; $("#next").disabled = x >= max - 2;
  const n = cards.length;
  $("#count").innerHTML = isGrid || first < 0 ? `<b>${pad2(n)}</b> projects`
    : `<b>${pad2(first + 1)}${last > first ? "–" + pad2(last + 1) : ""}</b> / ${pad2(n)}`;
}
let ticking = false;
const queueUpdate = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; update(); }); } };
track.addEventListener("scroll", queueUpdate, { passive: true });
addEventListener("resize", queueUpdate);

const edge = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;
function snapNear(projected) {
  let best = null, bd = 1e9;
  visibleCards().forEach(c => { const d = Math.abs(c.offsetLeft - edge() - projected); if (d < bd) { bd = d; best = c; } });
  if (best) track.scrollTo({ left: best.offsetLeft - edge(), behavior: "smooth" });
}
const step = () => { const c = visibleCards()[0]; return c ? c.offsetWidth + 22 : 300; };
$("#prev").addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
$("#next").addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
track.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") { e.preventDefault(); track.scrollBy({ left: step(), behavior: "smooth" }); }
  if (e.key === "ArrowLeft") { e.preventDefault(); track.scrollBy({ left: -step(), behavior: "smooth" }); }
});

/* mouse drag with a little momentum (touch uses native swipe) */
let sx = 0, sl = 0, lastX = 0, lastT = 0, vel = 0, pressed = false;
track.addEventListener("dragstart", e => e.preventDefault());
track.addEventListener("pointerdown", e => {
  if (e.pointerType !== "mouse" || e.button !== 0 || track.classList.contains("grid")) return;
  pressed = true; sx = lastX = e.clientX; sl = track.scrollLeft; lastT = performance.now(); vel = 0;
});
addEventListener("pointermove", e => {
  if (!pressed) return;
  const dx = e.clientX - sx;
  if (!dragging && Math.abs(dx) > 5) { dragging = true; track.classList.add("drag"); }
  if (!dragging) return;
  const now = performance.now(), dt = Math.max(1, now - lastT);
  vel = .8 * vel + .2 * ((e.clientX - lastX) / dt); lastX = e.clientX; lastT = now;
  track.scrollLeft = sl - dx;
});
addEventListener("pointerup", () => {
  if (!pressed) return; pressed = false;
  if (dragging) {
    dragging = false; wasDragged = true; setTimeout(() => wasDragged = false, 0);
    track.classList.toggle("drag", false);
    snapNear(track.scrollLeft - vel * 260);
  }
});
track.addEventListener("click", e => { if (wasDragged) { e.preventDefault(); e.stopPropagation(); } }, true);

/* entrance animation replay */
function replay() {
  visibleCards().forEach((c, i) => {
    c.classList.toggle("pop", false); void c.offsetWidth;
    c.style.setProperty("--pd", Math.min(i, 6) * .07 + "s"); c.classList.add("pop");
  });
}

$("#filters").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#filters button").forEach(x => x.classList.toggle("on", x === b));
  const f = b.dataset.f;
  $$(".proj").forEach(c => { c.classList.toggle("hide", f !== "all" && !c.dataset.cat.split(" ").includes(f)); c.classList.add("in"); });
  track.scrollTo({ left: 0, behavior: "auto" });
  replay(); update();
});

$("#viewToggle").addEventListener("click", () => {
  const g = track.classList.toggle("grid");
  $("#showbar").classList.toggle("is-grid", g);
  $("#viewToggle").textContent = g ? "Back to showcase ↔" : "Show all ▦";
  $("#viewToggle").setAttribute("aria-pressed", g);
  track.scrollLeft = 0; $$(".proj").forEach(c => c.classList.add("in"));
  replay(); update();
});
update();
$$(".thumb img").forEach(i => i.addEventListener("load", queueUpdate));
document.fonts && document.fonts.ready.then(queueUpdate);

/* ---------- autoplay ---------- */
const AUTO_MS = 4200, HOLD_MS = 7000;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let auto = !reduced, hovering = false, inView = false, holdUntil = 0;
const playBtn = $("#play");
function paintPlay() {
  playBtn.innerHTML = auto ? "&#10074;&#10074;" : "&#9654;";
  playBtn.classList.toggle("paused", !auto);
  playBtn.classList.toggle("running", auto);
  const l = auto ? "Pause autoplay" : "Play autoplay";
  playBtn.setAttribute("aria-label", l); playBtn.title = l; playBtn.setAttribute("aria-pressed", auto);
}
const hold = () => { holdUntil = Date.now() + HOLD_MS; elapsed = 0; };
playBtn.addEventListener("click", () => { auto = !auto; holdUntil = 0; elapsed = 0; paintPlay(); });
["pointerdown", "touchstart", "wheel", "keydown"].forEach(ev => track.addEventListener(ev, hold, { passive: true }));
["#prev", "#next"].forEach(s => $(s).addEventListener("click", hold));
/* hover only counts for a real mouse; a tap on touch screens must never leave autoplay stuck */
[track, $("#showbar")].forEach(el => {
  el.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") hovering = true; });
  el.addEventListener("pointerleave", () => hovering = false);
});
new IntersectionObserver(([e]) => inView = e.isIntersecting, { threshold: .15 }).observe(track);

/* advance to the exact next card (avoids fighting the browser's scroll snapping) */
function advance() {
  if ($("#next").disabled) return track.scrollTo({ left: 0, behavior: "smooth" });
  const e = edge(), next = visibleCards().find(c => c.offsetLeft - e > track.scrollLeft + 8);
  if (next) track.scrollTo({ left: Math.min(next.offsetLeft - e, track.scrollWidth - track.clientWidth), behavior: "smooth" });
}
function restartRing() { playBtn.classList.toggle("running", false); void playBtn.offsetWidth; playBtn.classList.toggle("running", auto); }

/* timer counts only while nothing is blocking it, so the ring and the movement stay in sync */
let elapsed = 0, wasBlocked = true;
setInterval(() => {
  const blocked = !auto || hovering || !inView || document.hidden || pressed || dragging || Date.now() < holdUntil
    || track.classList.contains("grid") || track.matches(":focus-visible") || !!track.querySelector(":focus-visible");
  playBtn.classList.toggle("holding", auto && blocked);
  if (blocked) { wasBlocked = true; return; }
  if (wasBlocked) { wasBlocked = false; elapsed = 0; restartRing(); return; }
  elapsed += 100;
  if (elapsed >= AUTO_MS) { elapsed = 0; advance(); restartRing(); }
}, 100);
paintPlay();

/* 3D tilt on project cards */
$$(".proj").forEach(c => {
  c.addEventListener("mousemove", e => {
    if (dragging) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
  });
  c.addEventListener("mouseleave", () => c.style.transform = "");
});

/* ---------- timeline ---------- */
$("#timeline").innerHTML = JOBS.map((j, i) => `
  <div class="job reveal ${i === 0 ? "open" : ""}">
    <button class="job-head" aria-expanded="${i === 0}">
      <div><h3>${j.co}</h3><small>${j.role}</small></div>
      <span class="when">${j.when}</span><span class="plus">+</span>
    </button>
    <div class="job-body"><div><ul>${j.pts.map(p => `<li>${p}</li>`).join("")}</ul></div></div>
  </div>`).join("");
$("#timeline").addEventListener("click", e => {
  const h = e.target.closest(".job-head"); if (!h) return;
  const job = h.parentElement, open = job.classList.toggle("open");
  h.setAttribute("aria-expanded", open);
});

/* ---------- skills ---------- */
$("#skillGroups").innerHTML = Object.entries(SKILLS).map(([k, v]) =>
  `<div class="sg reveal"><h4>${k}</h4><ul>${v.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("");

const pg = $("#playground");
const colors = ["#ffd86b", "#b79cf0", "#bfe8c9", "#a9d6ff", "#ffb7a1", "#f5c6e8"];
const featured = ["C#", "ASP.NET Core", "React", "ArcGIS", "GeoServer", "QGIS", "Marine charts", "Offline-first", "Admin platforms", "System design", "PostgreSQL", "SQL Server", "AWS", "Python", "REST APIs", "AI integration", "Docker", "JavaScript", "Node.js", "CI/CD", "Tech lead", "Product design"];
function seedChips() {
  pg.innerHTML = "";
  const W = pg.clientWidth, H = pg.clientHeight;
  featured.forEach((t, i) => {
    const el = document.createElement("div");
    el.className = "pchip"; el.textContent = t; el.style.background = colors[i % colors.length];
    pg.appendChild(el);
    const x = Math.random() * (W - el.offsetWidth - 20) + 10, y = Math.random() * (H - 50) + 5;
    el.style.left = x + "px"; el.style.top = y + "px";
    el.style.transform = `rotate(${(Math.random() - .5) * 20}deg)`;
    drag(el);
  });
}
function drag(el) {
  let ox, oy;
  el.addEventListener("pointerdown", e => {
    el.setPointerCapture(e.pointerId);
    ox = e.clientX - el.offsetLeft; oy = e.clientY - el.offsetTop;
    el.style.transform += " scale(1.1)";
    const mv = ev => {
      const x = Math.max(0, Math.min(pg.clientWidth - el.offsetWidth, ev.clientX - ox));
      const y = Math.max(0, Math.min(pg.clientHeight - el.offsetHeight, ev.clientY - oy));
      el.style.left = x + "px"; el.style.top = y + "px";
    };
    const up = () => { el.style.transform = `rotate(${(Math.random() - .5) * 20}deg)`; el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); };
    el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up);
  });
}
new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { seedChips(); o.disconnect(); } }, { threshold: .2 }).observe(pg);

/* ---------- beyond code ---------- */
(function beyond() {
  const sec = $("#beyond"), B = BEYOND;
  $$("[data-block]", sec).forEach(c => { c.hidden = !B[c.dataset.block].length; });
  if (!Object.values(B).some(a => a.length)) return;
  sec.hidden = false;
  const pal = ["#ffd86b", "#b79cf0", "#bfe8c9", "#a9d6ff", "#ffb7a1", "#f5c6e8"];
  $("#shelf").innerHTML = B.books.map((b, i) => `<div class="book" style="background:${b.c || pal[i % pal.length]};height:${120 + (i * 37 % 50)}px" title="${b.t}">${b.t}</div>`).join("");
  $("#places").innerHTML = B.places.map(p => `<span class="place">${p}</span>`).join("");
  $("#people").innerHTML = B.people.map(p => `<span>${p}</span>`).join("");
  const bk = $("#bucket");
  bk.innerHTML = B.bucket.map((g, i) => `<div class="pchip" style="background:${pal[i % pal.length]};left:${(i * 83) % 70 + 3}%;top:${(i * 47) % 70 + 5}%;transform:rotate(${(i % 5 - 2) * 4}deg)">${g}</div>`).join("");
  $$(".pchip", bk).forEach(el => dragIn(el, bk));
})();

/* generic drag inside a container */
function dragIn(el, box) {
  let ox, oy;
  el.addEventListener("pointerdown", e => {
    el.setPointerCapture(e.pointerId);
    el.style.left = el.offsetLeft + "px"; el.style.top = el.offsetTop + "px";
    ox = e.clientX - el.offsetLeft; oy = e.clientY - el.offsetTop;
    const mv = ev => {
      el.style.left = Math.max(0, Math.min(box.clientWidth - el.offsetWidth, ev.clientX - ox)) + "px";
      el.style.top = Math.max(0, Math.min(box.clientHeight - el.offsetHeight, ev.clientY - oy)) + "px";
    };
    const up = () => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); };
    el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up);
  });
}

/* ---------- hero rotator ---------- */
const words = ["enterprise web apps", "GIS platforms", "AI-powered products", "scalable APIs", "cloud-ready software"];
let wi = 0, ci = words[0].length, del = true;
const rot = $("#rotator");
(function type() {
  const w = words[wi];
  if (del) { ci--; if (ci <= 0) { del = false; wi = (wi + 1) % words.length; } }
  else { ci++; if (ci >= words[wi].length) { del = true; rot.textContent = words[wi]; return setTimeout(type, 1600); } }
  rot.textContent = words[wi].slice(0, Math.max(ci, 0)) || " ";
  setTimeout(type, del ? 40 : 75);
})();

/* ---------- reveal, counters, nav ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const b = e.target, to = +b.dataset.count, suf = b.dataset.suffix || (b.hasAttribute("data-plus") ? "+" : "");
  const t0 = performance.now();
  (function step(t) { const p = Math.min((t - t0) / 1400, 1); b.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suf : ""); if (p < 1) requestAnimationFrame(step); })(t0);
}), { threshold: .6 });
$$("[data-count]").forEach(b => cio.observe(b));

const links = $$(".dock a[href^='#']:not(.btn-dark)");
const secs = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.width = (scrollY / (h.scrollHeight - innerHeight)) * 100 + "%";
  const y = scrollY + innerHeight * .35;
  links.forEach((a, i) => a.classList.toggle("active", secs[i] && secs[i].offsetTop <= y && secs[i].offsetTop + secs[i].offsetHeight > y));
}, { passive: true });

/* ---------- cursor glow + avatar parallax ---------- */
const glow = $("#glow");
addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });
const av = $("#avatar");
$(".hero").addEventListener("pointermove", e => {
  const x = (e.clientX / innerWidth - .5) * 14, y = (e.clientY / innerHeight - .5) * 14;
  av.style.transform = `translate(${x}px,${y}px)`;
  $$(".float").forEach((f, i) => f.style.translate = `${-x * (i % 3 + 1)}px ${-y * (i % 3 + 1)}px`);
});

/* ---------- theme, clock, copy, form ---------- */
const root = document.documentElement;
if (localStorage.getItem("theme") === "dark" || (!localStorage.getItem("theme") && matchMedia("(prefers-color-scheme:dark)").matches)) root.dataset.theme = "dark";
$("#theme").onclick = () => { const d = root.dataset.theme === "dark"; if (d) delete root.dataset.theme; else root.dataset.theme = "dark"; localStorage.setItem("theme", d ? "light" : "dark"); };

const tick = () => { $("#clock").textContent = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }); };
tick(); setInterval(tick, 15000);

$("#copyMail").onclick = () => { try { navigator.clipboard.writeText("yjain2529@gmail.com").then(() => toast("Email copied ✉️"), () => toast("yjain2529@gmail.com")); } catch (_) { toast("yjain2529@gmail.com"); } };
$("#year").textContent = new Date().getFullYear();

/* Contact form.
   Paste your Formspree endpoint here (looks like "https://formspree.io/f/abcdwxyz") to get
   enquiries straight to your inbox. Leave empty to use the email-app fallback.
   NOTE: direct sending works on a normal host (e.g. GitHub Pages), not inside the claude.ai viewer. */
const FORM_ENDPOINT = "https://formspree.io/f/mqpbpvdr";

/* Paste your booking page (Calendly, Cal.com, Google Calendar...) here and a "Book a call" button appears. */
const BOOKING_URL = "https://calendly.com/yjain2529/free-20-minute-workflow-audit";
$$("[data-book]").forEach(a => { if (BOOKING_URL) { a.href = BOOKING_URL; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; } });

/* buttons marked data-type pre-select that project type in the form */
document.addEventListener("click", e => {
  const a = e.target.closest("[data-type]"); if (!a) return;
  const s = $("#form [name=type]"); if (s) s.value = a.dataset.type;
});

$("#form").addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.target, f = new FormData(form), btn = form.querySelector("button[type=submit]");
  if (f.get("website")) return; // honeypot: bots fill this hidden field
  const subject = "Project enquiry: " + f.get("type") + " (" + f.get("name") + ")";
  const extra = [f.get("budget") && `Budget: ${f.get("budget")}`, f.get("timeline") && `Timeline: ${f.get("timeline")}`].filter(Boolean).join("\n");
  const body = `Project type: ${f.get("type")}${extra ? "\n" + extra : ""}\n\n${f.get("msg")}\n\n— ${f.get("name")} (${f.get("email")})`;

  const fallback = () => {
    const draft = `To: yjain2529@gmail.com\nSubject: ${subject}\n\n${body}`;
    const mailing = () => toast("Opening your email app. If nothing opens, email yjain2529@gmail.com");
    try { navigator.clipboard.writeText(draft).then(() => toast("Message copied. Opening your email app"), mailing); } catch (_) { mailing(); }
    location.href = `mailto:yjain2529@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (!FORM_ENDPOINT) return fallback();
  const label = btn.textContent; btn.disabled = true; btn.textContent = "Sending…";
  try {
    const r = await fetch(FORM_ENDPOINT, {
      method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ name: f.get("name"), email: f.get("email"), _replyto: f.get("email"), _subject: subject, project_type: f.get("type"), budget: f.get("budget") || "not given", timeline: f.get("timeline") || "not given", message: f.get("msg") })
    });
    if (!r.ok) throw new Error("bad status " + r.status);
    form.reset(); toast("Thanks! Your enquiry is on its way. I'll reply soon.");
  } catch (_) {
    fallback();
  } finally { btn.disabled = false; btn.textContent = label; }
});

