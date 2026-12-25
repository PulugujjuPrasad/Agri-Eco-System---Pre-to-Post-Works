import { finance, defaults, goods as supplies, stock } from "./model";
import { plans } from "./model";
import { Garden, Job, Operations } from "./Garden";
import { trips, seats } from "./model";
import { Tourism, Host } from "./Tourism";
import { useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import {
  Tractor,
  Truck,
  Sun,
  Flower2,
  ArrowUpRight,
  MapPin,
  Menu,
  CircleUserRound,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import identity from "./identity.svg?inline";
import field from "./photos/field.webp";
import school from "./photos/school.webp";
import roof from "./photos/garden.webp";
const stories = [
  {
    photo: field,
    alt: "Farmer in a paddy field at sunset",
    label: "Farm workforce",
    top: "The right hands,",
    bottom: "at the right time.",
    text: "Find skilled workers nearby for every stage of your crop, from sowing to harvest.",
    action: "Find farm workers",
    icon: Tractor,
    desc: "Hire a local crew",
  },
  {
    photo: school,
    alt: "Students examining a seedling with their teacher",
    label: "Farm experiences",
    top: "A classroom",
    bottom: "under the sky.",
    text: "Plan a day on the farm with your family or school and discover how food grows.",
    action: "Explore farm visits",
    icon: Sun,
    desc: "Plan a farm visit",
  },
  {
    photo: roof,
    alt: "Gardener inspecting tomatoes on a sunny terrace",
    label: "Urban gardening",
    top: "A little more green,",
    bottom: "closer to home.",
    text: "Get help planting and caring for a garden on your balcony, terrace or community plot.",
    action: "Plan my garden",
    icon: Flower2,
    desc: "Book a gardener",
  },
];
import {
  repo,
  seed,
  roles,
  cities,
  today,
  tasks,
  workers,
  quote,
  type State,
  type Entry,
  type Status,
  type Role,
} from "./model";
import "./style.css";
import { Assistant, Learn, About, Logistics, Picture } from "./Community";
import { Sun as Light, Moon } from "lucide-react";
import "./community.css";
const nav = [
  "Home",
  "Farm workforce",
  "Farm experiences",
  "Urban gardening",
  "Shop",
  "Learn",
  "My Bookings",
  "Partner With Us",
  "Help",
  "Dashboard",
  "About",
  "Contact",
  "Policies",
  "Agri Logistics",
];
const paths =
  "home workforce experiences urban shop learn bookings partner help dashboard about contact policies logistics".split(
    " ",
  );
const money = (n: number) => "₹" + n.toLocaleString("en-IN");
function WorkforceBenefits({
  s,
  save,
}: {
  s: State;
  save: (diff: Partial<State>) => void;
}) {
  return (
    <details className="benefits">
      <summary>Workforce benefits & leadership</summary>
      <div className="grid">
        <div>
          <h3>Work & rewards</h3>
          <p>
            Where skills and availability match, earlier enrolment gives workers
            priority. Planned rewards include work incentives, referral bonuses,
            merchandise and a share of produce from participating farms.
          </p>
        </div>
        <div>
          <h3>Insurance & connections</h3>
          <p>
            We’re working on insurance options for eligible members. Coverage
            will depend on the insurer’s terms. Meet nearby growers and fellow
            workers through your local group.
          </p>
        </div>
        <div>
          <h3>Choose your leaders</h3>
          <p>
            Members elect group, village, cluster and regional leaders to raise
            concerns about pay, safety and schedules and represent workers at
            each level.
          </p>
          {s.role !== "Rural worker" && (
            <Link to="/partner">Register as a worker →</Link>
          )}
        </div>
      </div>
      {s.role === "Rural worker" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save({
              ballots: {
                ...s.ballots,
                ...(Object.fromEntries(new FormData(e.currentTarget)) as Record<
                  string,
                  string
                >),
              },
            });
          }}
        >
          <h3>{s.city} leadership ballot</h3>
          <div className="grid">
            {["Group", "Village", "Cluster", "Regional"].map((level) => {
              const id = s.city + level;
              return (
                <label key={id}>
                  {level} leader
                  <select
                    name={id}
                    defaultValue={s.ballots[id] || ""}
                    disabled={!!s.ballots[id]}
                    required
                  >
                    <option value="">Choose a representative</option>
                    {workers
                      .filter((x) => x.city === s.city)
                      .map((x) => (
                        <option key={x.name}>{x.name}</option>
                      ))}
                  </select>
                </label>
              );
            })}
          </div>
          {s.ballots[s.city + "Group"] ? (
            <p role="status">Your votes are saved in this browser.</p>
          ) : (
            <button>Cast votes</button>
          )}
        </form>
      )}
    </details>
  );
}
function App() {
  const [s, set] = useState(repo.read),
    [error, warn] = useState("");
  const loc = useLocation(),
    go = useNavigate(),
    p = Math.max(0, paths.indexOf(loc.pathname.slice(1)));
  const { city, role, entries, te } = s;
  useEffect(() => {
    document.documentElement.dataset.theme = s.night ? "dark" : "light";
  }, [s.night]);
  function save(diff: Partial<State>) {
    const next = { ...s, ...diff };
    set(next);
    try {
      repo.save(next);
      warn("");
    } catch {
      warn("Storage unavailable. Changes last only in this tab.");
    }
  }
  function link(i: number, label?: ReactNode) {
    return (
      <Link
        key={i}
        aria-current={i === p ? "page" : undefined}
        to={"/" + paths[i]}
      >
        {label ||
          (te
            ? [
                "హోమ్",
                "వ్యవసాయ పనులు",
                "వ్యవసాయ అనుభవాలు",
                "పట్టణ తోటలు",
                "దుకాణం",
                "నేర్చుకోండి",
                "నా బుకింగ్‌లు",
                "భాగస్వాములు",
                "సహాయం",
                "డ్యాష్‌బోర్డ్",
                "మా గురించి",
                "సంప్రదించండి",
                "విధానాలు",
                "వ్యవసాయ రవాణా",
              ][i]
            : nav[i])}
      </Link>
    );
  }
  const [panel, menu] = useState(""),
    [slide, show] = useState(0),
    [step, advance] = useState(0),
    [infoState, setInfo] = useState<Record<string, string>>({});
  const start = useRef(0);
  function move(i: number) {
    show((slide + 3 + i) % 3);
  }
  function toggle(x: string) {
    menu(x === panel ? "" : x);
  }
  useEffect(() => {
    menu("");
    advance(0);
    setInfo({});
    find(
      new URLSearchParams(loc.search).get("product") ||
        (loc.search.includes("farm=1")
          ? "Farm produce"
          : loc.search.includes("garden=1")
            ? "Garden supplies"
            : ""),
    );
    setQueue("All");

    window.scrollTo(0, 0);
  }, [loc.key]);
  const [date, day] = useState(today(1)),
    [n, count] = useState(1),
    [w, wage] = useState(600),
    [t, ride] = useState(false),
    [m, meal] = useState(false),
    [task, pick] = useState(tasks[0]);
  function select(
    label: string,
    list: readonly string[],
    v: string,
    change: (x: string) => void,
  ) {
    return (
      <label>
        {label}
        <select value={v} onChange={(e) => change(e.target.value)}>
          {list.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
    );
  }
  function num(
    label: string,
    v: number,
    change: (x: number) => void,
    min = 1,
    max = 999999,
  ) {
    return (
      <label>
        {label}
        <input
          type="number"
          required
          min={min}
          max={max}
          value={min === 0 ? v : v || ""}
          onChange={(e) => change(+e.target.value)}
        />
      </label>
    );
  }
  function check(label: string, v: boolean, change: (x: boolean) => void) {
    return (
      <label>
        <input
          type="checkbox"
          checked={v}
          onChange={(e) => change(e.target.checked)}
        />{" "}
        {label}
      </label>
    );
  }
  function fields(names: string) {
    return (
      <div className="grid">
        {names.split("|").map((x) => (
          <label key={x}>
            {x}
            <input
              name={x}
              required={!x.includes("optional")}
              pattern=".*\S.*"
              maxLength={150}
            />
          </label>
        ))}
      </div>
    );
  }
  const when = (
    <label>
      Date
      <input
        required
        type="date"
        min={today()}
        value={date}
        onChange={(e) => day(e.target.value)}
      />
    </label>
  );
  function create(
    kind: string,
    name: string,
    total = 0,
    status: Status = "Requested",
    extra: Partial<Entry> = {},
  ) {
    const row: Entry = {
      id: "AE-" + (1001 + entries.length),
      kind,
      name,
      total,
      status,
      date,
      city,
      team: [],
      n: 1,
      details: "",
      reviews: [],
      ...extra,
      log: [new Date().toISOString() + " " + status],
    };
    save({
      entries: [row, ...entries],
      ...(row.cart ? { cart: {} } : {}),
      ...(row.care ? { role: "Customer" as Role } : {}),
    });
    go("/bookings");
    window.scrollTo(0, 0);
  }
  function form(
    body: ReactNode,
    button: string,
    send: (details: string) => void,
  ) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(
            [...new FormData(e.currentTarget)]
              .map(([k, v]) => k + " • " + v)
              .join(" · "),
          );
        }}
      >
        {body}
        <button>{button}</button>
      </form>
    );
  }
  const free = (job: string, d: string, c: string) =>
    workers.filter(
      (x) =>
        x.city === c &&
        x.skills.includes(job) &&
        !entries.some(
          (e) =>
            e.date === d && e.status !== "Cancelled" && e.team.includes(x.name),
        ),
    );
  const available = free(task, date, city);
  const amount = quote(n, w, t, m);
  const [inputs, edit] = useState(defaults),
    [topic, setTopic] = useState("Support"),
    [queue, setQueue] = useState("All");
  const visible = entries
    .filter(
      (e) =>
        role === "Admin" ||
        role === "Customer" ||
        {
          Farmer: ["Workforce", "Ticket"],
          "Rural worker": ["Workforce"],
          "Urban gardener": ["Subscription", "Garden", "Quote"],
          Coordinator: ["Workforce"],
          "Farm host": ["Visit"],
          Supplier: ["Order"],
        }[role].includes(e.kind),
    )
    .filter((e) => queue === "All" || e.kind === queue || e.status === queue);
  const f = finance(inputs);
  const all = [
    ...trips.map((t) => s.listings.find((x) => x.name === t.name) || t),
    ...s.listings.filter((t) => !trips.some((x) => t.name === x.name)),
  ];
  const goods = [
    ...supplies,
    ...all
      .filter((t) => t.approved)
      .map((t) => ({
        name: t.produce + " · " + t.name,
        price: t.producePrice,
        supplier: "Farm produce · " + t.farm,
        restricted: false,
      })),
  ];
  function availableStock(name: string) {
    return Math.max(
      0,
      stock(entries, name) +
        s.purchases
          .filter((x) => x.item === name && x.received && x.expiry >= today())
          .reduce((a, x) => a + x.quantity, 0),
    );
  }
  const basket = goods.filter((x) => s.cart[x.name]);
  const total = basket.reduce((a, x) => a + x.price * s.cart[x.name], 0);
  function quantity(name: string, n: number) {
    if (n >= 0 && n <= availableStock(name))
      save({ cart: { ...s.cart, [name]: n } });
  }
  function dashboard() {
    return (
      <>
        {role === "Supplier" && (
          <details>
            <summary>Inventory & batches</summary>
            {goods.map((x) => (
              <p key={x.name}>
                {x.name} · {x.supplier} · {availableStock(x.name)} units · Batch
                A1 · Check expiry before fulfilment
              </p>
            ))}
          </details>
        )}
        <Operations key={"ops-" + role} s={s} save={save} />
        {(role === "Farm host" || role === "Admin") && (
          <Host key={role} s={s} save={save} all={all} />
        )}
        {role === "Admin" && (
          <>
            <h2>Pilot economics</h2>
            <div className="grid">
              {[
                "Gross billings",
                "Platform revenue",
                "Contribution",
                "Operating profit",
              ].map((x, i) => (
                <article key={x}>
                  {x}
                  <h3>
                    {money([f.gross, f.revenue, f.contribution, f.profit][i])}
                  </h3>
                </article>
              ))}
            </div>
            {f.rows.map(([x, r, c, w]) => (
              <p key={x}>
                <b>{x}</b> · Revenue {money(r)} · Direct cost incl. partners{" "}
                {money(r - c)} · Pass-through wages {money(w)} · Contribution{" "}
                {money(c)}
              </p>
            ))}
            <details>
              <summary>Edit monthly assumptions</summary>
              <div className="grid">
                {"Subscribers|Plan ₹|Margin per plan|Worker days|Fee ₹|Margin per day|Wage ₹|Events|Visitors per event|Ticket ₹|Margin per event|Overhead ₹"
                  .split("|")
                  .map((x, i) => (
                    <div key={x}>
                      {num(
                        x,
                        inputs[i],
                        (v) =>
                          edit(
                            inputs.map((z, j) =>
                              i === j ? Math.max(0, Math.round(v)) : z,
                            ),
                          ),
                        0,
                      )}
                    </div>
                  ))}
              </div>
            </details>
            <p>
              Pilot targets · Occupancy 75% · Renewal 80% · On time 95% · Prompt
              pay 99% · Complaints closed 92% · Incidents 0 · Acquisition ₹250 ·
              Route use 70%
            </p>
            <details>
              <summary>30 / 60 / 90 day pilot</summary>Discover → validate →
              execute → measure → feedback → improve
              {[
                "30 · Validate demand & verify partners",
                "60 · Run supervised visits",
                "90 · Review safety and margins",
              ].map((x) => (
                <div key={x}>
                  {check(x, s.checks.includes(x), (v) =>
                    save({
                      checks: v
                        ? [...s.checks, x]
                        : s.checks.filter((a) => a !== x),
                    }),
                  )}
                </div>
              ))}
            </details>
          </>
        )}
        {select(
          "Queue",
          ["All", ...new Set(entries.flatMap((x) => [x.kind, x.status]))],
          queue,
          setQueue,
        )}
        <a
          download="demo.csv"
          href={
            "data:text/csv;charset=utf-8," +
            encodeURIComponent(
              [
                "ID,Kind,City,Date,Status,INR",
                ...visible.map((x) =>
                  [x.id, x.kind, x.city, x.date, x.status, x.total].join(","),
                ),
              ].join("\n"),
            )
          }
        >
          Export filtered CSV
        </a>
      </>
    );
  }
  const room = (city: string, date: string, slot: string) =>
    entries.filter(
      (x) =>
        x.city === city &&
        x.date === date &&
        x.details.includes("Slot " + slot) &&
        x.status !== "Cancelled",
    ).length < 3;
  const [filter, find] = useState("");
  const matches = (x: string) =>
    x
      .toLowerCase()
      .includes(filter.trim().toLowerCase().replace("fertiliz", "fertilis"));
  const searchBox = (
    <label>
      Filter catalogue
      <input
        type="search"
        value={filter}
        onChange={(e) => find(e.target.value)}
        placeholder="Type to filter"
      />
    </label>
  );
  const changeDate = (e: Entry, move: (date: string) => void) =>
    form(
      <label>
        New date
        <input type="date" name="New" required min={today()} />
      </label>,
      "Reschedule",
      (d) => move(d.slice(-10)),
    );

  function record(e: Entry) {
    const { kind, name, status, team, id } = e;
    function update(status: Status, note = "", diff: Partial<Entry> = {}) {
      save({
        entries: entries.map((x) =>
          x === e
            ? {
                ...e,
                ...diff,
                status,
                log: [
                  ...e.log,
                  new Date().toISOString() +
                    " " +
                    role +
                    " " +
                    status +
                    " " +
                    note,
                ],
              }
            : x,
        ),
      });
    }
    const action = (label: string, next: Status, diff: Partial<Entry> = {}) => (
      <button onClick={() => update(next, label, diff)}>{label}</button>
    );
    const roster = free(name, e.date, e.city);
    const admin = role === "Admin",
      coord = admin || role === "Coordinator",
      worker = role === "Rural worker";
    if (
      e.care &&
      !["Admin", "Farmer", "Customer", "Urban gardener"].includes(role)
    )
      return null;
    if (
      e.care &&
      role === "Urban gardener" &&
      !e.team.includes(s.activeGardener) &&
      !e.care.reports.some((x) => x.worker === s.activeGardener)
    )
      return null;
    const done = status === "Completed",
      open = !["Completed", "Cancelled", "Resolved", "Approved"].includes(
        status,
      );
    return (
      <article key={id}>
        <small>
          {id} · {kind} · {e.city} · {e.date}
        </small>
        <h3>
          {name}{" "}
          <mark>
            {e.care && status === "Approved" ? "Awaiting sign-off" : status}
          </mark>
        </h3>
        {e.details && (
          <details>
            <summary>
              {kind === "Workforce" ? "Working terms" : "View details"}
            </summary>
            {e.details.split(" · ").map((x, i) => (
              <p key={i}>{x}</p>
            ))}
          </details>
        )}
        {!e.care && e.total > 0 && (
          <b>
            {money(e.total)} ·{" "}
            {status === "Cancelled"
              ? "Voided / refunded"
              : done
                ? "Settled"
                : status === "Requested"
                  ? "Pending"
                  : "Confirmed"}{" "}
          </b>
        )}
        {kind === "Workforce" && (
          <>
            <p>
              Assigned {team.length}/{e.n} · {team.join(", ")} · Full wage{" "}
              {money(e.wage!)} each · {done ? "Paid" : "Pending"}
            </p>
            {coord && open && (
              <>
                <p>
                  Available backups •{" "}
                  {roster.map((x) => x.name).join(", ") || "None"}
                </p>
                {status === "Requested" &&
                  roster.length >= e.n &&
                  action("Assign crew", "Assigned", {
                    team: roster.slice(0, e.n).map((x) => x.name),
                  })}
                {["Assigned", "Accepted"].includes(status) &&
                  action("No-show • release crew", "Requested", { team: [] })}
              </>
            )}
            {worker && status === "Assigned" && (
              <>
                {action("Accept as crew", "Accepted")}
                {action("Decline", "Requested", { team: [] })}
              </>
            )}
            {worker && status === "Accepted" && action("Check in", "Working")}
            {worker &&
              status === "Working" &&
              action("Check out & complete", "Completed")}
          </>
        )}
        {/* actions */}
        {kind === "Order" &&
          status === "Booked" &&
          (admin || role === "Supplier") &&
          action("Fulfil order", "Completed")}
        {kind === "Partner" &&
          admin &&
          status === "Requested" &&
          action("Approve partner", "Approved")}
        {kind === "Ticket" &&
          status === "Requested" &&
          admin &&
          form(fields("Resolution"), "Resolve", (d) => update("Resolved", d))}
        {kind === "Ticket" &&
          status === "Resolved" &&
          action("Reopen", "Requested")}
        {e.care && (
          <Job
            e={e}
            update={update}
            s={s}
            issue={(text) =>
              create("Ticket", "Garden issue", 0, "Requested", {
                date: today(),
                details: e.id + " · " + text,
              })
            }
          />
        )}
        {!e.care && ["Garden", "Subscription", "Quote"].includes(kind) && (
          <>
            <p>
              Care calendar · {e.date} · Water as soil dries.{" "}
              {link(8, "Report garden issue")}
            </p>
            {status === "Requested" &&
              admin &&
              action("Quote ₹5,000", "Quoted", { total: 5000 })}
            {status === "Quoted" && action("Accept quote", "Booked")}
            {status === "Active" && action("Pause", "Paused")}
            {status === "Paused" && action("Resume", "Active")}
            {["Booked", "Active", "Paused"].includes(status) &&
              changeDate(e, (d) =>
                room(
                  e.city,
                  d,
                  e.details.includes("Slot Morning") ? "Morning" : "Afternoon",
                )
                  ? update(status, "Moved to " + d, { date: d })
                  : alert("Route full"),
              )}
            {["Booked", "Active"].includes(status) &&
              (admin || role === "Urban gardener") &&
              form(
                <>
                  <label>
                    <input type="checkbox" required />
                    Checked plants, irrigation & cleanup
                  </label>
                  {fields("Worker notes|Materials|Harvest")}
                </>,
                "Complete visit",
                (d) =>
                  update(kind === "Subscription" ? "Active" : "Completed", d, {
                    date:
                      kind === "Subscription"
                        ? today(
                            Math.max(
                              1,
                              Math.round(
                                (Date.parse(e.date) - Date.parse(today())) /
                                  86400000,
                              ) +
                                Math.floor(
                                  30 /
                                    plans.find((a) => a.name === name)!.visits,
                                ),
                            ),
                          )
                        : e.date,
                  }),
              )}
            {kind === "Subscription" && open && (
              <p>Monthly renewal preview {money(e.total)}</p>
            )}
          </>
        )}
        {kind === "Visit" && (
          <>
            <p>
              {e.n} guests · {e.trip?.farm} ·{" "}
              {status === "Requested"
                ? "Group enquiry · no seats held"
                : status === "Booked"
                  ? e.hostAccepted
                    ? "Host confirmed"
                    : "Awaiting host confirmation"
                  : status === "Cancelled"
                    ? "Closed"
                    : ""}
            </p>
            {(admin || role === "Farm host") && (
              <>
                {open && action("Decline & release", "Cancelled")}
                {status === "Booked" &&
                  !e.hostAccepted &&
                  action("Accept visit", "Booked", { hostAccepted: true })}
                {status === "Booked" &&
                  e.hostAccepted &&
                  action("Finish visit", "Completed")}
                {status === "Booked" &&
                  action("Weather cancellation", "Cancelled")}
                {e.trip && (
                  <p>
                    Guide · {e.trip.guide} · Host share{" "}
                    {money(e.trip.share * e.n)}{" "}
                    {e.settled ? "paid" : done ? "due" : "projected"}
                  </p>
                )}
                {admin &&
                  done &&
                  !e.settled &&
                  action("Settle host payout", "Completed", { settled: true })}
                {status === "Requested" && (
                  <p>
                    Arrange supervised batches via{" "}
                    <Link to="/help">group support</Link> or increase capacity
                    before confirming.
                  </p>
                )}
              </>
            )}
            {open &&
              changeDate(e, (d) => {
                const t = all.find((x) => x.name === name);
                if (
                  t?.approved &&
                  seats(entries, t, d, id) >= e.n &&
                  (status === "Requested" || d !== e.date)
                )
                  update("Booked", "New date " + d, {
                    date: d,
                    hostAccepted: false,
                  });
                else alert("Choose a date with enough availability");
              })}
            <p>
              <Link to="/shop?farm=1">Shop farm produce</Link> ·{" "}
              <Link to="/experiences">Browse more visits</Link>
            </p>
          </>
        )}
        {kind === "Visit" && done && (
          <details>
            <summary>Participation certificate</summary>
            <h2>Participation · Farm visitor</h2>Participated in {name} on{" "}
            {e.date}. <button onClick={() => window.print()}>Print</button>
          </details>
        )}
        {!e.care &&
          open &&
          status !== "Working" &&
          action("Cancel", "Cancelled")}
        {done && (
          <>
            {!e.reviews.some((x) => x.startsWith(role + " ")) &&
              form(
                <>
                  {fields("Feedback")}
                  <label>
                    Rating
                    <select name="Stars">
                      {[5, 4, 3, 2, 1].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                </>,
                "Rate service",
                (d) =>
                  update(status, "Review", {
                    reviews: [...e.reviews, role + " " + d],
                  }),
              )}
            {e.reviews.map((x) => (
              <p key={x}>{x}</p>
            ))}
          </>
        )}
        <details>
          <summary>Timeline & receipt</summary>
          {e.log.map((x) => (
            <p key={x}>{x}</p>
          ))}
          <button onClick={() => window.print()}>Print receipt</button>
        </details>
      </article>
    );
  }
  function page() {
    if (p === 1)
      return (
        <>
          <WorkforceBenefits s={s} save={save} />
          <div className="wizard">
            <div className="side">
              <img src={field} alt="" />
              <div>
                <h3>Request a field crew</h3>
                <p>{city} · One day</p>
                {["Work & location", "Pay & facilities", "Review request"].map(
                  (x, i) => (
                    <div className={i === step ? "current" : ""} key={x}>
                      {i < step ? "✓" : i + 1}　{x}
                    </div>
                  ),
                )}
              </div>
            </div>
            <div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (step < 2) {
                    const info = Object.fromEntries(
                      new FormData(e.currentTarget),
                    ) as Record<string, string>;
                    setInfo({ ...infoState, ...info });
                    advance(step + 1);
                    window.scrollTo(0, 0);
                    return;
                  }
                  if (n > available.length || date < today()) {
                    advance(0);
                    return;
                  }
                  create("Workforce", task, amount, "Requested", {
                    n,
                    wage: w,
                    details:
                      Object.entries(infoState)
                        .filter(([, v]) => v)
                        .map(([k, v]) => k + " • " + v)
                        .join(" · ") +
                      " · Transport " +
                      (t ? "included" : "not included") +
                      " · Meals " +
                      (m ? "included" : "not included"),
                  });
                }}
              >
                <small>Step {step + 1} of 3</small>
                <div hidden={step !== 0}>
                  <fieldset disabled={step !== 0}>
                    <h2>Where do you need help?</h2>
                    {fields("District|Mandal|Village|Crop or livestock")}
                    <div className="grid">
                      {select("Task", tasks, task, pick)}
                      {when}
                      {num("Workers", n, count, 1, available.length)}
                      <label>
                        Shift
                        <select name="Shift">
                          <option>7 am – 3 pm</option>
                          <option>8 am – 4 pm</option>
                          <option>9 am – 5 pm</option>
                        </select>
                      </label>
                    </div>
                    <p>
                      {available.length} workers available in {city} for this
                      date.
                      {n > available.length
                        ? " Choose another day or a smaller crew."
                        : ""}
                    </p>
                  </fieldset>
                </div>
                <div hidden={step !== 1}>
                  <fieldset disabled={step !== 1}>
                    <h2>Set the working terms</h2>
                    {num("Daily wage per worker (₹)", w, wage)}
                    {fields(
                      "Water & rest facilities|Protective equipment|Additional skills (optional)|Notes (optional)",
                    )}
                    {check("Add transport · ₹100 per person", t, ride)}
                    {check("Add meals · ₹60 per person", m, meal)}
                    <p>
                      Adult workers only. Machinery requires a verified
                      operator. Chemical handling is excluded.
                    </p>
                  </fieldset>
                </div>
                {step === 2 && (
                  <>
                    <h2>Review your request</h2>
                    <h3>
                      {task} · {date}
                    </h3>
                    {Object.entries(infoState)
                      .filter(([, v]) => v)
                      .map(([k, v]) => (
                        <p key={k}>
                          {k} · {v}
                        </p>
                      ))}
                    <hr />
                    <p>
                      {n} × {money(w)} in wages · {money(n * w)}
                    </p>
                    <p>Coordination · {money(n * 75)}</p>
                    <p>
                      Transport · {money(t ? n * 100 : 0)}　 Meals ·{" "}
                      {money(m ? n * 60 : 0)}
                    </p>
                    <h3>Total {money(amount)}</h3>
                    <p>
                      Workers receive the full wage. A coordinator will match
                      your request with an available crew.
                    </p>
                  </>
                )}
                {step > 0 && (
                  <button
                    type="button"
                    className="back"
                    onClick={() => advance(step - 1)}
                  >
                    Back
                  </button>
                )}
                <button type="submit">
                  {["Continue", "Review request", "Request crew"][step]}{" "}
                  <ArrowRight size={17} />
                </button>
              </form>
              <details>
                <summary>Looking for work or equipment?</summary>
                <p>{link(7, "Register as a worker")}</p>
                {link(8, "Equipment rental or farm contract enquiry")}
              </details>
            </div>
          </div>
        </>
      );
    if (p === 6 || p === 9)
      return (
        <>
          {p === 9 && (
            <article>
              <h2>
                {role} workspace ·{" "}
                {role === "Urban gardener" ? s.activeGardener : null}
                {
                  ["Anu", "Balu", "Ravi", "", "Ram", "Latha", "Vijay", "Uma"][
                    roles.indexOf(role)
                  ]
                }
              </h2>
              {role === "Rural worker" && (
                <WorkforceBenefits s={s} save={save} />
              )}
              {role === "Rural worker" &&
                workers
                  .filter((x) => x.city === city)
                  .map((x) => (
                    <p key={x.name}>
                      {x.name} · 3 years · safety trained · {x.skills.length}{" "}
                      skills ·{" "}
                      {x.verified ? "Operator verified" : "Manual only"} ·
                      Consent required per job
                    </p>
                  ))}
              {link(8, "Report a grievance")}
              {dashboard()}
            </article>
          )}
          {(p === 9 ? visible : entries).length ? (
            (p === 9 ? visible : entries).map(record)
          ) : (
            <p>No records yet. {link(0, "Explore services")}</p>
          )}
        </>
      );
    /* more */
    if (p === 4) {
      const inputs = ["Biofertilisers", "Bio-nutrients", "Organic inputs"];
      const inputCategory = "Biofertilisers & nutrients";
      const matchingProducts = goods.filter((x) => {
        if (inputs.includes(filter)) return x.supplier === filter;
        if (filter === inputCategory) return inputs.includes(x.supplier);
        const garden = supplies.includes(x) && x.supplier !== "Farm equipment";
        return matches(
          [x.name, x.supplier, garden ? "Garden supplies" : ""].join(" "),
        );
      });
      return (
        <>
          <div className="shopBanners">
            {["Farm equipment", inputCategory].map((x, i) => (
              <button key={x} onClick={() => find(x)}>
                <Picture index={8 + i} />
                <span>
                  {x} <ArrowUpRight size={18} />
                </span>
              </button>
            ))}
          </div>
          {searchBox}
          <div className="shopFilters">
            {[
              "All products",

              "Biofertilisers",
              "Bio-nutrients",
              "Organic inputs",
              "Garden supplies",
              "Farm produce",
            ].map((label, i) => (
              <button
                key={label}
                className={filter === (i ? label : "") ? "" : "back"}
                onClick={() => find(i ? label : "")}
              >
                {label}
              </button>
            ))}
          </div>{" "}
          <article>
            <h2>Cart · {money(total)}</h2>
            {basket.length ? (
              <>
                {basket.map((x) => (
                  <div key={x.name}>
                    {x.name}{" "}
                    <button
                      onClick={() => quantity(x.name, s.cart[x.name] - 1)}
                    >
                      −
                    </button>{" "}
                    {s.cart[x.name]}{" "}
                    <button
                      disabled={s.cart[x.name] >= availableStock(x.name)}
                      onClick={() => quantity(x.name, s.cart[x.name] + 1)}
                    >
                      +
                    </button>
                  </div>
                ))}
                <p>Estimated delivery in 3 days · {city}</p>
                <button
                  onClick={() => {
                    if (
                      basket.every(
                        (x) => s.cart[x.name] <= availableStock(x.name),
                      )
                    )
                      create("Order", "Shop order", total, "Booked", {
                        cart: s.cart,
                        date: today(3),
                        details: basket
                          .map((x) => x.name + " × " + s.cart[x.name])
                          .join(", "),
                      });
                  }}
                >
                  Place order
                </button>
              </>
            ) : (
              "Your cart is empty."
            )}
          </article>
          <div className="grid">
            {!matchingProducts.length && (
              <p>
                No products match your search.{" "}
                <button className="back" onClick={() => find("")}>
                  Clear search
                </button>
              </p>
            )}
            {matchingProducts.map((x) => (
              <article key={x.name}>
                <small>{x.supplier}</small>
                <h3>{x.name}</h3>
                {x.restricted ? (
                  <>
                    <p>
                      {money(x.price)} · Enquiry only · Licence and label checks
                      required where applicable.
                    </p>
                    {link(8, "Enquire")}
                  </>
                ) : (
                  <>
                    <p>
                      {money(x.price)} each · {availableStock(x.name)} left
                    </p>
                    <button
                      disabled={availableStock(x.name) <= (s.cart[x.name] || 0)}
                      onClick={() =>
                        quantity(x.name, (s.cart[x.name] || 0) + 1)
                      }
                    >
                      Add to cart{" "}
                      {s.cart[x.name] ? "· " + s.cart[x.name] + " in cart" : ""}
                    </button>
                  </>
                )}
              </article>
            ))}
          </div>
        </>
      );
    }
    if (p === 7)
      return form(
        <>
          {fields(
            "Display name|Role|Skills & training|Service zones|Availability",
          )}
          <label>
            <input required type="checkbox" /> Adult partner · consent given ·
            safety checklist reviewed
          </label>
        </>,
        "Submit for verification",
        (details) =>
          create("Partner", "Verification", 0, "Requested", {
            details,
            date: today(),
          }),
      );
    if (p === 8 || p === 11)
      return form(
        <>
          {select(
            "Topic",
            [
              "Support",
              "Equipment rental",
              "Farm contract",
              "Group visit",
              "Product enquiry",
              "Grievance",
              "Safety incident",
            ],
            topic,
            setTopic,
          )}
          {topic === "Group visit" &&
            fields("Group type|Size|Dates|Dietary & access needs")}
          {fields("Reference or alias|Message")}
          <label>
            Severity
            <select name="Severity">
              <option>Normal</option>
              <option>Urgent</option>
            </select>
          </label>
          <p>For emergencies contact local emergency services.</p>
        </>,
        "Save ticket",
        (details) =>
          create("Ticket", topic, 0, "Requested", {
            details: "Owner • Admin · " + details,
            date: today(),
          }),
      );
    if (p === 5) return <Learn />;
    if (p === 10) return <About />;
    if (p === 13) return <Logistics />;
    if (p === 12)
      return (
        <p>
          Adults only for work. Stop unsafe tasks and report concerns through
          Help. Cancel open reservations before work starts for a full refund.
          Records stay in this browser until reset. Never enter personal or
          financial information.
        </p>
      );
    if (p === 3) return <Garden key={city} save={save} s={s} book={create} />;
    if (p === 2)
      return (
        <Tourism
          s={s}
          save={save}
          all={all}
          book={(t, d) => create("Visit", t.name, d.total, d.status, d)}
        />
      );
    const story = stories[slide];
    return (
      <>
        <div
          className={"hero scene" + slide}
          aria-label="Featured services"
          onTouchStart={(e) => (start.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const delta = e.changedTouches[0].clientX - start.current;
            if (Math.abs(delta) > 55) move(delta < 0 ? 1 : -1);
          }}
        >
          <img
            key={slide}
            className="cover"
            src={story.photo}
            alt={story.alt}
          />
          <div className="copy" aria-live="polite">
            <div className="eyebrow">{story.label}</div>
            <h1>
              {story.top}
              <br />
              <i>{story.bottom}</i>
            </h1>
            <p>{story.text}</p>
            <Link className="cta" to={"/" + paths[slide + 1]}>
              {story.action}
              <ArrowRight size={20} />
            </Link>
          </div>
          <div className="controls">
            <button aria-label="Previous story" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next story" onClick={() => move(1)}>
              <ArrowRight />
            </button>
            <span>0{slide + 1}</span>
            <div className="track">
              <div style={{ width: ((slide + 1) * 100) / 3 + "%" }} />
            </div>
            03
            <div className="thumbs">
              {stories.map((x, i) => (
                <button
                  key={i}
                  aria-label={x.label}
                  aria-pressed={slide === i}
                  onClick={() => show(i)}
                >
                  <img src={x.photo} alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <h2 className="connected">Connected services</h2>
        <div className="services">
          {[
            ...stories,
            { label: "Agri Logistics", desc: "B2B · Coming soon", icon: Truck },
          ].map(({ icon: Icon, label, desc }, i) => (
            <Link to={"/" + paths[i === 3 ? 13 : i + 1]} key={i}>
              <span>
                <Icon size={29} strokeWidth={1.6} />
              </span>
              <div>
                <b>
                  {te
                    ? [
                        "వ్యవసాయ పనులు",
                        "వ్యవసాయ అనుభవాలు",
                        "పట్టణ తోటలు",
                        "వ్యవసాయ రవాణా",
                      ][i]
                    : label}
                </b>
                <div>{desc}</div>
              </div>
              <ArrowUpRight size={20} />
            </Link>
          ))}
        </div>
      </>
    );
  }
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") menu("");
        }}
      >
        <Link className="brand" to="/home">
          <img width="46" height="46" src={identity} alt="" />
          <span>
            Agri Workforce <em>Ecosystem</em>
          </span>
        </Link>
        <nav>
          <button
            aria-expanded={panel === "services"}
            onClick={() => toggle("services")}
          >
            Services <ChevronDown size={15} />
          </button>
          {link(4)}
          {link(5)}
          {link(10)}
        </nav>
        <button
          className="place"
          onClick={() => toggle("city")}
          aria-expanded={panel === "city"}
        >
          <MapPin size={17} />
          {city}
          <ChevronDown size={15} />
        </button>
        <button
          className="theme"
          aria-label={s.night ? "Light mode" : "Night mode"}
          onClick={() => save({ night: !s.night })}
        >
          {s.night ? <Light size={21} /> : <Moon size={21} />}
        </button>
        <Assistant te={te} />
        <button
          className="account"
          aria-label="Account and menu"
          aria-expanded={panel === "account"}
          onClick={() => toggle("account")}
        >
          <Menu size={19} />
          <CircleUserRound size={27} />
        </button>
        {panel && (
          <>
            <div className="scrim" onClick={() => menu("")} />
            <div
              className={
                "pop " +
                (panel === "account"
                  ? "settings"
                  : panel === "services"
                    ? "serviceMenu"
                    : panel)
              }
            >
              {panel === "services" && [1, 2, 3, 13].map((i) => link(i))}
              {panel === "city" &&
                cities.map((x) => (
                  <button
                    key={x}
                    onClick={() => {
                      save({ city: x });
                      menu("");
                    }}
                  >
                    {x}
                    {x === city ? " ✓" : ""}
                  </button>
                ))}
              {panel === "account" && (
                <>
                  <div className="mobileNav">
                    {[1, 2, 3, 13, 4, 5, 10].map((i) => link(i))}
                  </div>
                  {[6, 9, 7, 8].map((i) => link(i))}
                  {select("Switch role", roles, role, (x) => {
                    save({ role: x as Role });
                    menu("");
                  })}
                  <button onClick={() => save({ te: !te })}>
                    {te ? "English" : "తెలుగు"}
                  </button>
                  <button
                    onClick={() => {
                      if (confirm("Clear all saved changes?")) {
                        save(seed());
                        go("/home");
                        location.reload();
                      }
                    }}
                  >
                    Reset workspace
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </header>
      <main key={p} className={p ? "inside" : "landing"}>
        {error && <p role="alert">{error}</p>}
        {p !== 0 && (
          <>
            {link(0, "← Home")}
            <h1>{nav[p]}</h1>
          </>
        )}
        {page()}
      </main>

      <footer>
        {[13, 7, 8, 11, 12].map((i) => link(i))}
        <p>
          Agri Workforce Ecosystem is a prototype. Profiles, availability,
          prices and metrics are illustrative. No real bookings, messages or
          payments are processed.
        </p>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <HashRouter>
    <App />
  </HashRouter>,
);
