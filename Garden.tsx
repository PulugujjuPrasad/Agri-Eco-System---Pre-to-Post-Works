import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Leaf, MapPin } from "lucide-react";
import roof from "./photos/garden.webp";
import {
  cities,
  today,
  goods,
  type State,
  type Entry,
  type Status,
} from "./model";
import {
  spaces,
  offers,
  zones,
  windows,
  eligible,
  scopeFor,
  costs,
  addDays,
  economics,
  type Care,
  type Gardener,
  type Report,
} from "./urban";
import "./garden.css";
type Props = { s: State; save: (a: Partial<State>) => void };
const rs = (n: number) => "₹" + n.toLocaleString("en-IN");
const data = (f: HTMLFormElement) =>
  Object.fromEntries(new FormData(f)) as Record<string, string>;
function Pick({
  label,
  list,
  value,
  set,
}: {
  label: string;
  list: string[];
  value: string;
  set: (v: string) => void;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => set(e.target.value)}>
        {list.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </label>
  );
}
function Check({ children }: { children: ReactNode }) {
  return (
    <label>
      <input required type="checkbox" /> {children}
    </label>
  );
}
function Bill({ c, total }: { c: Care; total: number }) {
  const { labour, other } = costs(c, total);
  return (
    <div className="bill">
      <p>
        Labour · {c.visits} × {rs(c.pay)}
        <b>{rs(labour)}</b>
      </p>
      <p>
        Travel<b>{rs(c.travel)}</b>
      </p>
      <p>
        Materials allowance<b>{rs(c.materials)}</b>
      </p>
      <p>
        Coordination & quality<b>{rs(other)}</b>
      </p>
      <h3>
        Total {c.visits > 1 ? "per month" : ""}
        <b>{rs(total)}</b>
      </h3>
      <p>
        Taxes not modelled. Extra materials, parts and overtime require a
        separate quote. Report service defects within 48 hours for review and a
        corrective visit. Weather damage and normal plant loss are excluded.
      </p>
    </div>
  );
}
function Photo({ label = "Optional photo" }: { label?: string }) {
  const [ok, allow] = useState(false),
    [src, show] = useState("");
  return (
    <details>
      <summary>{label} · private preview</summary>
      <label>
        <input
          type="checkbox"
          checked={ok}
          onChange={(e) => {
            allow(e.target.checked);
            show("");
          }}
        />{" "}
        I have permission to preview this photo here. No upload or storage.
      </label>
      {ok && (
        <input
          type="file"
          accept="image/*"
          aria-label="Site photo"
          onChange={(e) => {
            if (src) URL.revokeObjectURL(src);
            const f = e.target.files?.[0];
            show(f ? URL.createObjectURL(f) : "");
          }}
        />
      )}
      {src && <img src={src} width="160" alt="Site preview" />}
    </details>
  );
}
export function Garden({
  s,
  save,
  book,
}: Props & {
  book: (
    kind: string,
    name: string,
    total: number,
    status: Status,
    d: Partial<Entry>,
  ) => void;
}) {
  const tr = (en: string, te: string) => (s.te ? te : en);
  const [stage, step] = useState(0),
    [space, setSpace] = useState(spaces[0]),
    [zone, setZone] = useState(zones(s.city)[0]),
    [district, setDistrict] = useState(
      s.city === cities[0] ? "Rangareddy" : "NTR",
    ),
    [town, setTown] = useState(
      s.city === cities[0] ? "Hyderabad" : "Vijayawada",
    ),
    [pin, setPin] = useState(s.city === cities[0] ? "500081" : "520010"),
    [choice, select] = useState("Standard"),
    [date, day] = useState(today(1)),
    [slot, time] = useState(windows[0]),
    [risk, flag] = useState("Safe access"),
    [info, setInfo] = useState<Record<string, string>>({}),
    [segment, customer] = useState("Household"),
    [area, size] = useState(60);
  const address = [zone, town.trim(), district.trim(), s.city, pin].join(", ");
  const specialist = [
    "Protected cultivation",
    "Hydroponics",
    "Mushrooms",
    "Aquaponics",
    "Sericulture",
    "Urban orchard",
  ].includes(space);
  const unsafe = risk !== "Safe access",
    options = offers.filter((x) => !s.hiddenOffers.includes(x.name)),
    o = options.find((x) => x.name === choice) || options[0];
  if (!o) return <Link to="/help">Contact our garden team</Link>;
  const custom =
    o.skill === "Installation" ||
    o.name === "Premium" ||
    area > 150 ||
    space === "Terrace" ||
    space === "Vertical garden";
  const c = scopeFor(o, space, zone, slot, info.Plants || ""),
    cost = o.name === "Installation" && space !== "Balcony" ? 25000 : o.price,
    monthly = c.visits > 1;
  const free = eligible(s, s.city, date, c);
  function change(n: number) {
    step(n);
    window.scrollTo(0, 0);
  }
  const title = (
    <>
      <small>
        {s.city}　 /　{tr("Step", "దశ")} {stage + 1} / 3
      </small>
      <h2>
        {
          [
            tr("What are you growing?", "మీ తోటను ఎంచుకోండి"),
            tr("Tell us about the site", "తోట వివరాలు"),
            tr("Review your plan", "మీ ప్రణాళిక"),
          ][stage]
        }
      </h2>
    </>
  );
  const terms = (
    <p>
      Up to 150 sq ft per standard visit · 2 hours. Water between visits and
      report leaks. You keep the harvest. Yield is not guaranteed.
    </p>
  );
  if (stage === 0)
    return (
      <div className="urban">
        <div className="guide">
          <img src={roof} alt="Gardener caring for terrace tomatoes" />
          <form
            className="gardenLocation"
            onSubmit={(e) => {
              e.preventDefault();
              if (specialist)
                book("Ticket", "Specialist referral", 0, "Requested", {
                  details: space + " · " + address,
                  date: today(),
                });
              else change(1);
            }}
          >
            {title}
            <div className="grid">
              <Pick
                label={tr("State", "రాష్ట్రం")}
                list={cities}
                value={s.city}
                set={(city) => save({ city })}
              />
              <label>
                {tr("District", "జిల్లా")}
                <input
                  required
                  pattern=".*\S.*"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                />
              </label>
              <label>
                {tr("City", "నగరం")}
                <input
                  required
                  pattern=".*\S.*"
                  value={town}
                  onChange={(e) => setTown(e.target.value)}
                />
              </label>
              <label>
                {tr("PIN code", "పిన్ కోడ్")}
                <input
                  inputMode="numeric"
                  autoComplete="postal-code"
                  required
                  pattern="[1-9][0-9]{5}"
                  title="Enter a six-digit PIN code"
                  maxLength={6}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                />
              </label>
              <Pick
                label={tr("Garden type", "తోట రకం")}
                list={spaces}
                value={space}
                set={setSpace}
              />
              <Pick
                label={tr("Neighbourhood", "ప్రాంతం")}
                list={zones(s.city)}
                value={zone}
                set={(z) => {
                  setZone(z);
                  setPin(
                    z === "Madhapur"
                      ? "500081"
                      : z === "Kondapur"
                        ? "500084"
                        : "520010",
                  );
                }}
              />
            </div>
            {specialist ? (
              <>
                <p>
                  Specialist review only. We do not schedule this system for
                  household visits. Ask for a feasibility review of space,
                  water, hygiene and training.
                </p>
                <button type="submit">Request specialist advice</button>
              </>
            ) : (
              <>
                <Pick
                  label={tr("Service", "సేవ")}
                  list={options.map((a) => a.name)}
                  value={o.name}
                  set={select}
                />
                <p>{o.scope}</p>
                <h3>
                  {rs(cost)} {monthly ? "/ month" : ""} · {o.visits}{" "}
                  {monthly ? "visits" : "visit"}
                </h3>
                <button type="submit">
                  {tr("Continue", "కొనసాగించండి")} <ArrowRight size={16} />
                </button>
              </>
            )}
          </form>
        </div>
        {!specialist && (
          <>
            <h2>{tr("Compare maintenance plans", "నెలవారీ సేవలు")}</h2>
            <div className="tiers">
              {options
                .filter((x) =>
                  ["Basic", "Standard", "Premium"].includes(x.name),
                )
                .map((x) => (
                  <button
                    key={x.name}
                    aria-pressed={o.name === x.name}
                    onClick={() => {
                      select(x.name);
                      window.scrollTo(0, 0);
                    }}
                  >
                    <Leaf />
                    <h3>{x.name}</h3>
                    {rs(x.price)} / month · {x.visits} visits<p>{x.scope}</p>
                  </button>
                ))}
            </div>
            {terms}
          </>
        )}
        <Link to="/shop?garden=1">Shop garden supplies</Link>　
        <Link to="/bookings">My garden visits</Link>
      </div>
    );
  return (
    <div className="urban wizard">
      <div className="side">
        <img src={roof} alt="" />
        <div>
          <h3>{space}</h3>
          <p>
            <MapPin size={16} /> {address}
          </p>
          <p>
            <CalendarDays size={16} /> {o.name} · {o.visits} × 2 hours
          </p>
          {o.scope}
        </div>
      </div>
      <div>
        <form
          hidden={stage !== 1}
          onSubmit={(e) => {
            e.preventDefault();
            setInfo(data(e.currentTarget));
            change(2);
          }}
        >
          {title}
          <div className="grid">
            <Pick
              label="Customer type"
              list={[
                "Household",
                "Villa",
                "Apartment association",
                "School or college",
                "Office",
                "Hospital",
                "Hotel or restaurant",
                "Nursery",
                "Hobby grower",
              ]}
              value={segment}
              set={customer}
            />
            <label>
              Area (sq ft)
              <input
                required
                type="number"
                min={1}
                max={50000}
                value={area || ""}
                onChange={(e) => size(+e.target.value)}
              />
            </label>
            {Object.entries({
              Sunlight: ["4–6 hours", "Under 4 hours", "Over 6 hours"],
              Water: ["Tap nearby", "Stored water", "No reliable water"],
              Drainage: ["Free draining", "Water pooling", "Unknown"],
              Access: ["Ground level", "Lift", "Stairs"],
              Budget: ["Under ₹1,000", "₹1,000–3,000", "Over ₹3,000"],
            }).map(([k, opts]) => (
              <label key={k}>
                {k}
                <select name={k}>
                  {opts.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
            ))}
            <label>
              Current plants
              <input
                name="Plants"
                placeholder="None, herbs, tomatoes…"
                required
                pattern=".*\S.*"
              />
            </label>
            <label>
              Desired crops or goal
              <input name="Goal" required pattern=".*\S.*" />
            </label>
          </div>
          <Pick
            label="Access, roof load & waterproofing"
            value={risk}
            set={flag}
            list={[
              "Safe access",
              "Load or waterproofing uncertain",
              "Unsafe edges or access",
            ]}
          />
          {unsafe && (
            <p role="alert">
              Work blocked. Obtain professional clearance before requesting an
              on-site service.
            </p>
          )}
          <Photo />
          <Check>
            I consent to sharing these site details for scheduling and have
            permission to request the service.
          </Check>
          <button type="button" className="back" onClick={() => change(0)}>
            Back
          </button>
          <button>{tr("Review plan", "సమీక్షించండి")}</button>
        </form>
        {stage === 2 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const hold =
                unsafe ||
                info.Drainage !== "Free draining" ||
                info.Water === "No reliable water";
              if (!hold && !custom && !free.length) return;
              const details = [
                segment,
                address,
                space,
                area + " sq ft",
                risk,
                ...Object.entries(info).map(([k, v]) => k + " • " + v),
              ].join(" · ");
              book(
                monthly ? "Subscription" : "Garden",
                o.name,
                cost,
                hold || custom ? "Requested" : monthly ? "Active" : "Booked",
                {
                  details,
                  date,
                  team: hold || custom ? [] : [free[0].name],
                  care: {
                    ...c,
                    first: date,
                    hold: hold ? "Site safety review required" : undefined,
                    paid: !hold && !custom,
                  },
                },
              );
            }}
          >
            {title}
            <h3>
              {space} · {o.name}
            </h3>
            <p>{o.scope}</p>
            {Object.entries(info).map(([k, v]) => (
              <span key={k}>
                {k} · {v}　
              </span>
            ))}
            {terms}
            {unsafe ||
            info.Drainage !== "Free draining" ||
            info.Water === "No reliable water" ? (
              <>
                <p role="alert">
                  Site concerns prevent booking. Only a remote referral can be
                  requested. No payment is due.
                </p>
                <button
                  type="button"
                  className="back"
                  onClick={() => change(1)}
                >
                  Edit
                </button>
                <button>Request safety review</button>
              </>
            ) : (
              <>
                {custom && (
                  <p>
                    Estimate only. The team must assess the site and approve a
                    quote before payment. Rooftops need qualified structural
                    clearance.
                  </p>
                )}
                <Bill c={c} total={cost} />
                <div className="grid">
                  <label>
                    First visit
                    <input
                      type="date"
                      required
                      min={today()}
                      value={date}
                      onChange={(e) => day(e.target.value)}
                    />
                  </label>
                  <Pick
                    label="Arrival window"
                    list={windows}
                    value={slot}
                    set={time}
                  />
                </div>
                {!free.length && (
                  <p role="alert">
                    No matching gardener available. Choose another day or time.
                  </p>
                )}
                <Check>
                  I accept the scope and price. Unused visits are refundable
                  before work starts.
                </Check>
                <button
                  type="button"
                  className="back"
                  onClick={() => change(1)}
                >
                  Edit
                </button>
                <button disabled={!custom && !free.length}>
                  {custom
                    ? tr("Request assessment", "పరిశీలన కోరండి")
                    : monthly
                      ? tr("Subscribe & pay", "నెలవారీ చెల్లింపు")
                      : tr("Book & pay", "బుక్ చేయండి")}
                </button>
              </>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
type Change = (status: Status, note: string, diff?: Partial<Entry>) => void;
export function Job({
  e,
  s,
  update,
  issue,
}: {
  e: Entry;
  s: State;
  update: Change;
  issue: (text: string) => void;
}) {
  const c = e.care!,
    { status, date, team } = e;
  const [message, warn] = useState(""),
    [newDate, reschedule] = useState(
      status === "Completed" && c.visits > 1
        ? [addDays(c.first, 30), addDays(date, 1), today()].sort().pop()!
        : date,
    ),
    [slot, time] = useState(c.slot),
    [work, choose] = useState(""),
    [price, setPrice] = useState(e.total);
  const admin = s.role === "Admin",
    worker = s.role === "Urban gardener",
    owner = s.role === "Customer" || s.role === "Farmer",
    assigned = worker && team[0] === s.activeGardener;
  const pending = ["Active", "Booked"].includes(status),
    month = c.visits > 1,
    base = month ? "Active" : "Booked";
  const last = c.reports.at(-1),
    signed = c.reports.filter((x) => x.signed).length,
    done = signed - (c.cycle - 1) * c.visits;
  const match = eligible(s, e.city, date, c, e.id);
  function change(
    status: Status,
    note: string,
    patch: Partial<Care> = {},
    extra: Partial<Entry> = {},
  ) {
    warn("");
    update(status, note, { care: { ...c, ...patch }, ...extra });
  }
  function schedule(d: string, slot: string, next: Status, renew = false) {
    const updated = { ...c, slot, declined: [] },
      candidate = eligible(s, e.city, d, updated, e.id)[0];
    if (renew && d <= date) {
      warn("Renewal must start after the previous visit.");
      return;
    }
    if (!candidate || !d || d < today()) {
      warn("No eligible worker for this time. Choose another date or window.");
      return;
    }
    change(
      next,
      renew ? "Renewed and paid" : "Visit scheduled " + d + " " + slot,
      {
        slot,
        declined: [],
        ...(renew ? { cycle: c.cycle + 1, first: d } : {}),
      },
      { team: [candidate.name], date: d },
    );
  }
  function modify(index: number, patch: Partial<Report>) {
    return c.reports.map((r, i) => (i === index ? { ...r, ...patch } : r));
  }
  const tr = (x: string, y: string) => (s.te ? y : x);
  const open = !["Cancelled", "Completed"].includes(status);
  return (
    <div className="gardenJob">
      <h3>
        {c.space} · {c.zone}
      </h3>
      <p>{c.scope}</p>
      <p>
        {c.slot} · {c.skill} · Visit {Math.min(c.visits, done + 1)} of{" "}
        {c.visits} {month ? " · Cycle " + c.cycle : ""}
      </p>
      {c.hold ? (
        <>
          <p role="alert">
            Site safety review required. No further visits until cleared.
            Resolve access, water or structural concerns with a qualified
            professional before reapplying.
          </p>
          {admin && open && (
            <form
              onSubmit={(ev) => {
                ev.preventDefault();
                change(c.paid ? "Paused" : "Requested", "Clearance recorded", {
                  hold: undefined,
                });
              }}
            >
              <Check>Professional clearance and safe access verified</Check>
              <button>Clear safety hold</button>
            </form>
          )}
          {c.refund !== undefined && <p>Refund {rs(c.refund)}</p>}
        </>
      ) : (
        <>
          {!worker && (
            <details>
              <summary>
                {c.paid ? "Invoice " + e.id : "Price breakdown"} · {rs(e.total)}
              </summary>
              <Bill c={c} total={e.total} />
              <p>
                {c.paid ? "Payment recorded" : "Awaiting approval"} · {date} ·{" "}
                {e.city}
              </p>
              {c.refund !== undefined && <p>Refund {rs(c.refund)}</p>}
              <button onClick={() => window.print()}>Print invoice</button>
            </details>
          )}
          {status === "Requested" && (
            <>
              <p>Assessment pending · No payment taken</p>
              {admin && (
                <form
                  onSubmit={(ev) => {
                    ev.preventDefault();
                    change(
                      "Quoted",
                      "Suitability approved · " +
                        data(ev.currentTarget).findings,
                      {},
                      { total: price },
                    );
                  }}
                >
                  <label>
                    Site findings and agreed scope
                    <input name="findings" required />
                  </label>
                  <label>
                    Final quote ₹
                    <input
                      type="number"
                      required
                      min={c.pay * c.visits + c.travel + c.materials}
                      max={999999}
                      value={price || ""}
                      onChange={(ev) => setPrice(+ev.target.value)}
                    />
                  </label>
                  <Check>
                    Suitability, site permissions, and required structural
                    clearance verified
                  </Check>
                  <button>Approve quote</button>
                </form>
              )}
            </>
          )}
          {status === "Quoted" && owner && (
            <>
              <p>
                {[...e.log]
                  .reverse()
                  .find((x) => x.includes("Suitability approved"))}
              </p>
              <button
                disabled={!match.length || date < today()}
                onClick={() =>
                  change(
                    base,
                    "Scope accepted and paid",
                    { paid: true },
                    { team: [match[0].name] },
                  )
                }
              >
                Accept & pay {rs(e.total)}
              </button>
              {(!match.length || date < today()) && (
                <p>Select another window.</p>
              )}
            </>
          )}
          {c.paid && open && (
            <p>
              {team.length ? "Gardener · " + team[0] : "Awaiting backup"} ·{" "}
              {status === "Accepted"
                ? "Confirmed"
                : status === "Working"
                  ? "On site"
                  : status === "Approved"
                    ? "Awaiting sign-off"
                    : status === "Paused"
                      ? "Paused"
                      : "Awaiting acceptance"}
            </p>
          )}
          {pending && admin && (
            <>
              <Pick
                label="Verified, available gardener"
                list={["Choose a gardener", ...match.map((w) => w.name)]}
                value={work}
                set={choose}
              />
              <button
                disabled={!match.some((w) => w.name === work)}
                onClick={() =>
                  change(base, "Assigned " + work, {}, { team: [work] })
                }
              >
                Assign gardener
              </button>
            </>
          )}
          {month && pending && owner && (
            <button
              onClick={() =>
                change("Paused", "Subscription paused", {}, { team: [] })
              }
            >
              Pause
            </button>
          )}
          {(owner || admin) &&
            (pending ||
              status === "Paused" ||
              status === "Accepted" ||
              status === "Quoted" ||
              (status === "Completed" && month)) && (
              <>
                {status === "Paused" && (
                  <button onClick={() => schedule(newDate, slot, base)}>
                    Resume
                  </button>
                )}
                <details open={status === "Completed"}>
                  <summary>
                    {status === "Completed"
                      ? "Renew subscription"
                      : "Change visit date"}
                  </summary>
                  <label>
                    New date
                    <input
                      type="date"
                      min={today()}
                      value={newDate}
                      onChange={(ev) => reschedule(ev.target.value)}
                    />
                  </label>
                  <Pick
                    label="New window"
                    list={windows}
                    value={slot}
                    set={time}
                  />
                  <button
                    onClick={() => {
                      if (status === "Quoted") {
                        if (
                          newDate >= today() &&
                          eligible(s, e.city, newDate, { ...c, slot }, e.id)
                            .length
                        )
                          change(
                            "Quoted",
                            "Requested date updated",
                            { slot },
                            { date: newDate },
                          );
                        else warn("Select an available date");
                        return;
                      }
                      schedule(newDate, slot, base, status === "Completed");
                    }}
                  >
                    {status === "Completed"
                      ? "Renew & pay " + rs(e.total)
                      : "Reschedule"}
                  </button>
                </details>
              </>
            )}
          {assigned && open && (
            <>
              <p>
                Pay {rs(c.pay)} + travel {rs(Math.floor(c.travel / c.visits))} ·
                No placement fees. Agree overtime in advance.
              </p>
              {pending && (
                <button
                  disabled={
                    !match.some((x) => x.name === team[0]) || date < today()
                  }
                  onClick={() => change("Accepted", "Gardener accepted")}
                >
                  {tr("Accept job", "పని అంగీకరించండి")}
                </button>
              )}
              {(pending || status === "Accepted") && (
                <button
                  className="back"
                  onClick={() => {
                    const declined = [...c.declined, team[0]],
                      backup = match.find((x) => !declined.includes(x.name));
                    change(
                      base,
                      "Declined by " + team[0],
                      { declined },
                      { team: backup ? [backup.name] : [] },
                    );
                  }}
                >
                  Decline job
                </button>
              )}
              {status === "Accepted" && (
                <button onClick={() => change("Working", "Arrival recorded")}>
                  {tr("Check in", "హాజరు నమోదు")}
                </button>
              )}
              {status === "Working" && (
                <form
                  onSubmit={(ev) => {
                    ev.preventDefault();
                    const f = data(ev.currentTarget);
                    const r: Report = {
                      worker: team[0],
                      date,
                      pay: c.pay,
                      travel: Math.floor(c.travel / c.visits),
                      notes: Object.entries(f)
                        .map(([k, v]) => k + " · " + v)
                        .join(" / "),
                      minutes: +f.Travel,
                      onTime: f.Arrival === "Within window",
                      signed: false,
                      paid: false,
                    };
                    change("Approved", "Visit report submitted", {
                      reports: [...c.reports, r],
                    });
                  }}
                >
                  <Check>
                    {tr("Access, PPE and water checked", "భద్రత, నీరు పరిశీలించాను")}
                  </Check>
                  <Check>
                    {tr(
                      "Agreed work and plant checks finished",
                      "పని పూర్తి చేశాను",
                    )}
                  </Check>
                  <Check>
                    {tr(
                      "Site cleaned and care guidance provided",
                      "శుభ్రం చేసి సూచనలు ఇచ్చాను",
                    )}
                  </Check>
                  <label>
                    Arrival
                    <select name="Arrival">
                      <option>Within window</option>
                      <option>Late</option>
                    </select>
                  </label>
                  <label>
                    Travel minutes
                    <input
                      type="number"
                      min="0"
                      max="600"
                      required
                      name="Travel"
                      defaultValue={20}
                    />
                  </label>
                  {[
                    "Plant health",
                    "Tasks and materials",
                    "Harvest and next steps",
                    "Exceptions or none",
                  ].map((x) => (
                    <label key={x}>
                      {x}
                      <input name={x} required pattern=".*\S.*" />
                    </label>
                  ))}
                  <Photo label="Before visit" />
                  <Photo label="After visit" />
                  <button>{tr("Complete visit", "నివేదిక పంపండి")}</button>
                </form>
              )}
              {["Working", "Accepted"].includes(status) && (
                <form
                  onSubmit={(ev) => {
                    ev.preventDefault();
                    change(
                      "Paused",
                      "Stopped · " + data(ev.currentTarget).reason,
                      data(ev.currentTarget).reason === "Unsafe access"
                        ? { hold: "Unsafe access" }
                        : {},
                      { team: [] },
                    );
                  }}
                >
                  <label>
                    Stop or postpone
                    <select name="reason">
                      {[
                        "Unsafe access",
                        "Customer absent",
                        "Weather",
                        "Pest outbreak",
                        "Missing stock",
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <button className="back">Stop and record exception</button>
                </form>
              )}
            </>
          )}
          {status === "Approved" && last && (
            <>
              <p>{last.notes}</p>
              {owner && (
                <>
                  <button
                    onClick={() => {
                      const reports = modify(c.reports.length - 1, {
                        signed: true,
                      });
                      if (done + 1 >= c.visits) {
                        change("Completed", "Signed off", { reports });
                        reschedule(
                          [addDays(c.first, 30), addDays(date, 1), today()]
                            .sort()
                            .pop()!,
                        );
                        return;
                      }
                      const d = addDays(date, Math.floor(30 / c.visits)),
                        w = eligible(
                          s,
                          e.city,
                          d,
                          { ...c, declined: [] },
                          e.id,
                        )[0];
                      change(
                        w ? "Active" : "Paused",
                        "Signed off · next " + d,
                        { reports, declined: [] },
                        { date: d, team: w ? [w.name] : [] },
                      );
                      reschedule(d);
                    }}
                  >
                    Sign off visit
                  </button>
                  <button
                    className="back"
                    onClick={() =>
                      change("Working", "Correction requested: " + last.notes, {
                        reports: c.reports.slice(0, -1),
                      })
                    }
                  >
                    Request correction
                  </button>
                </>
              )}
            </>
          )}
          {c.reports.length > 0 && (
            <details>
              <summary>Maintenance history · {signed} signed</summary>
              {c.reports.map((r, i) => (
                <div key={i}>
                  <p>
                    {r.date} · {r.worker} · {r.notes}
                  </p>
                  <p>
                    {r.audit || "Audit pending"} ·{" "}
                    {r.paid
                      ? "Paid"
                      : r.signed
                        ? "Payout pending"
                        : "Awaiting sign-off"}
                  </p>
                  {admin && r.signed && !r.paid && (
                    <>
                      {!r.audit ? (
                        <button
                          onClick={() =>
                            change(status, "Audit passed", {
                              reports: modify(i, { audit: "Quality checked" }),
                            })
                          }
                        >
                          Pass quality audit
                        </button>
                      ) : (
                        <button
                          onClick={() =>
                            change(status, "Payout released", {
                              reports: modify(i, { paid: true }),
                            })
                          }
                        >
                          Pay {r.worker} {rs(r.pay + r.travel)}
                        </button>
                      )}
                    </>
                  )}
                </div>
              ))}
            </details>
          )}
          {!worker && (
            <details>
              <summary>Plant list & care calendar</summary>
              <p>{c.plants}</p>
              <p>
                Daily · Check moisture and leaks. Weekly · Inspect weeds and
                plant stress. Fortnightly · Review sowing and irrigation.
                Monthly · Review nutrients and media. Seasonally · Adjust
                rotation and drainage.
              </p>
              <Link to="/shop?garden=1">Replenish supplies</Link>
            </details>
          )}
        </>
      )}
      {(owner || admin) &&
        open &&
        !["Working", "Approved"].includes(status) && (
          <button
            className="back"
            onClick={() =>
              change(
                "Cancelled",
                "Cancelled",
                {
                  refund: c.paid
                    ? Math.round((e.total * (c.visits - done)) / c.visits)
                    : 0,
                },
                { team: [] },
              )
            }
          >
            Cancel service
          </button>
        )}
      <details>
        <summary>Report a garden issue</summary>
        <form
          onSubmit={(ev) => {
            ev.preventDefault();
            issue(data(ev.currentTarget).problem);
          }}
        >
          <label>
            Complaint or safety concern
            <input required name="problem" />
          </label>
          <button>Open ticket</button>
        </form>
      </details>
      {message && <p role="alert">{message}</p>}
    </div>
  );
}
function Projection() {
  const [v, set] = useState([100, 10, 50, 100000, 250, 60]),
    m = economics(v);
  return (
    <details>
      <summary>Urban service economics</summary>
      <div className="grid">
        {[
          "Subscriptions",
          "Installations",
          "Input orders",
          "Fixed costs ₹",
          "Pay per visit ₹",
          "Travel per visit ₹",
        ].map((x, i) => (
          <label key={x}>
            {x}
            <input
              type="number"
              value={v[i]}
              min={0}
              onChange={(e) =>
                set(
                  v.map((a, j) =>
                    j === i ? Math.max(0, Math.round(+e.target.value)) : a,
                  ),
                )
              }
            />
          </label>
        ))}
      </div>
      <p>
        Standard plan · ₹1,999 less four visits and ₹370 in materials, support
        and acquisition. Contribution {rs(m.unit)} per subscription.
      </p>
      <p>
        Monthly billing {rs(m.billing)} · Contribution {rs(m.contribution)} ·
        Operating result {rs(m.profit)} · Break-even {m.needed ?? "unreachable"}{" "}
        subscriptions with this sales mix.
      </p>
      <p>
        Separate planning scenario. Installation contribution ₹4,000 and supply
        order contribution ₹130. Excludes taxes and financing.
      </p>
    </details>
  );
}
export function Operations({ s, save }: Props) {
  const admin = s.role === "Admin",
    active = s.gardeners.find((x) => x.name === s.activeGardener)!,
    jobs = s.entries.filter((x) => x.care),
    reports = jobs
      .flatMap((x) => x.care!.reports)
      .filter((r) => admin || r.worker === active.name),
    paid = reports.filter((r) => r.paid),
    [msg, notify] = useState("");
  const replace = (g: Gardener) =>
    save({ gardeners: s.gardeners.map((w) => (w.name === g.name ? g : w)) });
  return (
    <div className="operations">
      {(admin || s.role === "Urban gardener") && (
        <>
          <h3>{admin ? "Garden operations" : "My garden route"}</h3>
          {!admin && (
            <Pick
              label="Gardener profile"
              value={active.name}
              set={(x) => save({ activeGardener: x })}
              list={s.gardeners.map((x) => x.name)}
            />
          )}
          <p>
            {reports.length} visit reports ·{" "}
            {reports.filter((x) => x.onTime).length} on time ·{" "}
            {reports.reduce((a, x) => a + x.minutes, 0)} travel minutes · Pay
            received {rs(paid.reduce((a, x) => a + x.pay, 0))} +{" "}
            {rs(paid.reduce((a, x) => a + x.travel, 0))} travel
          </p>
          <details>
            <summary>Route & capacity</summary>
            {[...jobs]
              .filter(
                (e) =>
                  !["Cancelled", "Completed"].includes(e.status) &&
                  (admin || e.team.includes(active.name)),
              )
              .sort((a, b) =>
                (a.date + a.care!.zone).localeCompare(b.date + b.care!.zone),
              )
              .map((e) => (
                <p key={e.id}>
                  {e.date} · {e.care!.zone} · {e.care!.slot} ·{" "}
                  {e.team[0] || "Backup needed"} · {e.id}
                </p>
              ))}
            <p>
              One job per gardener per window. Local zones are 3 and 5 km from
              the service centre.
            </p>
          </details>
          <details>
            <summary>
              {admin ? "Worker verification" : "Skills, radius & availability"}
            </summary>
            {s.gardeners
              .filter((w) => admin || w.name === active.name)
              .map((w) => (
                <div key={w.name}>
                  <h3>
                    {w.name} · {w.city}
                  </h3>
                  <p>
                    {w.skills.join(", ")} · {w.radius} km ·{" "}
                    {w.verified ? "Verified" : "Pending verification"}
                  </p>
                  {admin ? (
                    <button
                      disabled={
                        jobs.some(
                          (x) =>
                            x.team.includes(w.name) &&
                            !["Cancelled", "Completed"].includes(x.status),
                        ) || !w.consent
                      }
                      onClick={() => replace({ ...w, verified: !w.verified })}
                    >
                      {w.verified
                        ? "Suspend assignments"
                        : "Verify identity, references & practical skills"}
                    </button>
                  ) : (
                    <form
                      onSubmit={(ev) => {
                        ev.preventDefault();
                        const f = new FormData(ev.currentTarget),
                          radius = Number(f.get("radius")),
                          slots = f.getAll("slot").map(String),
                          away = String(f.get("away")),
                          skills = f.getAll("skill").map(String);
                        if (
                          !skills.length ||
                          !slots.length ||
                          jobs.some(
                            (x) =>
                              x.team.includes(w.name) &&
                              !["Completed", "Cancelled"].includes(x.status),
                          )
                        )
                          return notify(
                            "Select a skill and window. Finish or release active work before changing availability.",
                          );
                        replace({
                          ...w,
                          slots,
                          radius,
                          away,
                          skills,
                          verified:
                            w.verified && skills.join() === w.skills.join(),
                        });
                        notify("Profile saved. New skills need verification.");
                      }}
                    >
                      <label>
                        Service radius in km
                        <input
                          type="number"
                          name="radius"
                          min={1}
                          max={20}
                          required
                          defaultValue={w.radius}
                        />
                      </label>
                      <label>
                        Unavailable date
                        <input name="away" type="date" defaultValue={w.away} />
                      </label>
                      {windows.map((x) => (
                        <label key={x}>
                          <input
                            type="checkbox"
                            name="slot"
                            value={x}
                            defaultChecked={w.slots.includes(x)}
                          />{" "}
                          {x}
                        </label>
                      ))}
                      {[
                        "Edible",
                        "Ornamental",
                        "Irrigation",
                        "Assessment",
                        "Installation",
                      ].map((x) => (
                        <label key={x}>
                          <input
                            type="checkbox"
                            name="skill"
                            value={x}
                            defaultChecked={w.skills.includes(x)}
                          />{" "}
                          {x}
                        </label>
                      ))}
                      <Check>I consent to skill and availability checks.</Check>
                      <button>Save profile</button>
                    </form>
                  )}
                </div>
              ))}
            <p role="status">{msg}</p>
          </details>
          {admin && (
            <>
              <details>
                <summary>Available garden services</summary>
                {offers.map((o) => (
                  <label key={o.name}>
                    <input
                      type="checkbox"
                      checked={!s.hiddenOffers.includes(o.name)}
                      onChange={(e) =>
                        save({
                          hiddenOffers: e.target.checked
                            ? s.hiddenOffers.filter((n) => n !== o.name)
                            : [...s.hiddenOffers, o.name],
                        })
                      }
                    />{" "}
                    {o.name}
                  </label>
                ))}
              </details>
              <Projection />
            </>
          )}
        </>
      )}
      {(admin || s.role === "Supplier") && (
        <details>
          <summary>Garden purchase orders</summary>
          {admin && (
            <form
              onSubmit={(ev) => {
                ev.preventDefault();
                const f = data(ev.currentTarget);
                save({
                  purchases: [
                    ...s.purchases,
                    {
                      item: f.item,
                      batch: f.batch,
                      quantity: +f.quantity,
                      expiry: f.expiry,
                      received: false,
                    },
                  ],
                });
                ev.currentTarget.reset();
              }}
            >
              <label>
                Item
                <select name="item">
                  {goods
                    .filter((x) => !x.restricted)
                    .map((x) => (
                      <option key={x.name}>{x.name}</option>
                    ))}
                </select>
              </label>
              <label>
                Quantity
                <input
                  name="quantity"
                  required
                  min="1"
                  max="1000"
                  type="number"
                />
              </label>
              <label>
                Batch
                <input name="batch" required />
              </label>
              <label>
                Use by
                <input name="expiry" type="date" min={today()} required />
              </label>
              <button>Create purchase order</button>
            </form>
          )}
          {s.purchases.map((x, i) => (
            <p key={i}>
              PO-{i + 1} · {x.item} × {x.quantity} · Batch {x.batch} ·{" "}
              {x.expiry}{" "}
              {x.expiry < today() ? (
                "Expired"
              ) : x.received ? (
                "Received"
              ) : (
                <button
                  onClick={() =>
                    save({
                      purchases: s.purchases.map((a, j) =>
                        i === j ? { ...a, received: true } : a,
                      ),
                    })
                  }
                >
                  Receive stock
                </button>
              )}
            </p>
          ))}
        </details>
      )}
    </div>
  );
}
