const RATE = 100;
const OAK_MAKE = 1.5;
const DAY = 8;

const SCOPE_SHORT = {
  make: "make in the workshop",
  fit: "fit on site",
  both: "make and fit",
};

const DRAWINGS = {
  straight: {
    title: "DRG 01  ·  STRAIGHT FLIGHT",
    note: "RISE AND GOING CONSTANT",
  },
  quarter: {
    title: "DRG 02  ·  QUARTER TURN",
    note: "WINDERS CUT TO THE TURN",
  },
  curved: {
    title: "DRG 03  ·  CURVED FLIGHT",
    note: "MEASURE BEFORE A FIRM PRICE",
  },
};

const JOBS = [
  {
    group: "Stairs",
    id: "straight",
    name: "Straight staircase",
    blurb: "One straight flight with newels, a handrail and spindles.",
    unit: "flight",
    units: "flights",
    qty: 1,
    step: 1,
    min: 1,
    make: 24,
    fit: 12,
    timber: true,
    scopes: ["make", "fit", "both"],
    basis:
      "A simple straight flight is often made in a couple of days, with about another day for newels, a handrail and spindles, then a day or two to fit. Hardwood takes a little longer than softwood.",
  },
  {
    group: "Stairs",
    id: "quarter",
    name: "Quarter-turn with winders",
    blurb: "An L-shaped flight. The winders are each a different shape.",
    unit: "flight",
    units: "flights",
    qty: 1,
    step: 1,
    min: 1,
    make: 36,
    fit: 20,
    timber: true,
    scopes: ["make", "fit", "both"],
    basis:
      "Fitting a quarter-turn is usually two or three days. Making sits above a straight flight, because each winder is a different shape.",
  },
  {
    group: "Stairs",
    id: "half",
    name: "Half-turn with a landing",
    blurb: "Two flights and a half landing. The usual dog-leg.",
    unit: "flight",
    units: "flights",
    qty: 1,
    step: 1,
    min: 1,
    make: 44,
    fit: 24,
    timber: true,
    scopes: ["make", "fit", "both"],
    basis:
      "A dog-leg is two runs, the landing and an extra newel: about five or six days to make, and around three days to fit.",
  },
  {
    group: "Stairs",
    id: "curved",
    name: "Curved or helical staircase",
    blurb: "A swept, curved or helical flight. A guide, then a site measure.",
    unit: "flight",
    units: "flights",
    qty: 1,
    step: 1,
    min: 1,
    make: 80,
    fit: 24,
    timber: true,
    caution: true,
    scopes: ["make", "fit", "both"],
    basis:
      "A curved or helical flight is one-off work. This guide is a start. Paul would measure before the price is firm.",
  },
  {
    group: "Stairs",
    id: "balustrade",
    name: "Handrail and balustrade",
    blurb: "Newels, a handrail and spindles to a flight that is already there.",
    unit: "run",
    units: "runs",
    qty: 1,
    step: 1,
    min: 1,
    make: 8,
    fit: 6,
    timber: true,
    scopes: ["make", "fit", "both"],
    basis:
      "A straight run of newels, handrail and spindles is about a day to make, and half a day to a day to fit.",
  },
  {
    group: "Windows",
    id: "casement",
    name: "Casement window",
    blurb: "One timber casement: frame, sash and ironmongery.",
    unit: "window",
    units: "windows",
    qty: 1,
    step: 1,
    min: 1,
    make: 10,
    fit: 4,
    timber: true,
    scopes: ["make", "fit", "both"],
    basis:
      "A casement is quicker than a weighted sash: about a day and a quarter to make one window, and about half a day to fit a straightforward opening.",
  },
  {
    group: "Windows",
    id: "sash",
    name: "Box sash window",
    blurb: "One weighted box sash: frame, sashes, cords and weights.",
    unit: "window",
    units: "windows",
    qty: 1,
    step: 1,
    min: 1,
    make: 24,
    fit: 6,
    timber: true,
    scopes: ["make", "fit", "both"],
    basis:
      "A full box sash is about three days to make in softwood, and a bit longer in hardwood. Fitting one is usually half a day to a day.",
  },
  {
    group: "Windows",
    id: "bay",
    name: "Three-light bay window",
    blurb: "Three lights, angle posts and a window seat board.",
    unit: "bay",
    units: "bays",
    qty: 1,
    step: 1,
    min: 1,
    make: 32,
    fit: 12,
    timber: true,
    scopes: ["make", "fit", "both"],
    basis:
      "A three-light bay is about four days to make, including the angle posts and seat, and about a day and a half to fit once the opening is ready.",
  },
  {
    group: "Fire surrounds",
    id: "simple-surround",
    name: "Simple painted surround",
    blurb: "A shelf, legs and a plain frieze, made for paint.",
    unit: "surround",
    units: "surrounds",
    qty: 1,
    step: 1,
    min: 1,
    make: 12,
    fit: 6,
    timber: true,
    scopes: ["make", "fit", "both"],
    basis:
      "A plain painted surround is often made in a day or two, then scribed to the wall inside a further day.",
  },
  {
    group: "Fire surrounds",
    id: "corbel-mantel",
    name: "Mantel with corbels",
    blurb: "Legs, a built-up shelf and a pair of corbels.",
    unit: "mantel",
    units: "mantels",
    qty: 1,
    step: 1,
    min: 1,
    make: 14,
    makeOak: 17.5,
    fit: 4,
    timber: true,
    scopes: ["make", "fit", "both"],
    basis:
      "A mantel with corbels is about three days in hardwood, finish included, and a little less in softwood.",
  },
  {
    group: "Fire surrounds",
    id: "overmantel",
    name: "Panelled overmantel",
    blurb: "A full surround with an overmantel panel or a mirror frame.",
    unit: "overmantel",
    units: "overmantels",
    qty: 1,
    step: 1,
    min: 1,
    make: 32,
    fit: 8,
    timber: true,
    scopes: ["make", "fit", "both"],
    basis:
      "A panelled overmantel is about four days to make and a day to scribe and fix.",
  },
  {
    group: "Flooring",
    id: "engineered",
    name: "Engineered plank flooring",
    blurb: "Laid on a flat, ready subfloor. About 16 square metres in a day.",
    unit: "m²",
    units: "m²",
    qty: 20,
    step: 0.5,
    min: 1,
    make: 0,
    fit: 0.5,
    scopes: ["fit"],
    basis:
      "On a flat, ready subfloor, a clear room of engineered plank is about a day for 15 square metres or so. A small, cut-up hallway takes longer.",
  },
  {
    group: "Flooring",
    id: "solid",
    name: "Solid timber, secret nailed",
    blurb: "Solid boards, secret nailed. About 10 square metres in a day.",
    unit: "m²",
    units: "m²",
    qty: 15,
    step: 0.5,
    min: 1,
    make: 0,
    fit: 0.8,
    scopes: ["fit"],
    basis:
      "Solid boards, secret nailed, are slower than a click-fit floor: about 10 square metres in a day on a prepared subfloor.",
  },
  {
    group: "Flooring",
    id: "herringbone",
    name: "Herringbone or parquet",
    blurb: "Cut one piece at a time. About 6 to 7 square metres in a day.",
    unit: "m²",
    units: "m²",
    qty: 10,
    step: 0.5,
    min: 1,
    make: 0,
    fit: 1.25,
    scopes: ["fit"],
    basis:
      "Herringbone and parquet are cut one piece at a time: about 6 or 7 square metres in a day on a prepared floor.",
  },
  {
    group: "Flooring",
    id: "sand",
    name: "Sand and finish a timber floor",
    blurb: "Sand, then oil or lacquer. Never less than half a day.",
    unit: "m²",
    units: "m²",
    qty: 20,
    step: 0.5,
    min: 1,
    make: 0,
    fit: 0.35,
    minHours: 4,
    scopes: ["fit"],
    basis:
      "Sanding and finishing is its own visit, and never less than half a day once the machine is in the house.",
  },
  {
    group: "Doors and trim",
    id: "hang-door",
    name: "Hang a door and fit the furniture",
    blurb: "Hang the door, fit the latch or lock, and fix the stops.",
    unit: "door",
    units: "doors",
    qty: 1,
    step: 1,
    min: 1,
    make: 0,
    fit: 2.5,
    scopes: ["fit"],
    basis:
      "Hanging a door, fitting the latch or lock and fixing the stops is about half a morning a door, when the lining is already true.",
  },
  {
    group: "Doors and trim",
    id: "boarded-door",
    name: "Bespoke boarded door",
    blurb: "A ledged or framed door, made at the bench and hung.",
    unit: "door",
    units: "doors",
    qty: 1,
    step: 1,
    min: 1,
    make: 10,
    fit: 2.5,
    timber: true,
    scopes: ["make", "fit", "both"],
    basis:
      "A ledged or framed door is about a day and a quarter to make, then half a morning to hang.",
  },
  {
    group: "Doors and trim",
    id: "skirting",
    name: "Skirting",
    blurb: "Cut, scribe and fix. An average room is about 15 metres.",
    unit: "metre",
    units: "metres",
    qty: 15,
    step: 0.5,
    min: 1,
    make: 0,
    fit: 0.4,
    oakFit: 1.25,
    timber: true,
    scopes: ["fit"],
    basis:
      "Skirting an average room is about half a day to a day. Hardwood takes a little longer to cut and scribe.",
  },
];

