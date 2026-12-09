import type { Job, Scope, Timber } from "../data/jobs";

const RATE = 100;
const OAK_MAKE = 1.5;
const DAY = 8;

const SCOPE_SHORT: Record<Scope, string> = {
  make: "make in the workshop",
  fit: "fit on site",
  both: "make and fit",
};

export interface QuoteResult {
  hours: number;
  invalid: boolean;
  minApplied: boolean;
}

export function trimNum(n: number) {
  return (Math.round(n * 10) / 10).toString().replace(/\.0$/, "");
}

export function money(hours: number) {
  const pounds = hours * RATE;
  const fraction = Math.abs(pounds - Math.round(pounds)) < 0.001 ? 0 : 2;
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: fraction,
    maximumFractionDigits: fraction,
  }).format(pounds);
}

export function dayLabel(hours: number, minApplied: boolean) {
  const minNote = minApplied ? " · half-day minimum" : "";
  const halves = Math.max(0.5, Math.round((hours / DAY) * 2) / 2);
  if (halves === 0.5) return `about half a day${minNote}`;
  if (halves === 1) return `about a day${minNote}`;
  if (halves === 1.5) return `about a day and a half${minNote}`;
  const text = Number.isInteger(halves) ? String(halves) : trimNum(halves);
  return `about ${text} days${minNote}`;
}

export function usesTimber(job: Job) {
  return Boolean(job.timber && (job.make > 0 || job.oakFit));
}

export function chosenTimber(job: Job, timber: Timber): Timber {
  return usesTimber(job) && timber === "oak" ? "oak" : "softwood";
}

export function compute(job: Job, qty: number, timber: Timber, scope: Scope): QuoteResult {
  if (!Number.isFinite(qty) || qty <= 0) return { hours: 0, invalid: true, minApplied: false };
  const oak = timber === "oak" && usesTimber(job);
  const makeEach =
    oak && job.makeOak != null ? job.makeOak : (job.make || 0) * (oak && job.make ? OAK_MAKE : 1);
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

export function specLabel(job: Job, qty: number, timber: Timber, scope: Scope) {
  const amount = `${trimNum(qty)} ${qty === 1 ? job.unit : job.units}`;
  const wood = usesTimber(job) ? ` · ${timber === "oak" ? "oak" : "softwood"}` : "";
  return `${amount} · ${SCOPE_SHORT[scope]}${wood}`;
}

export function qtyLabel(job: Job) {
  if (job.unit === "m²") return "Square metres";
  if (job.unit === "metre") return "Metres";
  return `How many ${job.units}?`;
}

export function defaultScope(job: Job): Scope {
  return job.scopes.includes("both") ? "both" : job.scopes[0];
}

export interface SheetLine {
  job: Job;
  qty: number;
  timber: Timber;
  scope: Scope;
  result: QuoteResult;
}

export function mailHref(lines: SheetLine[]) {
  const emailHours = lines.reduce((sum, line) => sum + line.result.hours, 0);
  const body = [
    "Hello Paul,",
    "",
    "A guide price from the website:",
    "",
    ...lines.map(
      (line) =>
        `${line.job.name} — ${specLabel(line.job, line.qty, line.timber, line.scope)} — ${dayLabel(line.result.hours, line.result.minApplied)} — ${money(line.result.hours)}`,
    ),
    "",
    `Labour total: ${money(emailHours)}`,
    "Timber, glass, ironmongery and finishes are not included.",
    "VAT is not included.",
    "",
  ].join("\n");
  return `mailto:pauldavies@outlook.com?subject=${encodeURIComponent("Joinery guide price")}&body=${encodeURIComponent(body)}`;
}
