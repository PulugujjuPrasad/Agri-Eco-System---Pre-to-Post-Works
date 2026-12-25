import { startVoice, type Session } from "./voice";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  MessagesSquare,
  Mic,
  Send,
  Volume2,
  X,
  Truck,
  ArrowUpRight,
} from "lucide-react";
import field from "./photos/field.webp";
import { goods } from "./model";

import crew from "./photos/crew.webp";
import gardening from "./photos/gardening.webp";
import education from "./photos/education.webp";
import irrigation from "./photos/irrigation.webp";
import compost from "./photos/compost.webp";
import soil from "./photos/soil.webp";
import welfare from "./photos/welfare.webp";
import microgreens from "./photos/microgreens.webp";
import equipment from "./photos/equipment.webp";
import nutrients from "./photos/nutrients.webp";
const pictures = [
  crew,
  gardening,
  education,
  irrigation,
  compost,
  soil,
  welfare,
  microgreens,
  equipment,
  nutrients,
];
const lessons = [
  [
    "Worker academy",
    "Prepare for a field shift",
    "Before leaving, confirm the location, start time, duties, daily wage and return transport with the coordinator. Ask who provides protective equipment.",
    "Walk the field with the lead worker. Identify drinking water, shade and the first-aid point. Record your hours and flag any pay discrepancy with your booking ID.",
    "Agriculture Skill Council of India",
    "https://asci-india.com/",
    "workforce",
    "Request a crew",
  ],
  [
    "Urban gardening",
    "Match plants to your balcony",
    "Note when each corner gets direct sun for a week. Fruiting crops like tomatoes generally need more light than leafy greens. Start with a few containers and check that water drains freely.",
    "Feel the top layer of growing medium before watering. If water collects in a tray, empty it. Arrange a professional load check before adding heavy beds to a roof.",
    "University of Minnesota container gardening",
    "https://extension.umn.edu/planting-and-growing-guides/growing-vegetables-containers",
    "urban",
    "Plan garden care",
  ],
  [
    "Farm education",
    "Follow a crop from seed to plate",
    "Choose a familiar food and ask the grower to show you its seed, plant and harvested form. Compare the time it takes to grow with the time it takes to prepare a meal.",
    "For a school visit, agree on a supervised route. Have students draw the stages of a crop and label where soil, sunlight and water play a part.",
    "FAO school food and nutrition",
    "https://www.fao.org/school-food/en/",
    "experiences",
    "Explore farm visits",
  ],
  [
    "Irrigation",
    "Check a drip line",
    "Run a short watering cycle and look for leaks at joints. Place identical cups under emitters near the start, middle and end of the line for the same length of time.",
    "Compare collected volumes. Low flow at one point suggests a blockage. If the whole line is slow, check the water supply and filter with the system switched off.",
    "FAO water resources",
    "https://www.fao.org/land-water/en/",
    "urban",
    "Arrange an irrigation check",
  ],
  [
    "Composting",
    "Build a balanced compost bin",
    "Start with dry leaves or shredded plain cardboard. Mix in vegetable scraps and cover with more dry material. Keep the mix as damp as a wrung-out sponge.",
    "If the bin smells sour, add dry leaves and turn the mix to improve airflow. Finished compost smells earthy and has a crumbly texture.",
    "EPA composting at home",
    "https://www.epa.gov/recycle/composting-home",
    "shop?product=Compost",
    "Find compost supplies",
  ],
  [
    "Soil & water",
    "Get a useful soil test",
    "Ask the testing lab for its sampling depth and container requirements. Keep areas with different crops, drainage or management histories separate.",
    "Label each sample with its collection date and location. Ask the lab to interpret pH and salinity for your planned crop before choosing amendments.",
    "India Soil Health Card portal",
    "https://soilhealth.dac.gov.in/",
    "shop?product=testing",
    "Explore testing",
  ],
  [
    "Welfare",
    "Protect your health and wages",
    "Carry drinking water and take regular shaded breaks. If someone becomes dizzy in the heat, stop work, move to a cool place and get help. Confusion or collapse requires emergency care.",
    "Keep your agreed wage, hours and payment record together. Raise a grievance with the shift reference. Eligible unorganised workers can review registration on e-Shram.",
    "Government of India e-Shram",
    "https://eshram.gov.in/",
    "help",
    "Get support",
  ],
  [
    "Microgreens",
    "Your first tray of microgreens",
    "Microgreens are young vegetables harvested above the growing medium. Try radish or mustard in a shallow, well-drained tray near a bright window. Choose untreated seeds intended for edible greens.",
    "Use clean trays, fresh growing medium and drinking-quality water. Follow the seed packet for spacing. Keep the surface moist and airy. When the first true leaves appear, cut above the soil with clean scissors. Discard mouldy trays.",
    "Penn State Extension · Growing microgreens",
    "https://extension.psu.edu/growing-microgreens",
    "urban",
    "Get help with a garden",
  ],
];
export function Picture({ index }: { index: number }) {
  return (
    <img className="academyPhoto" alt="" loading="lazy" src={pictures[index]} />
  );
}
export function Learn() {
  return (
    <div className="lessons">
      {lessons.map(
        ([title, heading, intro, practice, source, url, path, action], i) => (
          <article key={title}>
            <Picture index={i} />
            <div>
              <small>{title}</small>
              <h3>{heading}</h3>
              <p>{intro}</p>
              <details>
                <summary>Practical tips & resources</summary>
                <p>{practice}</p>
                <a href={url} target="_blank" rel="noreferrer">
                  {source} <ArrowUpRight size={16} />
                </a>
                <p>
                  <Link to={"/" + path}>{action} →</Link>
                </p>
              </details>
            </div>
          </article>
        ),
      )}
    </div>
  );
}
export function About() {
  return (
    <div className="guide">
      <img src={field} alt="A farmer overlooking a paddy field" />
      <div>
        <small>Our founder</small>
        <h2>Mr. Venkat Prasad</h2>
        <b>
          PGDM in Agricultural Extension Management
          <br />
          MBA in Supply Chain and Logistic Management
        </b>
        <p>
          Working closely with farmers, Venkat Prasad saw how a delay in finding
          skilled workers could disrupt an entire crop cycle. He also saw how
          difficult it could be for workers to find steady work nearby.
        </p>
        <p>
          Over the past couple of years, he has worked on practical ways to
          close that gap. He founded Agri Workforce Ecosystem to help farmers
          and workers agree on tasks, timing and pay, and to build a community
          where growers can share their knowledge with families, students and
          urban gardeners.
        </p>
        <Link to="/partner">Join the community →</Link>
      </div>
    </div>
  );
}
export function Logistics() {
  return (
    <article>
      <Truck size={36} />
      <h2>Agri Logistics</h2>
      <p>Coming soon</p>
      <p>
        We’re starting with business-to-business (B2B) logistics. Our first
        routes will connect farms, producer groups and buyers moving farm
        supplies and harvested produce across Telangana and Andhra Pradesh.
      </p>
      <Link to="/contact">Share your transport needs →</Link>
    </article>
  );
}