const jobById = Object.fromEntries(JOBS.map((job) => [job.id, job]));
const lines = [];
const tweens = { preview: { v: 0 }, total: { v: 0 } };
const reduce = document.documentElement.classList.contains("reduce");

const els = {
  job: document.querySelector("#job"),
  qty: document.querySelector("#qty"),
  qtyLabel: document.querySelector("#qty-label"),
  blurb: document.querySelector("#job-blurb"),
  basis: document.querySelector("#basis"),
  caution: document.querySelector("#caution"),
  timberField: document.querySelector("#timber-field"),
  scopeField: document.querySelector("#scope-field"),
  previewPrice: document.querySelector("#preview-price"),
  previewHours: document.querySelector("#preview-hours"),
  previewMeta: document.querySelector("#preview-meta"),
  sheetLines: document.querySelector("#sheet-lines"),
  empty: document.querySelector("#empty-sheet"),
  sheetTotal: document.querySelector("#sheet-total"),
  sheetHours: document.querySelector("#sheet-hours"),
  sheetSum: document.querySelector("#sheet-sum"),
  mail: document.querySelector("#mail-quote"),
  clear: document.querySelector("#clear-sheet"),
  drgTitle: document.querySelector("#drg-title"),
  drgNote: document.querySelector("#drg-note"),
};

