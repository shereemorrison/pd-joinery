export type Scope = "make" | "fit" | "both";
export type Timber = "softwood" | "oak";

export interface Job {
  group: string;
  id: string;
  name: string;
  blurb: string;
  unit: string;
  units: string;
  qty: number;
  step: number;
  min: number;
  make: number;
  makeOak?: number;
  fit: number;
  oakFit?: number;
  timber?: boolean;
  caution?: boolean;
  minHours?: number;
  scopes: Scope[];
  basis: string;
}

export const JOBS: Job[] = [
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

export const jobById: Record<string, Job> = Object.fromEntries(JOBS.map((job) => [job.id, job]));

export const GROUPS = JOBS.reduce<{ label: string; jobs: Job[] }[]>((groups, job) => {
  const last = groups[groups.length - 1];
  if (!last || last.label !== job.group) groups.push({ label: job.group, jobs: [job] });
  else last.jobs.push(job);
  return groups;
}, []);
