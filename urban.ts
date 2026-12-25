import type { Entry, State } from "./model";
export const spaces = [
  "Balcony",
  "Terrace",
  "Kitchen garden",
  "Community garden",
  "Urban orchard",
  "Floriculture",
  "Landscaping",
  "Vertical garden",
  "Leafy greens",
  "Vegetables",
  "Herbs",
  "Fruits",
  "Nursery",
  "Microgreens",
  "Composting",
  "Protected cultivation",
  "Hydroponics",
  "Mushrooms",
  "Aquaponics",
  "Sericulture",
];
export const zones = (city: string) =>
  city === "Telangana" ? ["Madhapur", "Kondapur"] : ["Benz Circle", "Patamata"];
export const windows = [
  "Morning · 8–10 am",
  "Midday · 11 am–1 pm",
  "Afternoon · 3–5 pm",
];
export const offers = [
  [
    "Basic",
    "Two visits for watering checks, weeding and light pruning.",
    999,
    2,
    50,
    "Edible",
  ],
  [
    "Standard",
    "Weekly health checks, pruning, pest scouting and a monthly crop review.",
    1999,
    4,
    150,
    "Edible",
  ],
  [
    "Premium",
    "Twice-weekly care, seasonal planting and irrigation reviews.",
    3499,
    8,
    300,
    "Edible",
  ],
  [
    "Garden visit",
    "A single tidy-up, pruning and soil moisture check.",
    699,
    1,
    0,
    "Edible",
  ],
  [
    "Assessment",
    "Review light, water, drainage and access. Receive a suitability report.",
    399,
    1,
    0,
    "Assessment",
  ],
  [
    "Garden rescue",
    "Assess plant stress and agree on a recovery or replacement plan.",
    699,
    1,
    0,
    "Assessment",
  ],
  [
    "Crop planning",
    "Select seasonal crops and plan sowing, rotation and harvest.",
    599,
    1,
    0,
    "Edible",
  ],
  [
    "Irrigation repair",
    "Inspect drip lines, check for leaks and adjust timers. Parts extra.",
    699,
    1,
    0,
    "Irrigation",
  ],
  [
    "Garden design",
    "Plan the layout and prepare a materials list.",
    999,
    1,
    0,
    "Assessment",
  ],
  [
    "Installation",
    "Set up containers, media, plants and approved irrigation after site review.",
    5000,
    1,
    2800,
    "Installation",
  ],
  [
    "Community AMC",
    "Shared garden maintenance and a monthly committee report.",
    10000,
    8,
    1500,
    "Installation",
  ],
  [
    "Workshop",
    "Supervised household or school gardening lesson for one participant.",
    499,
    1,
    0,
    "Assessment",
  ],
].map(([name, scope, price, visits, materials, skill]) => ({
  name: String(name),
  scope: String(scope),
  price: Number(price),
  visits: Number(visits),
  materials: Number(materials),
  skill: String(skill),
}));
export type Offer = (typeof offers)[number];
export type Gardener = {
  name: string;
  city: string;
  skills: string[];
  radius: number;
  slots: string[];
  verified: boolean;
  away: string;
  consent: boolean;
};
export const gardeners: Gardener[] = [
  "Sita",
  "Kiran",
  "Anjali",
  "Dev",
  "Suma",
  "Manoj",
].map((name, i) => ({
  name,
  city: i < 3 ? "Telangana" : "Andhra Pradesh",
  skills: [
    ["Edible", "Ornamental"],
    ["Edible", "Irrigation", "Installation", "Assessment"],
    ["Ornamental", "Assessment", "Installation", "Irrigation"],
  ][i % 3],
  slots: windows,
  radius: 6,
  verified: true,
  away: "",
  consent: true,
}));
export type Report = {
  date: string;
  worker: string;
  notes: string;
  pay: number;
  travel: number;
  minutes: number;
  onTime: boolean;
  paid: boolean;
  signed: boolean;
  audit?: string;
};
export type Care = {
  zone: string;
  space: string;
  skill: string;
  slot: string;
  scope: string;
  visits: number;
  materials: number;
  travel: number;
  pay: number;
  declined: string[];
  reports: Report[];
  paid: boolean;
  plants: string;
  cycle: number;
  first: string;
  hold?: string;
  refund?: number;
  previous?: string;
};
export type Purchase = {
  item: string;
  batch: string;
  quantity: number;
  expiry: string;
  received: boolean;
};
export const addDays = (date: string, n: number) =>
  new Date(Date.parse(date) + n * 86400000).toISOString().slice(0, 10);
export const distance = (city: string, zone: string) =>
  zones(city)[0] === zone ? 3 : 5;
export const busy = (e: Entry) =>
  !!e.care &&
  ["Booked", "Active", "Assigned", "Accepted", "Working", "Approved"].includes(
    e.status,
  );
export function eligible(
  s: State,
  city: string,
  date: string,
  c: Care,
  ignore = "",
) {
  return s.gardeners.filter(
    (w) =>
      w.verified &&
      w.consent &&
      w.city === city &&
      w.skills.includes(c.skill) &&
      w.radius >= distance(city, c.zone) &&
      w.slots.includes(c.slot) &&
      w.away !== date &&
      !c.declined.includes(w.name) &&
      !s.entries.some(
        (e) =>
          e.id !== ignore &&
          busy(e) &&
          e.date === date &&
          e.care?.slot === c.slot &&
          e.team.includes(w.name),
      ),
  );
}
export function scopeFor(
  o: Offer,
  space: string,
  zone: string,
  slot: string,
  plants: string,
): Care {
  const ornamental = ["Floriculture", "Landscaping"].includes(space);
  const large = o.name === "Installation" && space !== "Balcony";
  return {
    zone,
    space,
    slot,
    plants,
    scope: o.scope,
    visits: o.visits,
    skill: ornamental && o.skill === "Edible" ? "Ornamental" : o.skill,
    materials: large ? 14000 : o.materials,
    travel: large ? 1500 : o.visits * 60,
    pay: large
      ? 4000
      : o.skill === "Installation"
        ? 1000
        : o.name === "Premium"
          ? 300
          : 250,
    declined: [],
    reports: [],
    paid: false,
    cycle: 1,
    first: "",
  };
}
export function costs(c: Care, total: number) {
  const labour = c.pay * c.visits,
    other = total - labour - c.materials - c.travel;
  return { labour, other };
}
export function economics([sub, inst, orders, fixed, wage, travel]: number[]) {
  const unit = 1999 - 4 * (wage + travel) - 370,
    extra = 4000 * inst + 130 * orders,
    contribution = sub * unit + extra;
  return {
    unit,
    billing: 1999 * sub + 25000 * inst + 1000 * orders,
    contribution,
    profit: contribution - fixed,
    needed: unit > 0 ? Math.max(0, Math.ceil((fixed - extra) / unit)) : null,
  };
}