function trimNum(n) {
  return (Math.round(n * 10) / 10).toString().replace(/\.0$/, "");
}

function money(hours) {
  const pounds = hours * RATE;
  const fraction = Math.abs(pounds - Math.round(pounds)) < 0.001 ? 0 : 2;
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: fraction,
    maximumFractionDigits: fraction,
  }).format(pounds);
}

function dayLabel(hours, minApplied) {
  const minNote = minApplied ? " · half-day minimum" : "";
  const halves = Math.max(0.5, Math.round((hours / DAY) * 2) / 2);
  if (halves === 0.5) return "about half a day" + minNote;
  if (halves === 1) return "about a day" + minNote;
  if (halves === 1.5) return "about a day and a half" + minNote;
  const text = Number.isInteger(halves) ? String(halves) : trimNum(halves);
  return `about ${text} days` + minNote;
}

function usesTimber(job) {
  return Boolean(job.timber && (job.make > 0 || job.oakFit));
}

function compute(job, qty, timber, scope) {
  if (!job || !Number.isFinite(qty) || qty <= 0) return { hours: 0, invalid: true };
  const oak = timber === "oak" && usesTimber(job);
  const makeEach = oak && job.makeOak != null ? job.makeOak : (job.make || 0) * (oak && job.make ? OAK_MAKE : 1);
  const fitEach = (job.fit || 0) * (oak && job.oakFit ? job.oakFit : 1);
  const each = scope === "make" ? makeEach : scope === "fit" ? fitEach : makeEach + fitEach;
  const raw = each * qty;
  const hours = job.minHours ? Math.max(raw, job.minHours) : raw;
  return {
    hours,
    invalid: hours <= 0,
    minApplied: Boolean(job.minHours && raw < job.minHours),
  };
}

