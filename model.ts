import { gardeners, type Care, type Purchase } from "./urban";
export const roles = [
  "Customer",
  "Farmer",
  "Rural worker",
  "Urban gardener",
  "Coordinator",
  "Farm host",
  "Supplier",
  "Admin",
] as const;
export type Role = (typeof roles)[number];
export const cities = ["Telangana", "Andhra Pradesh"];
export const tasks =
  "Sowing,Nursery,Transplantation,Weeding,Irrigation,Pruning,Harvesting,Grading,Packing,Livestock care,Pond support,Machinery".split(
    ",",
  );
export const workers = [
  "Ravi",
  "Latha",
  "Amar",
  "Meena",
  "Hari",
  "Devi",
  "Ram",
  "Kala",
].map((name, i) => ({
  name,
  city: cities[i % 2],
  skills: tasks.slice(0, i < 4 ? 12 : 11),
  verified: i < 4,
}));
export const farms = [
  "Neem Grove",
  "Lotus Fields",
  "Tamarind Hill",
  "Riverbend",
];
export const tours = [
  "Farm Explorer",
  "Half-Day Farmer",
  "Farmer for a Day",
  "Village Farm Stay",
  "School Farm Discovery",
  "Corporate Rural Retreat",
].map((name, i) => ({
  name,
  price: [399, 799, 1199, 2999, 449, 1999][i],
  farm: farms[i % 4],
  host: workers[i].name,
  activity: [
    "Paddy & pottery",
    "Mango orchard & cooking",
    "Millets & dairy",
    "Flowers & rural culture",
    "Vegetables & traditional games",
    "Sericulture & aquaculture",
  ][i],
  detail:
    [2, 4, 8, 24, 3, 6][i] +
    " hours · " +
    (i % 2 ? "Summer · steps · lunch" : "Winter · step-free · snacks") +
    " · ages 5+",
}));
export const plans = [
  "Assessment",
  "Garden visit",
  "Basic",
  "Standard",
  "Premium",
  "Installation",
  "Community AMC",
].map((name, i) => ({
  name,
  price: [399, 699, 999, 1999, 3499, 5000, 0][i],
  visits: [1, 1, 2, 4, 8, 0, 0][i],
}));
export const services =
  "Terrace,Balcony,Kitchen garden,Community garden,Urban orchard,Floriculture,Landscaping,Vertical garden,Leafy greens,Vegetables,Herbs,Fruits,Nursery,Microgreens,Hydroponics,Mushrooms,Composting,Sericulture".split(
    ",",
  );
const originalGoods =
  "Seeds,Seedlings,Fruit plants,Grow bags,Pots,Cocopeat,Compost,Potting media,Vermicompost,Tools,Pruners,Sprayers,Drip irrigation,Timers,Shade nets,Compost bins,Soil & water testing,Fresh mangoes,Perlite,Moisture meter,Watering can,Trellis,Gloves,Drainage trays,Drip connectors,Equipment rental,Azotobacter,Azospirillum,PSB,Mycorrhiza,Micronutrients,Crop nutrition,Biological crop protection"
    .split(",")
    .map((name, i) => ({
      name,
      price: 49 + i * 20,
      supplier: ["Field Co", "Leaf Works", "Sun Supply"][i % 3],
      restricted: i >= 25,
    }));
const equipment: Record<string, number> = {
  Sickle: 249,
  "Hand hoe": 329,
  Spade: 549,
  Pickaxe: 699,
  "Garden rake": 399,
  "Harvest basket": 189,
  "Seed dibber": 129,
  "Weeding fork": 199,
  "Grafting knife": 299,
  Wheelbarrow: 2899,
  "Manual seed drill": 1699,
  "Harvest shears": 349,
  "Hand cultivator": 269,
  Tarpaulin: 899,
  Gumboots: 649,
};
function products(
  items: Record<string, number>,
  supplier: string,
  restricted = false,
) {
  return Object.entries(items).map(([name, price]) => ({
    name,
    price,
    supplier,
    restricted,
  }));
}
export const goods = [
  originalGoods[0],
  ...products(equipment, "Farm equipment"),
  ...products({ "Composted cow dung · 5 kg": 149 }, "Organic inputs"),
  ...products(
    {
      "Calcium supplement · 500 g": 210,
      "Zinc supplement · 250 g": 145,
      "Magnesium supplement · 500 g": 165,
      "Seaweed extract · 500 ml": 290,
    },
    "Bio-nutrients",
    true,
  ),
  ...products(
    {
      Rhizobium: 180,
      "Jeevamrutham · 5 L": 250,
      "Potassium mobilising bacteria": 210,
      "Zinc solubilising bacteria": 195,
    },
    "Biofertilisers",
    true,
  ),
  ...originalGoods
    .slice(1)
    .map((x) =>
      ["Azotobacter", "Azospirillum", "PSB", "Mycorrhiza"].includes(x.name)
        ? { ...x, supplier: "Biofertilisers" }
        : x,
    ),
];
export type Status =
  | "Requested"
  | "Assigned"
  | "Accepted"
  | "Working"
  | "Completed"
  | "Booked"
  | "Active"
  | "Paused"
  | "Cancelled"
  | "Resolved"
  | "Approved"
  | "Quoted";