const topics = [
  [
    "workforce",
    "incentives referral insurance benefits leaders",
    "See workforce benefits for enrolment priority, referral bonuses, insurance eligibility and how members elect their leaders.",
    "Workforce benefits",
  ],
  [
    "workforce",
    "worker crew labour hire harvest wages farmhands రైతు కూలీలు",
    "Choose the crop, village, shift and crew size. The quote shows wages and a ₹75 coordination fee per worker per day.",
    "Find farm workers",
  ],
  [
    "experiences",
    "visit tribal hill student festivals sankranti ugadi club tourism trip school tour experience outing పర్యటన",
    "Explore farm visits by crop, price and duration. Select a date and group size to see capacity and the family price.",
    "Explore visits",
  ],
  [
    "urban",
    "gardener garden gardening balcony plants terrace maintenance subscriptions తోట",
    "Choose your garden type and neighbourhood. Basic covers two visits at ₹999 a month. Standard covers four at ₹1,999.",
    "Plan garden care",
  ],
  [
    "bookings",
    "bookings cancel refund status invoice reschedule pause renew బుకింగ్",
    "Open the booking to check its status and available actions. Garden subscriptions can be paused between visits.",
    "My bookings",
  ],
  [
    "shop",
    "shop supplies products tools equipment buy calcium zinc cow dung nutrients jeevamrutham prices shopping cart biofertilizer biofertiliser దుకాణం",
    "Search for a product, then add it to your cart. The cart shows the total and lets you adjust quantities.",
    "Visit shop",
  ],
  [
    "logistics",
    "logistics transport freight delivery pickup",
    "Agri Logistics is coming soon, starting with B2B transport for farms and buyers. You can share your transport needs through Contact.",
    "Agri Logistics",
  ],
  [
    "learn",
    "learn courses academy training learning education",
    "Choose a lesson and open Practical tips & resources for a short exercise and further reading.",
    "Learn",
  ],
  [
    "about",
    "founder prasad about company",
    "Mr. Venkat Prasad founded Agri Workforce Ecosystem after working closely with farmers.",
    "About the founder",
  ],
  [
    "help",
    "support help complaint issue grievance problem",
    "Choose a topic and severity in Help. Include the booking reference so the team can trace the issue.",
    "Help",
  ],
  ...lessons
    .slice(3)
    .map(([title, , intro]) => [
      "learn",
      title.toLowerCase(),
      intro,
      "Read the guide",
    ]),
];
function answer(question: string) {
  const q = question.toLowerCase();
  const item =
    goods.find((x) => q.includes(x.name.toLowerCase().split(" · ")[0])) ??
    goods.find((x) =>
      ["calcium", "zinc", "jeevamrutham", "cow dung"].some(
        (term) => q.includes(term) && x.name.toLowerCase().includes(term),
      ),
    );
  if (q.includes("club"))
    return [
      "experiences",
      "Join the free visitor club for 90 days to save 10% on admission. On Farm experiences, open the subscription club and choose your interest.",
      "Visitor club",
    ];
  if (item)
    return [
      "shop?product=" + encodeURIComponent(item.name),
      item.name +
        " costs ₹" +
        item.price +
        ". " +
        (item.restricted
          ? "Send an enquiry for availability."
          : "Select Add to cart to order."),
      "See product",
    ];
  if (
    /microgreens|compost|irrigation|welfare|soil|water/.test(q) &&
    !q.includes("buy")
  ) {
    const lesson = lessons.slice(3).find(([title]) =>
      title
        .toLowerCase()
        .split(" ")
        .some((word) => word.length > 2 && q.includes(word)),
    );
    if (lesson) return ["learn", lesson[2], "Read the guide"];
  }
  const match = topics.find(([, words]) =>
    words.split(" ").some((word) => word.length > 2 && q.includes(word)),
  );
  return match
    ? [match[0], match[2], match[3]]
    : [
        "help",
        "I can help with farm crews, visits, garden care, product prices and bookings. Which one interests you?",
        "Help",
      ];
}
type BrowserAI = {
  availability: () => Promise<string>;
  create: () => Promise<{
    prompt: (q: string) => Promise<string>;
    destroy: () => void;
  }>;
};
const browser = window as Window & {
  LanguageModel?: BrowserAI;
};
export function Assistant({ te }: { te: boolean }) {
  const [open, toggle] = useState(false),
    [draft, write] = useState(""),
    [history, log] = useState<string[][]>([]),
    [status, report] = useState(""),
    [busy, wait] = useState(false);
  const [active, setActive] = useState(false),
    [dictated, setDictated] = useState(false);
  const mic = useRef<Session | null>(null),
    end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [history, open]);
  function speak(text: string) {
    if (!window.speechSynthesis)
      return report("Read aloud is unavailable in this browser.");
    speechSynthesis.cancel();
    const line = new SpeechSynthesisUtterance(text);
    line.lang = "en-IN";
    speechSynthesis.speak(line);
  }
  async function ask(input: string, voice = false) {
    const q = input.trim();
    if (!q || busy || active) return;
    setDictated(false);
    write("");
    wait(true);
    report("");
    const [path, reference, label] = answer(q);
    let reply = reference;
    try {
      const ai = browser.LanguageModel;
      if (ai && (await ai.availability()) === "available") {
        const session = await ai.create();
        try {
          reply = await session.prompt(
            "Answer the visitor in two sentences using only this service information. Keep prices exact. " +
              reference +
              " Visitor question: " +
              q,
          );
        } finally {
          session.destroy();
        }
      }
    } catch {
      reply = reference;
    }
    log((h) => [...h, [q, reply, path, label]]);
    wait(false);
    if (voice && end.current) speak(reply);
  }
  function listen() {
    if (mic.current) {
      mic.current.stop();
      return;
    }
    window.speechSynthesis?.cancel();
    setActive(true);
    mic.current = startVoice(te, report, (text, message) => {
      mic.current = null;
      setActive(false);
      if (text) {
        write(text);
        setDictated(true);
        report("Check your question, then tap Send.");
      } else report(message);
    });
  }
  function close() {
    mic.current?.abort();
    mic.current = null;
    setActive(false);
    report("");
    window.speechSynthesis?.cancel();
    toggle(false);
  }
  return open ? (
    <div
      className="assistant"
      role="dialog"
      aria-label="Agri assistant"
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <div className="pair">
        <b>Agri assistant</b>
        <button aria-label="Close chat" onClick={close}>
          <X />
        </button>
      </div>
      <div className="messages" aria-live="polite">
        <p>How can I help?</p>
        {!history.length &&
          ["Hire a crew", "Farm visits", "Garden plans", "Sickle price"].map(
            (x) => (
              <button key={x} disabled={active || busy} onClick={() => ask(x)}>
                {x}
              </button>
            ),
          )}
        {history.map(([q, a, path, label], i) => (
          <div key={i}>
            <b>{q}</b>
            <p>{a}</p>
            <Link to={"/" + path} onClick={close}>
              {label} →
            </Link>{" "}
            <button aria-label="Read aloud" onClick={() => speak(a)}>
              <Volume2 size={18} />
            </button>
          </div>
        ))}
        <div ref={end} />
      </div>
      <div role="status">{busy ? "Thinking…" : status}</div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void ask(draft, dictated);
        }}
      >
        <input
          autoFocus
          value={draft}
          onChange={(e) => write(e.target.value)}
          aria-label="Your question"
          placeholder="Ask a question"
          maxLength={300}
        />
        <button
          type="button"
          aria-label={active ? "Finish voice input" : "Voice input"}
          aria-pressed={active}
          disabled={busy}
          onClick={listen}
        >
          <Mic size={18} />
        </button>
        <button disabled={active || busy || !draft.trim()} aria-label="Send">
          <Send size={18} />
        </button>
      </form>
    </div>
  ) : (
    <button
      className="bubble"
      aria-label="Open Agri assistant"
      onClick={() => toggle(true)}
    >
      <MessagesSquare />
    </button>
  );
}