function fillJobs() {
  if (els.job.options.length) return;
  for (const job of JOBS) {
    const option = document.createElement("option");
    option.value = job.id;
    option.textContent = job.group + " — " + job.name;
    els.job.appendChild(option);
  }
}

function readForm() {
  const job = jobById[els.job.value];
  const qty = Number(els.qty.value);
  const timberInput = document.querySelector("input[name='timber']:checked");
  const scopeInput = document.querySelector("input[name='scope']:checked");
  const timber = timberInput ? timberInput.value : "softwood";
  const scope = scopeInput ? scopeInput.value : job.scopes[0];
  return { job, qty, timber, scope };
}

function chosenTimber(job, timber) {
  return usesTimber(job) && timber === "oak" ? "oak" : "softwood";
}

function specLabel(job, qty, timber, scope) {
  const amount = `${trimNum(qty)} ${qty === 1 ? job.unit : job.units}`;
  const wood = usesTimber(job) ? ` · ${timber === "oak" ? "oak" : "softwood"}` : "";
  return `${amount} · ${SCOPE_SHORT[scope]}${wood}`;
}

function applyJob(resetQty) {
  const job = jobById[els.job.value];
  els.qty.min = String(job.min);
  els.qty.step = String(job.step);
  if (resetQty) els.qty.value = String(job.qty);
  els.qtyLabel.textContent =
    job.unit === "m²" ? "Square metres" : job.unit === "metre" ? "Metres" : `How many ${job.units}?`;
  els.blurb.textContent = job.blurb;
  els.basis.textContent = job.basis;
  els.caution.hidden = !job.caution;
  els.timberField.hidden = !usesTimber(job);

  els.scopeField.querySelectorAll("label").forEach((label) => {
    const input = label.querySelector("input");
    label.hidden = !job.scopes.includes(input.value);
  });
  const selectedScope = document.querySelector("input[name='scope']:checked");
  if (!selectedScope || !job.scopes.includes(selectedScope.value)) {
    const next = job.scopes.includes("both") ? "both" : job.scopes[0];
    const input = els.scopeField.querySelector(`input[value="${next}"]`);
    if (input) input.checked = true;
  }
  render();
}

function tween(key, el, hours) {
  tweens[key].v = hours;
  el.textContent = money(hours);
}

function lineRecord(entry) {
  const job = jobById[entry.jobId];
  const result = compute(job, entry.qty, entry.timber, entry.scope);
  return { ...entry, job, result };
}