export type Entry = {
  care?: Care;
  trip?: Trip;
  settled?: boolean;
  hostAccepted?: boolean;
  group?: string;
  id: string;
  kind: string;
  name: string;
  date: string;
  city: string;
  n: number;
  total: number;
  status: Status;
  team: string[];
  log: string[];
  details: string;
  reviews: string[];
  cart?: Record<string, number>;
  wage?: number;
};
export const today = (days = 0) =>
  new Date(Date.now() + 19800000 + days * 86400000).toISOString().slice(0, 10);
export const seed = () => ({
  gardeners,
  activeGardener: "Sita",
  purchases: [] as Purchase[],
  hiddenOffers: [] as string[],
  night: false,
  listings: [] as Trip[],
  member: false,
  clubUntil: "",
  ballots: {} as Record<string, string>,
  interests: "",
  saved: [] as string[],
  city: cities[0],
  role: roles[0] as Role,
  cart: {} as Record<string, number>,
  entries: [] as Entry[],
  checks: [] as string[],
  te: false,
});
export type State = ReturnType<typeof seed>;
interface Repository {
  read(): State;
  save(s: State): void;
}
const key = "agri-v1";
export const repo: Repository = {
  read() {
    try {
      const s = JSON.parse(localStorage.getItem(key) || "null");
      if (
        s &&
        Array.isArray(s.entries) &&
        s.cart &&
        s.checks &&
        roles.includes(s.role)
      ) {
        const state: State = { ...seed(), ...s };
        const region = (city: string) =>
          city === "Hyderabad"
            ? cities[0]
            : city === "Vijayawada"
              ? cities[1]
              : city;
        state.city = region(state.city);
        state.cart = Object.fromEntries(
          Object.entries(state.cart).filter(
            ([name]) =>
              goods.some((x) => x.name === name && !x.restricted) ||
              [...trips, ...state.listings].some(
                (x) => x.produce + " · " + x.name === name,
              ),
          ),
        );
        for (const row of [...state.entries, ...state.gardeners])
          row.city = region(row.city);
        return state;
      }
    } catch {
      return seed();
    }
    return seed();
  },
  save(s) {
    localStorage.setItem(key, JSON.stringify(s));
  },
};
export const quote = (n: number, w: number, t: boolean, m: boolean) =>
  n * (w + 75 + (t ? 100 : 0) + (m ? 60 : 0));
export const remaining = (
  list: Entry[],
  name: string,
  date: string,
  city: string,
) =>
  20 -
  list
    .filter(
      (e) =>
        e.name === name &&
        e.city === city &&
        e.date === date &&
        e.status !== "Cancelled",
    )
    .reduce((a, e) => a + e.n, 0);
export const stock = (list: Entry[], name: string) =>
  10 -
  list.reduce(
    (a, e) => a + (e.status === "Cancelled" ? 0 : e.cart?.[name] || 0),
    0,
  );
export function finance([
  u,
  price,
  margin,
  r,
  fee,
  net,
  wage,
  events,
  people,
  ticket,
  gain,
  overhead,
]: number[]) {
  const rows = [
    ["Urban", u * price, u * margin, 0],
    ["Workforce", r * fee, r * net, r * wage],
    ["Experiences", events * people * ticket, events * gain, 0],
  ] as const;
  const revenue = rows.reduce((a, x) => a + x[1], 0),
    contribution = rows.reduce((a, x) => a + x[2], 0);
  return {
    rows,
    revenue,
    contribution,
    gross: revenue + r * wage,
    profit: contribution - overhead,
  };
}
export const defaults = [
  300, 1999, 390, 3000, 75, 30, 600, 8, 25, 799, 4975, 180000,
];

