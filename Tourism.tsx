import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Heart,
  Clock,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";
import {
  type Trip,
  type State,
  type Entry,
  categories,
  durations,
  calendar,
  today,
  seats,
  estimate,
  trips,
  monthly,
} from "./model";
import "./tourism.css";
const rs = (x: number) => "₹" + x.toLocaleString("en-IN");
type Props = { s: State; save: (v: Partial<State>) => void; all: Trip[] };
import hills from "./photos/hills.webp";
import fields from "./photos/fields.webp";
import festival from "./photos/festival.webp";
import flowers from "./photos/flowers.webp";
import study from "./photos/study.webp";
import business from "./photos/business.webp";
const photos: Record<string, string> = {
  "Araku millet traditions": fields,
  "Hill farms of Paderu": hills,
  "Sankranti & Kanuma harvest day": festival,
  "Bathukamma flower walk": flowers,
  "Student field classroom": study,
  "Grower to buyer field visit": business,
};
function Photo({ t }: { t: Trip }) {
  if (photos[t.name])
    return (
      <img
        className="tripPhoto"
        alt=""
        src={photos[t.name]}
        loading="lazy"
        style={{ width: "100%", objectFit: "cover", display: "block" }}
      />
    );
  return (
    <div
      role="img"
      aria-label={
        [
          "Paddy field",
          "Mango orchard",
          "Millet field",
          "Dairy cow",
          "Village cottage",
          "Farm vegetables",
        ][t.photo]
      }
      className="tripPhoto"
      style={{
        backgroundPosition:
          (t.photo % 2) * 100 + "% " + Math.floor(t.photo / 2) * 50 + "%",
      }}
    />
  );
}
function Select({
  title,
  items,
  value,
  on,
}: {
  title: string;
  items: string[];
  value: string;
  on: (x: string) => void;
}) {
  return (
    <label>
      {title}
      <select value={value} onChange={(e) => on(e.target.value)}>
        {items.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </label>
  );
}
function NumberField({
  title,
  value,
  on,
  min = 0,
  max = 999999,
}: {
  title: string;
  value: number;
  on: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <label>
      {title}
      <input
        type="number"
        min={min}
        max={max}
        required
        value={value}
        onChange={(e) => on(+e.target.value)}
      />
    </label>
  );
}
function schedule(t: Trip) {
  const middle = t.activity;
  return t.duration === "Full day"
    ? [
        "08:00 Welcome and safety briefing",
        "08:30 Local breakfast",
        "09:00 Soil, crops and irrigation walk",
        "10:00 " + middle,
        "11:30 Meet the farmer",
        "12:30 Farm lunch",
        "13:30 Shaded rest and nature observation",
        "14:30 Traditional games and crafts",
        "15:30 From farm to plate",
        "16:30 Produce market, feedback and certificates",
        "17:00 Departure",
      ]
    : t.duration === "Overnight"
      ? [
          "Day 1 · 14:00 Welcome and safety briefing",
          "15:00 " + middle,
          "19:00 Dinner and overnight stay",
          "Day 2 · 08:00 Breakfast and crop walk",
          "11:00 Produce market and departure",
        ]
      : [
          "09:00 Welcome and safety briefing",
          "09:30 " + middle,
          "11:00 Farmer conversation and refreshments",
          t.duration === "Half day"
            ? "12:00 Farm walk and meal if included"
            : "11:30 Produce market",
          t.duration === "Half day" ? "13:00 Departure" : "12:00 Departure",
        ];
}
export function Tourism({
  s,
  save,
  all,
  book,
}: Props & { book: (t: Trip, d: Partial<Entry>) => void }) {
  const [name, pick] = useState(""),
    [review, next] = useState(false),
    [cat, category] = useState("All"),
    [area, location] = useState("All regions"),
    [duration, length] = useState("Any duration"),
    [max, limit] = useState("Any price"),
    [q, search] = useState(""),
    [fav, only] = useState(false),
    [date, day] = useState(today(1)),
    [adults, count] = useState(1),
    [kids, children] = useState(0),
    [bus, transport] = useState(false),
    [kit, kits] = useState(false),
    [group, type] = useState("Individual or family"),
    [organisation, setOrganisation] = useState(""),
    [goal, setGoal] = useState(""),
    [needs, notes] = useState(""),
    [copied, copy] = useState(""),
    [consent, agree] = useState(false);
  const available = all.filter((x) => x.approved),
    t = available.find((x) => x.name === name);
  const favourites = (x: Trip) => s.saved.includes(x.name);
  const results = available
    .filter(
      (x) =>
        (!fav || favourites(x)) &&
        (cat === "All" || x.category === cat) &&
        (area === "All regions" || x.place === area) &&
        (duration === "Any duration" || x.duration === duration) &&
        (max === "Any price" || x.price <= Number(max)) &&
        Object.values(x)
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    )
    .sort(
      (a, b) =>
        Number(s.member && b.category === s.interests) -
        Number(s.member && a.category === s.interests),
    );
  function open(name: string) {
    pick(name);
    const chosen = available.find((x) => x.name === name);
    type(
      chosen?.category === "Student experiences"
        ? "Student group"
        : chosen?.category === "B2B visits"
          ? "B2B booking"
          : "Individual or family",
    );
    setOrganisation("");
    setGoal("");
    notes("");
    next(false);
    copy("");
    agree(false);
    day(
      [today(1), available.find((x) => x.name === name)?.from || ""]
        .sort()
        .pop()!,
    );
    window.scrollTo(0, 0);
  }
  if (!t)
    return (
      <div className="trips">
        <div className="finder">
          <input
            type="search"
            aria-label="Search farms"
            placeholder="Farm or crop"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
          <details>
            <summary>
              <SlidersHorizontal size={16} /> Filters
            </summary>
            <div className="grid">
              <Select
                title="Location"
                items={[
                  "All regions",
                  ...new Set(available.map((x) => x.place)),
                ]}
                value={area}
                on={location}
              />
              <Select
                title="Duration"
                items={["Any duration", ...durations]}
                value={duration}
                on={length}
              />
              <Select
                title="Maximum price (₹)"
                items={["Any price", "500", "800", "1000", "1500", "2500"]}
                value={max}
                on={limit}
              />
              <label>
                <input
                  type="checkbox"
                  checked={fav}
                  onChange={(e) => only(e.target.checked)}
                />{" "}
                Saved visits only
              </label>
            </div>
          </details>
        </div>
        <div className="pills">
          {["All", ...categories].map((x) => (
            <button
              key={x}
              aria-pressed={cat === x}
              onClick={() => category(x)}
            >
              {x}
            </button>
          ))}
        </div>
        <details>
          <summary>Farm visit subscription club & seasonal calendar</summary>
          <p>
            Choose an interest to see matching farms first. Your favourites stay
            in this browser.
          </p>
          <Select
            title="My interest"
            items={["All", ...categories]}
            value={s.interests || "All"}
            on={(x) => save({ interests: x })}
          />
          <p>
            Subscribe free for 90 days and save 10% on admission for visits
            during your membership. Transport and kits are separate. Renew
            manually at the end of each season.
          </p>
          {s.member && s.clubUntil >= today() ? (
            <>
              <p role="status">
                Member through {s.clubUntil} · 10% off admission
              </p>
              <button onClick={() => save({ member: false, clubUntil: "" })}>
                End subscription
              </button>
            </>
          ) : (
            <button
              onClick={() => save({ member: true, clubUntil: today(89) })}
            >
              {s.clubUntil
                ? "Renew free subscription"
                : "Join free visitor club"}
            </button>
          )}
          <h3>Seasonal calendar</h3>
          {calendar.map((x) => (
            <p key={x}>{x}</p>
          ))}
          Crop activities vary with weather and district. Guided learning
          continues outside harvest dates.
        </details>
        {!results.length && (
          <p>
            No farms match.{" "}
            <button
              onClick={() => {
                location("All regions");
                category("All");
                only(false);
                search("");
                length("Any duration");
                limit("Any price");
              }}
            >
              Clear filters
            </button>
          </p>
        )}
        <div className="tripList">
          {results.map((x) => (
            <article key={x.name}>
              <Photo t={x} />
              <button
                className="heart"
                aria-label={"Save " + x.name}
                aria-pressed={favourites(x)}
                onClick={() =>
                  save({
                    saved: favourites(x)
                      ? s.saved.filter((a) => a !== x.name)
                      : [...s.saved, x.name],
                  })
                }
              >
                <Heart
                  size={19}
                  fill={favourites(x) ? "currentColor" : "none"}
                />
              </button>
              <div className="pad">
                <div className="meta">
                  <MapPin size={15} /> {x.place}　<Clock size={15} />{" "}
                  {x.duration}
                </div>
                <h3>{x.name}</h3>
                <div className="pair">
                  <span>
                    <b>{rs(x.price)}</b> / adult
                  </span>
                  <button onClick={() => open(x.name)}>
                    View visit <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  const left = seats(s.entries, t, date),
    {
      count: n,
      child,
      travel,
      materials,
      total: subtotal,
    } = estimate(t.price, adults, kids, bus, kit),
    discount =
      s.member && date && date <= s.clubUntil
        ? Math.round((subtotal - travel - materials) * 0.1)
        : 0,
    total = subtotal - discount,
    institution = [
      "Student group",
      "B2B booking",
      "School",
      "College",
      "Corporate",
    ].includes(group),
    large = n > left;
  const details = [
    t.farm,
    t.place,
    group,
    institution && organisation.trim(),
    institution && goal.trim(),
    discount && "Club saving " + rs(discount),
    adults + " adults",
    kids + " children",
    "Transport " + rs(travel),
    "Learning kits " + rs(materials),
    needs,
    kids ? "Guardian consent recorded" : "",
  ]
    .filter(Boolean)
    .join(" · ");
  const summary = [t.name, date, details, "Total " + rs(total)].join(" — ");
  const valid =
    adults >= 1 &&
    kids >= 0 &&
    Number.isInteger(kids) &&
    Number.isInteger(adults) &&
    (!kids || consent) &&
    !!date &&
    date >= today() &&
    date >= t.from &&
    (!t.until || date <= t.until);
  const bill = (
    <div className="bill">
      <p>
        Adults · {adults} × {rs(t.price)} <b>{rs(adults * t.price)}</b>
      </p>
      <p>
        Children · {kids} × {rs(child)} <b>{rs(kids * child)}</b>
      </p>
      <p>
        Transport <b>{rs(travel)}</b>
      </p>
      <p>
        Learning kits <b>{rs(materials)}</b>
      </p>
      {discount > 0 && (
        <p>
          Club saving (10%) <b>−{rs(discount)}</b>
        </p>
      )}
      <h3>
        Estimated total <b>{rs(total)}</b>
      </h3>
    </div>
  );
  return (
    <div className="trips">
      <button className="back" onClick={() => open("")}>
        ← All experiences
      </button>
      <div className="itinerary">
        <div>
          <Photo t={t} />
          <h2>{t.name}</h2>
          <p>
            {t.farm} · {t.place} · {t.duration}
          </p>
          {review ? (
            <>
              <h3>
                {date} · {group}
              </h3>
              <p>{details}</p>
            </>
          ) : (
            <>
              <p>
                Meet {t.host}, your host at {t.farm}. {t.activity}
              </p>
              <details open>
                <summary>Your itinerary</summary>
                {schedule(t).map((x) => (
                  <p key={x}>{x}</p>
                ))}
              </details>
              <details>
                <summary>Food, facilities & access</summary>
                <p>
                  {t.meal}. {t.facilities} Transport and learning kits cost
                  extra.
                </p>
              </details>
              <p>
                {t.season}. Actual activities depend on weather and crop
                conditions.
              </p>
              <Link to="/shop?farm=1">Shop farm produce</Link>
            </>
          )}
        </div>
        {review ? (
          <article>
            <h2>Review your visit</h2>
            {bill}
            <p>
              {large
                ? "Your party requires separate supervised batches or another date. This enquiry holds no seats."
                : "Confirmation records a simulated payment. Cancel before the start for a full refund."}
            </p>
            <button
              className="back"
              onClick={() => {
                next(false);
                copy("");
              }}
            >
              Edit
            </button>
            <button
              className="back"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(summary);
                  copy("Enquiry copied");
                } catch {
                  copy(summary);
                }
              }}
            >
              Copy enquiry
            </button>
            <p role="status">{copied}</p>
            <button
              disabled={!valid}
              onClick={() =>
                book(t, {
                  date,
                  n,
                  total,
                  details,
                  group,
                  trip: t,
                  city: t.place,
                  status: large ? "Requested" : "Booked",
                })
              }
            >
              {large ? "Request group dates" : "Confirm visit · " + rs(total)}
            </button>
          </article>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (valid) {
                next(true);
                window.scrollTo(0, 0);
              }
            }}
          >
            <h3>Plan your visit</h3>
            <Select
              title="Visiting as"
              value={group}
              on={type}
              items={[
                "Individual or family",
                "Student group",
                "B2B booking",
                "School",
                "College",
                "Corporate",
                "Community group",
              ]}
            />
            {institution && (
              <>
                <label>
                  {group === "B2B booking" || group === "Corporate"
                    ? "Organisation"
                    : "School or college"}
                  <input
                    required
                    pattern=".*\S.*"
                    value={organisation}
                    onChange={(e) => setOrganisation(e.target.value)}
                  />
                </label>
                <label>
                  Visit objectives
                  <input
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="What would your group like to explore?"
                  />
                </label>
              </>
            )}
            <label>
              Visit date
              <input
                type="date"
                required
                value={date}
                min={t.from > today() ? t.from : today()}
                max={t.until || undefined}
                onChange={(e) => day(e.target.value)}
              />
            </label>
            <p>
              {left} of {t.capacity} places left
            </p>
            <div className="pair">
              <NumberField
                title="Adults"
                value={adults}
                on={count}
                min={1}
                max={500}
              />
              <NumberField
                title="Children (5+)"
                value={kids}
                on={children}
                max={500}
              />
            </div>
            <label>
              <input
                type="checkbox"
                checked={bus}
                onChange={(e) => transport(e.target.checked)}
              />{" "}
              Return transport · ₹300 each
            </label>
            <label>
              <input
                type="checkbox"
                checked={kit}
                onChange={(e) => kits(e.target.checked)}
              />{" "}
              Learning kit · ₹199 each
            </label>
            <label>
              Dietary or access needs
              <input
                value={needs}
                onChange={(e) => notes(e.target.value)}
                maxLength={160}
                placeholder="Optional"
              />
            </label>
            <p>
              Age 5+. Adults supervise children throughout. Educational
              activities only. Stay clear of machinery, chemicals, animals and
              open water.{" "}
              {t.duration === "Overnight"
                ? "Overnight stays require safety and permit approval before launch."
                : ""}
            </p>
            {kids > 0 && (
              <label>
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => agree(e.target.checked)}
                />{" "}
                I confirm adult supervision and guardian or institutional
                consent.
              </label>
            )}
            {large && (
              <p role="alert">
                Over capacity. Choose another date or request a group
                arrangement.
              </p>
            )}
            {bill}
            <button>
              Review visit <ArrowRight size={16} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
function Economics() {
  const [v, set] = useState([5, 25, 8, 999, 250, 200, 250, 75, 100000]),
    m = monthly(v);
  return (
    <details>
      <summary>Farm tourism · monthly calculator</summary>
      <div className="grid">
        {[
          "Farms",
          "Visitors per session",
          "Sessions per farm",
          "Ticket ₹",
          "Host ₹",
          "Food ₹",
          "Operations ₹",
          "Marketing ₹",
          "Monthly fixed expenses ₹",
        ].map((x, i) => (
          <NumberField
            key={i}
            title={x}
            value={v[i]}
            on={(n) =>
              set(v.map((a, j) => (i === j ? Math.max(0, Math.round(n)) : a)))
            }
          />
        ))}
      </div>
      <p>
        {m.visitors} visitors · Bookings {rs(m.revenue)} · Variable costs{" "}
        {rs(m.variable)} including {rs(m.payout)} for hosts
      </p>
      <p>
        Contribution {rs(m.contribution)} ({m.margin.toFixed(1)}%) · Break-even
        visitors {m.breakEven ?? "unreachable"}
      </p>
      <b>
        Monthly profit before tax {rs(m.profit)} · Annualised {rs(m.annual)}
      </b>
      <p>
        Independent projection assuming identical months. Excludes financing,
        taxes and capital expenditure.
      </p>
    </details>
  );
}
export function Host({ s, save, all }: Props) {
  const [name, select] = useState(""),
    [msg, notify] = useState(""),
    admin = s.role === "Admin";
  const t = all.find((a) => a.name === name);
  const visits = s.entries.filter(
    (x) => x.kind === "Visit" && x.status === "Completed",
  );
  const income = (paid: boolean) =>
    visits
      .filter((x) => !!x.settled === paid)
      .reduce((a, x) => a + x.n * (x.trip?.share || 0), 0);
  function store(item: Trip) {
    save({
      listings: [item, ...s.listings.filter((x) => x.name !== item.name)],
    });
  }
  return (
    <>
      <h3>Farm visits</h3>
      <p>
        Completed guests · {visits.reduce((a, x) => a + x.n, 0)}　 Host earnings
        · {rs(income(false) + income(true))}　 Paid · {rs(income(true))}
      </p>
      {admin && <Economics />}
      <details>
        <summary>
          {admin
            ? "Review farms and pricing"
            : "Register a farm or manage dates"}
        </summary>
        <label>
          Listing
          <select
            value={name}
            onChange={(e) => {
              select(e.target.value);
              notify("");
            }}
          >
            <option value="">New farm</option>
            {all.map((x) => (
              <option key={x.name} value={x.name}>
                {x.name}
                {x.approved ? "" : " · Pending review"}
              </option>
            ))}
          </select>
        </label>
        {admin &&
          s.listings
            .filter((x) => !x.approved)
            .map((x) => (
              <button key={x.name} onClick={() => select(x.name)}>
                Inspect {x.name}
              </button>
            ))}
        <form
          key={name}
          onSubmit={(e) => {
            e.preventDefault();
            const f = Object.fromEntries(
              new FormData(e.currentTarget),
            ) as Record<string, string>;
            const item = {
              ...(t || trips[0]),
              ...f,
              name: name || f.name.trim(),
              approved: admin,
              price: +f.price,
              capacity: +f.capacity,
              producePrice: +f.producePrice,
              share: +f.share,
              photo: +f.photo,
            } as Trip;
            if (
              !item.name ||
              (!name &&
                all.some(
                  (x) => x.name.toLowerCase() === item.name.toLowerCase(),
                ))
            )
              return notify("Choose a unique experience name.");
            if (item.from && item.until && item.until < item.from)
              return notify("End date must follow the opening date.");
            if (item.share > item.price)
              return notify("Host share cannot exceed admission.");
            const active = s.entries.filter(
              (x) =>
                x.name === item.name &&
                x.kind === "Visit" &&
                x.status === "Booked",
            );
            if (
              active.some(
                (x) =>
                  x.date < item.from ||
                  (item.until && x.date > item.until) ||
                  active
                    .filter((y) => x.date === y.date)
                    .reduce((a, y) => a + y.n, 0) > item.capacity,
              )
            )
              return notify(
                "These dates or capacity conflict with current bookings.",
              );
            store(item);
            select(item.name);
            notify(
              admin
                ? "Approved and published in the catalogue."
                : "Submitted for review. Listing hidden until approval.",
            );
          }}
        >
          <div className="grid">
            {Object.entries({
              name: "Experience name",
              farm: "Farm",
              host: "Host alias",
              place: "Village, state",
              activity: "Crops and activities",
              season: "Season",
              meal: "Meals",
              facilities: "Facilities and safeguards",
              guide: "Guides and staff",
              produce: "Produce for sale",
            }).map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  name={key}
                  required
                  pattern=".*\S.*"
                  readOnly={key === "name" && !!t}
                  defaultValue={t?.[key as keyof Trip]?.toString() || ""}
                />
              </label>
            ))}
            <label>
              Category
              <select name="category" defaultValue={t?.category}>
                {categories.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              Duration
              <select name="duration" defaultValue={t?.duration}>
                {durations.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              Cover
              <select name="photo" defaultValue={t?.photo ?? 5}>
                {[
                  "Rice",
                  "Mango",
                  "Millet",
                  "Dairy",
                  "Village",
                  "Vegetables",
                ].map((x, i) => (
                  <option key={x} value={i}>
                    {x}
                  </option>
                ))}
              </select>
            </label>
            {(["from", "until"] as const).map((k) => (
              <label key={k}>
                Available {k}
                <input type="date" name={k} defaultValue={t?.[k]} />
              </label>
            ))}
            {(["capacity", "price", "share", "producePrice"] as const).map(
              (k, i) => (
                <label key={k}>
                  {
                    [
                      "Daily limit",
                      "Admission ₹",
                      "Host per guest ₹",
                      "Produce per pack ₹",
                    ][i]
                  }
                  <input
                    name={k}
                    type="number"
                    min="1"
                    max={i === 0 ? 500 : 99999}
                    defaultValue={t?.[k] || [20, 799, 200, 120][i]}
                    required
                  />
                </label>
              ),
            )}
          </div>
          <label>
            <input type="checkbox" required /> Reviewed permissions, first aid,
            hygiene, safe routes, safeguarding and weather plans.
          </label>
          <button>{admin ? "Approve listing" : "Send for review"}</button>
        </form>
        <p role="status">{msg}</p>
      </details>
      <Link to="/workforce">Arrange paid farm workers separately</Link>
    </>
  );
}