function render() {
  const { job, qty, timber, scope } = readForm();
  const timberName = chosenTimber(job, timber);
  const preview = compute(job, qty, timberName, scope);
  const previewOk = !preview.invalid;

  if (previewOk) {
    tween("preview", els.previewPrice, preview.hours);
    els.previewHours.textContent = dayLabel(preview.hours, preview.minApplied);
    els.previewMeta.textContent = `${job.name} · ${specLabel(job, qty, timberName, scope)}`;
  } else {
    tween("preview", els.previewPrice, 0);
    els.previewHours.textContent = "Enter a quantity";
    els.previewMeta.textContent = "The guide price updates from the dropdown.";
  }

  const rendered = lines.map(lineRecord);
  els.sheetLines.replaceChildren();
  rendered.forEach((line, index) => {
    const item = document.createElement("li");
    if (line.fresh) item.className = "is-new";
    const copy = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = line.job.name;
    const meta = document.createElement("span");
    meta.textContent = `${specLabel(line.job, line.qty, line.timber, line.scope)} · ${dayLabel(line.result.hours, line.result.minApplied)}`;
    copy.append(title, meta);
    const side = document.createElement("div");
    side.className = "line-side";
    const price = document.createElement("div");
    price.className = "line-price";
    price.textContent = money(line.result.hours);
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      lines.splice(index, 1);
      render();
    });
    side.append(price, remove);
    item.append(copy, side);
    els.sheetLines.append(item);
  });
  lines.forEach((entry) => {
    entry.fresh = false;
  });

  const totalHours = rendered.reduce((sum, line) => sum + line.result.hours, 0);
  els.empty.hidden = rendered.length > 0;
  els.clear.hidden = rendered.length === 0;
  els.sheetSum.hidden = rendered.length === 0;
  tween("total", els.sheetTotal, totalHours);
  els.sheetHours.textContent =
    rendered.length > 0 ? dayLabel(totalHours, false) : "Nothing added yet";

  const emailLines = rendered.length
    ? rendered
    : previewOk
      ? [{ job, qty, timber: timberName, scope, result: preview }]
      : [];
  if (!emailLines.length) {
    els.mail.hidden = true;
    return;
  }
  const emailHours = emailLines.reduce((sum, line) => sum + line.result.hours, 0);
  const body = [
    "Hello Paul,",
    "",
    "A guide price from the website:",
    "",
    ...emailLines.map(
      (line) =>
        `${line.job.name} — ${specLabel(line.job, line.qty, line.timber, line.scope)} — ${dayLabel(line.result.hours, line.result.minApplied)} — ${money(line.result.hours)}`
    ),
    "",
    `Labour total: ${money(emailHours)}`,
    "Timber, glass, ironmongery and finishes are not included.",
    "VAT is not included.",
    "",
  ].join("\n");
  els.mail.hidden = false;
  els.mail.href = `mailto:pauldavies@outlook.com?subject=${encodeURIComponent(
    "Joinery guide price"
  )}&body=${encodeURIComponent(body)}`;
}

function addLine() {
  const { job, qty, timber, scope } = readForm();
  const timberName = chosenTimber(job, timber);
  const result = compute(job, qty, timberName, scope);
  if (result.invalid) return;
  const existing = lines.find(
    (line) => line.jobId === job.id && line.scope === scope && line.timber === timberName
  );
  if (existing) {
    existing.qty += qty;
    existing.fresh = true;
  } else {
    lines.push({ jobId: job.id, qty, timber: timberName, scope, fresh: true });
  }
  render();
}

function setDrawing(name) {
  const drawing = DRAWINGS[name];
  if (!drawing) return;
  document.querySelectorAll("[data-draw]").forEach((node) => {
    const on = node.getAttribute("data-draw") === name;
    if (window.gsap && !reduce) {
      gsap.to(node, { opacity: on ? 1 : 0, duration: 0.45, overwrite: "auto" });
    } else {
      node.style.opacity = on ? "1" : "0";
    }
  });
  els.drgTitle.textContent = drawing.title;
  els.drgNote.textContent = drawing.note;
  document.querySelectorAll(".stair-story article").forEach((article) => {
    article.classList.toggle("is-active", article.dataset.drawing === name);
  });
}

function isPhone() {
  return window.matchMedia("(max-width: 860px)").matches;
}