export type Trip = {
  name: string;
  place: string;
  category: string;
  host: string;
  farm: string;
  activity: string;
  duration: string;
  price: number;
  photo: number;
  meal: string;
  season: string;
  capacity: number;
  from: string;
  until: string;
  approved: boolean;
  guide: string;
  facilities: string;
  produce: string;
  producePrice: number;
  share: number;
};
export const categories = [
  "Agriculture",
  "Horticulture",
  "Dairy",
  "Rural tourism",
  "Sericulture",
  "Aquaculture",
  "Tribal agriculture",
  "Hill agriculture",
  "Telugu festivals",
  "Student experiences",
  "B2B visits",
];
export const durations = ["Short visit", "Half day", "Full day", "Overnight"];
export const calendar = [
  "Mango · Apr–Jun",
  "Kharif sowing · Jun–Aug",
  "Paddy planting · Jul–Aug",
  "Millet harvest · Sep–Nov",
  "Kharif harvest · Oct–Dec",
  "Rabi crops · Nov–Mar",
  "Dairy and village life · All year",
];
function trip(
  name: string,
  place: string,
  category: number,
  price: number,
  duration: number,
  photo: number,
  activity: string,
  meal: string,
  season: string,
  i: number,
): Trip {
  return {
    name,
    place,
    category: categories[category],
    price,
    duration: durations[duration],
    photo,
    activity,
    meal,
    season,
    host: workers[i % workers.length].name,
    farm: farms[i % 4],
    capacity: 20,
    from: "",
    until: "",
    approved: true,
    guide: ["Anita", "Raj", "Uma"][i % 3],
    facilities:
      "Drinking water, shaded seating, toilets, parking and first aid. " +
      (i % 2 ? "Uneven paths with steps." : "Step-free visitor path."),
    produce: [
      "Rice",
      "Mangoes",
      "Ragi malt",
      "Millet cookies",
      "Millet laddus",
      "Vegetables",
    ][photo],
    producePrice: [90, 160, 140, 95, 120, 80][photo],
    share: Math.round(price * 0.25),
  };
}
export const trips = [
  trip(
    "Paddy Farm",
    "Krishna, AP",
    0,
    799,
    1,
    0,
    "Walk the bunds, trace the irrigation channels and try planting rice in a demonstration tray.",
    "Refreshments and farm lunch",
    calendar[2],
    0,
  ),
  trip(
    "Mango Orchard",
    "Nuzvid, AP",
    1,
    599,
    0,
    1,
    "Learn how trees are grafted and pick a ripe mango with the grower in season.",
    "Fruit tasting and refreshments",
    calendar[0],
    1,
  ),
  trip(
    "Millet Discovery",
    "Mahabubnagar, TS",
    0,
    999,
    2,
    2,
    "Identify millet varieties, follow the crop from seed to grain and learn to prepare a local dish.",
    "Millet breakfast, lunch and refreshments",
    calendar[3],
    2,
  ),
  trip(
    "Dairy Farm",
    "Chittoor, AP",
    2,
    699,
    1,
    3,
    "Watch a cattle-care demonstration from the viewing area and learn how traditional butter is made.",
    "Refreshments",
    calendar[6],
    3,
  ),
  trip(
    "Village Retreat",
    "Siddipet, TS",
    3,
    2499,
    3,
    4,
    "Explore village lanes, meet local potters and join an evening storytelling circle.",
    "Meals and one night’s stay",
    calendar[6],
    4,
  ),
  ...tours.map((t, i) => ({
    ...trip(
      t.name,
      [
        "Shamirpet, TS",
        "Nuzvid, AP",
        "Vikarabad, TS",
        "Siddipet, TS",
        "Krishna, AP",
        "Telangana",
      ][i],
      [0, 1, 0, 3, 1, 4][i],
      t.price,
      [0, 1, 2, 3, 0, 2][i],
      [0, 1, 2, 4, 5, 5][i],
      t.activity +
        " · " +
        [
          "Crop cycle walk and a conversation with the grower",
          "Seasonal fruit tasting and a kitchen lesson",
          "Seed identification and a dairy demonstration",
          "Village walk and a craft workshop",
          "Curriculum-linked seed and soil activities",
          "Team sustainability workshop, silk and pond ecology",
        ][i],
      [
        "Refreshments",
        "Refreshments and lunch",
        "Breakfast, lunch and tea",
        "Meals and one night’s stay",
        "Refreshments",
        "Breakfast, lunch and tea",
      ][i],
      calendar[[2, 0, 3, 6, 5, 6][i]],
      i,
    ),
    host: t.host,
    farm: t.farm,
  })),
  trip(
    "Pond Ecology",
    "Krishna, AP",
    5,
    649,
    1,
    5,
    "Observe fish feeding from behind a barrier and learn how farmers check water quality.",
    "Lunch and refreshments",
    calendar[6],
    5,
  ),
  trip(
    "Araku millet traditions",
    "Araku, AP",
    6,
    950,
    1,
    2,
    "Join a local tribal grower for a guided walk through mixed millet fields. Hear how families save seed and ask before photographing people or homes.",
    "Millet lunch",
    "Kharif · Jun–Oct",
    6,
  ),
  trip(
    "Hill farms of Paderu",
    "Paderu, AP",
    7,
    1199,
    2,
    5,
    "Walk the hillside with a grower to see how shade trees and contour planting protect soil on slopes. Wear shoes with a good grip.",
    "Lunch and tea",
    "Oct–Feb",
    7,
  ),
  trip(
    "Sankranti & Kanuma harvest day",
    "West Godavari, AP",
    8,
    899,
    1,
    0,
    "Celebrate the paddy harvest with village hosts. Make a muggu, hear why families honour cattle on Kanuma and share freshly prepared pongali.",
    "Pongali and lunch",
    "January · Sankranti",
    8,
  ),
  trip(
    "Ugadi at the orchard",
    "Krishna, AP",
    8,
    749,
    1,
    1,
    "Welcome the Telugu new year with a mango orchard walk. Learn where the six tastes of Ugadi pachadi come from and join a village tasting.",
    "Ugadi pachadi and lunch",
    "March–April · Ugadi",
    9,
  ),
  trip(
    "Bathukamma flower walk",
    "Warangal, Telangana",
    8,
    699,
    1,
    5,
    "Explore seasonal flowers with village hosts and join a Bathukamma flower arrangement before sunset.",
    "Local snacks",
    "September–October · Bathukamma",
    10,
  ),
  trip(
    "Student field classroom",
    "Medak, Telangana",
    9,
    449,
    1,
    5,
    "Map a vegetable crop from seed to market, sketch irrigation routes and compare observations with a farmer. Groups of minors need adult supervision.",
    "Lunch and drinking water",
    "School term",
    11,
  ),
  trip(
    "Grower to buyer field visit",
    "Guntur, AP",
    10,
    1499,
    2,
    5,
    "Bring a procurement or retail team to meet growers, review grading and packing, and map the journey to a collection centre.",
    "Lunch and refreshments",
    "By arrangement",
    12,
  ),
];
export function estimate(
  price: number,
  adults: number,
  kids: number,
  bus: boolean,
  kit: boolean,
) {
  const child = Math.round(price * 0.7),
    count = adults + kids,
    travel = bus ? 300 * count : 0,
    materials = kit ? 199 * count : 0;
  return {
    child,
    count,
    travel,
    materials,
    total: adults * price + kids * child + travel + materials,
  };
}
export function seats(entries: Entry[], t: Trip, date: string, ignore = "") {
  if (!date || date < today() || date < t.from || (t.until && date > t.until))
    return 0;
  return Math.max(
    0,
    t.capacity -
      entries
        .filter(
          (e) =>
            e.id !== ignore &&
            e.kind === "Visit" &&
            e.name === t.name &&
            e.date === date &&
            e.status !== "Cancelled",
        )
        .reduce((a, e) => a + e.n, 0),
  );
}
export function monthly([
  farms,
  count,
  sessions,
  price,
  host,
  food,
  operations,
  marketing,
  fixed,
]: number[]) {
  const visitors = farms * count * sessions,
    revenue = visitors * price,
    variable = visitors * (host + food + operations + marketing),
    contribution = revenue - variable,
    profit = contribution - fixed,
    unit = price - host - food - operations - marketing;
  return {
    visitors,
    revenue,
    variable,
    payout: visitors * host,
    contribution,
    profit,
    annual: profit * 12,
    breakEven: unit > 0 ? Math.ceil(fixed / unit) : null,
    margin: revenue ? (100 * contribution) / revenue : 0,
  };
}