function showStatic() {
  document.querySelectorAll(".card, .reveal").forEach((el) => {
    el.style.opacity = "1";
    el.style.transform = "none";
  });
  const bar = document.querySelector("#progress");
  if (bar) bar.style.transform = "scaleX(0)";
  revealStrokes();
}

function revealStrokes() {
  document.querySelectorAll(".draw-stroke").forEach((el) => {
    el.style.strokeDasharray = "none";
    el.style.strokeDashoffset = "0";
  });
}

function strokeLength(el) {
  if (typeof el.getTotalLength !== "function") return 0;
  try {
    const length = el.getTotalLength();
    return Number.isFinite(length) && length > 1 ? length : 0;
  } catch (error) {
    return 0;
  }
}

let phoneStairFrame = 0;
let phoneStairTimer = 0;
let phoneStairWatching = false;
let phoneStairRun = 0;

function stopPhoneStair() {
  phoneStairRun += 1;
  cancelAnimationFrame(phoneStairFrame);
  phoneStairFrame = 0;
  clearTimeout(phoneStairTimer);
  phoneStairTimer = 0;
}

function armPhoneStair(strokes) {
  strokes.forEach((el) => {
    el.style.animation = "none";
    el.style.strokeDasharray = "1400";
    el.style.strokeDashoffset = "1400";
  });
}

function setPhoneStairOffset(strokes, offset) {
  strokes.forEach((el) => {
    el.style.strokeDashoffset = String(offset);
  });
}

function heroStairVisible(stair) {
  const box = stair.getBoundingClientRect();
  if (box.height < 1 || box.width < 1) return false;
  return box.bottom > 24 && box.top < window.innerHeight - 8;
}

function playPhoneStair(stair, strokes) {
  stopPhoneStair();
  if (motionMode !== "phone" || reduce || !heroStairVisible(stair)) return;
  const run = ++phoneStairRun;
  armPhoneStair(strokes);
  const start = performance.now();
  const duration = 1700;
  const frame = (now) => {
    if (run !== phoneStairRun || motionMode !== "phone") {
      phoneStairFrame = 0;
      return;
    }
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - (1 - t) ** 3;
    setPhoneStairOffset(strokes, (1400 * (1 - eased)).toFixed(2));
    if (t < 1) {
      phoneStairFrame = requestAnimationFrame(frame);
      return;
    }
    phoneStairFrame = 0;
    phoneStairTimer = window.setTimeout(() => {
      phoneStairTimer = 0;
      if (run !== phoneStairRun) return;
      playPhoneStair(stair, strokes);
    }, 1400);
  };
  phoneStairFrame = requestAnimationFrame(frame);
}

function syncPhoneStair(stair, strokes) {
  if (motionMode !== "phone" || reduce) return;
  const box = stair.getBoundingClientRect();
  if (box.height < 1) return;
  if (!heroStairVisible(stair)) {
    if (phoneStairFrame || phoneStairTimer) {
      stopPhoneStair();
      armPhoneStair(strokes);
    }
    return;
  }
  if (!phoneStairFrame && !phoneStairTimer) playPhoneStair(stair, strokes);
}

function drawPhoneStair() {
  const stair = document.querySelector(".hero-stair");
  const art = stair ? stair.closest(".hero-art") || stair : null;
  const strokes = stair ? [...stair.querySelectorAll(".draw-stroke")] : [];
  if (!art || !strokes.length) return;
  if (reduce) {
    revealStrokes();
    return;
  }
  const sync = () => syncPhoneStair(stair, strokes);
  if (!phoneStairWatching) {
    phoneStairWatching = true;
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    window.addEventListener("load", sync);
    window.addEventListener("pageshow", sync);
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", sync);
      window.visualViewport.addEventListener("scroll", sync);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sync);
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(sync, { threshold: [0, 0.2, 0.6] });
      observer.observe(art);
    }
    [80, 240, 700, 1400, 2600].forEach((ms) => window.setTimeout(sync, ms));
  }
  sync();
}

function animateStrokes() {
  const strokes = [...document.querySelectorAll(".draw-stroke")];
  if (isPhone()) return true;
  if (!strokes.length || reduce || !window.gsap) {
    revealStrokes();
    return true;
  }
  const lengths = strokes.map(strokeLength);
  if (lengths.some((length) => length === 0)) {
    revealStrokes();
    return false;
  }
  strokes.forEach((el, index) => {
    gsap.set(el, { strokeDasharray: lengths[index], strokeDashoffset: lengths[index] });
  });
  gsap.to(strokes, {
    strokeDashoffset: 0,
    duration: 1.5,
    stagger: 0.03,
    ease: "power2.inOut",
    delay: 0.12,
  });
  return true;
}

function showReveal(el) {
  if (window.gsap && !reduce) {
    gsap.to(el, { opacity: 1, y: 0, duration: 0.6, overwrite: true });
    return;
  }
  el.style.opacity = "1";
  el.style.transform = "none";
}

function watchReveals() {
  const nodes = [...document.querySelectorAll(".card, .reveal")];
  if (!nodes.length) return;
  if (!("IntersectionObserver" in window)) {
    nodes.forEach(showReveal);
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        showReveal(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px 48px 0px", threshold: 0.01 }
  );
  nodes.forEach((el) => observer.observe(el));
}

function rescueHidden() {
  document.querySelectorAll(".card, .reveal").forEach((el) => {
    const opacity = parseFloat(getComputedStyle(el).opacity);
    if (opacity < 0.05) showReveal(el);
  });
  document.querySelectorAll(".draw-stroke").forEach((el) => {
    if (el.closest(".hero-stair")) return;
    const style = getComputedStyle(el);
    const offset = parseFloat(style.strokeDashoffset);
    const first = parseFloat(style.strokeDasharray);
    if (Number.isFinite(first) && first > 1 && Number.isFinite(offset) && offset > first * 0.92) {
      el.style.strokeDasharray = "none";
      el.style.strokeDashoffset = "0";
    }
  });
}

let phoneScrollBound = false;
let motionMode = "";
let strokesDrawn = false;
let yearsBound = false;

function clearMotionInline() {
  stopPhoneStair();
  if (window.ScrollTrigger) {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }
  if (window.gsap) {
    gsap.killTweensOf(".card, .reveal, .draw-stroke, .process-line span, .hero-copy .rise");
    gsap.set(".card, .reveal, .draw-stroke, .process-line span", { clearProps: "all" });
  }
  document.querySelectorAll(".card, .reveal, .draw-stroke, .process-line span").forEach((el) => {
    el.style.opacity = "";
    el.style.transform = "";
    el.style.strokeDasharray = "";
    el.style.strokeDashoffset = "";
    el.style.animation = "";
  });
}

function setupPhoneMotion() {
  drawPhoneStair();
  if (phoneScrollBound) return;
  phoneScrollBound = true;
  const progress = document.querySelector("#progress");
  if (!progress) return;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function revealIfVisible() {
  if (!window.gsap) return;
  document.querySelectorAll(".card, .reveal").forEach((el) => {
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight * 0.92 && box.bottom > 0 && parseFloat(getComputedStyle(el).opacity) < 0.05) {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.6, overwrite: true });
    }
  });
}

function setupDesktopMotion() {
  if (reduce || !window.gsap || !window.ScrollTrigger) {
    document.documentElement.classList.remove("has-gsap");
    showStatic();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  document.documentElement.classList.add("has-gsap");

  strokesDrawn = animateStrokes();

  gsap.from(".hero-copy .rise", {
    y: 16,
    duration: 0.7,
    stagger: 0.06,
    ease: "power3.out",
  });

  const progress = document.querySelector("#progress");
  if (progress) {
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        progress.style.transform = `scaleX(${self.progress})`;
      },
    });
  }

  gsap.set(".card, .reveal", { opacity: 0, y: 26 });
  ScrollTrigger.batch(".card", {
    start: "top 86%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: "power3.out",
        overwrite: true,
      }),
  });
  ScrollTrigger.batch(".reveal", {
    start: "top 88%",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.65,
        ease: "power3.out",
        overwrite: true,
      }),
  });

  document.querySelectorAll(".stair-story article").forEach((article) => {
    ScrollTrigger.create({
      trigger: article,
      start: "top 58%",
      end: "bottom 42%",
      onToggle: (self) => {
        if (self.isActive) setDrawing(article.dataset.drawing);
      },
    });
  });

  gsap.to(".process-line span", {
    scaleY: 1,
    ease: "none",
    scrollTrigger: {
      trigger: ".process ol",
      start: "top 70%",
      end: "bottom 65%",
      scrub: 0.6,
    },
  });

  if (!yearsBound) {
    yearsBound = true;
    const years = document.querySelector("#years");
    if (years) {
      const counter = { value: 0 };
      gsap.to(counter, {
        value: 20,
        duration: 1.3,
        ease: "power1.out",
        scrollTrigger: { trigger: "#about", start: "top 72%", once: true },
        onUpdate: () => {
          years.textContent = String(Math.round(counter.value));
        },
      });
    }
  }

  ScrollTrigger.refresh();
  revealIfVisible();
}

function applyMotion() {
  const next = isPhone() ? "phone" : "desk";
  if (motionMode === next) return;
  if (motionMode) clearMotionInline();
  motionMode = next;
  if (next === "phone") {
    document.documentElement.classList.remove("has-gsap");
    setupPhoneMotion();
    return;
  }
  setupDesktopMotion();
}

const phoneQuery = window.matchMedia("(max-width: 860px)");
if (phoneQuery.addEventListener) phoneQuery.addEventListener("change", applyMotion);
else if (phoneQuery.addListener) phoneQuery.addListener(applyMotion);

window.addEventListener("load", () => {
  if (isPhone() || !window.ScrollTrigger) return;
  if (!strokesDrawn) strokesDrawn = animateStrokes();
  ScrollTrigger.refresh();
  revealIfVisible();
});

function setupTheme() {
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const apply = (on) => {
    root.classList.toggle("theme-bee", on);
    if (meta) meta.setAttribute("content", on ? "#1a141a" : "#1b1612");
    try {
      localStorage.setItem("pd-theme", on ? "bee" : "oak");
    } catch (error) {}
  };
  apply(root.classList.contains("theme-bee"));
}

function setupNav() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const onScroll = () => {
    nav.classList.toggle("is-solid", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function setupQuote() {
  fillJobs();
  document.querySelector("#quote-form").addEventListener("input", (event) => {
    if (event.target.id === "job") applyJob(true);
    else render();
  });
  document.querySelector("#quote-form").addEventListener("submit", (event) => {
    event.preventDefault();
    addLine();
  });
  els.clear.addEventListener("click", () => {
    lines.splice(0, lines.length);
    render();
  });
  document.querySelectorAll("[data-job]").forEach((link) => {
    link.addEventListener("click", () => {
      els.job.value = link.dataset.job;
      applyJob(true);
    });
  });
  applyJob(true);
}

function setupDrawingsFallback() {
  if (window.gsap && window.ScrollTrigger && !reduce && !isPhone()) return;
  const articles = document.querySelectorAll(".stair-story article");
  if (!("IntersectionObserver" in window)) {
    setDrawing("straight");
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setDrawing(visible.target.dataset.drawing);
    },
    { threshold: [0.35, 0.6] }
  );
  articles.forEach((article) => observer.observe(article));
}

setupTheme();
setupNav();
setupQuote();
try {
  applyMotion();
} catch (error) {
  showStatic();
}
watchReveals();
setupDrawingsFallback();
setDrawing("straight");
window.addEventListener("load", () => window.setTimeout(rescueHidden, 2800));
