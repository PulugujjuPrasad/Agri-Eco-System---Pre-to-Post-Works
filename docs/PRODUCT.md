Execution instructions for Codex
Act as a senior product engineer and UX designer with repository access. Inspect existing files and git status
first; preserve user changes. If empty, scaffold in the current repo. Create concise AGENTS.md with
conventions and safe test commands; docs/PRODUCT.md with this specification, docs/PLAN.md with phased
acceptance criteria, docs/STATUS.md with completed work, decisions, failing tests and next task. Use the repo
as durable memory, not repeated chat history. Implement the phases in order in this session as far as tools and
context allow. Run relevant tests after each phase, repair failures, then continue. Read only relevant files; avoid
dumping large logs, dependencies or generated assets. Before context compaction or stopping, update
STATUS.md. If a new session starts, read AGENTS.md, STATUS.md and relevant PLAN/PRODUCT sections,
inspect git diff and resume the first unfinished acceptance criterion. Local edits and disposable tests are
authorised; external writes and deployment require separate approval. Do not stop at a plan unless blocked by
permissions.

Product mandate
Build Agri Ecosystem, a responsive, working, clickable web MVP for Andhra Pradesh and Telangana, with
Hyderabad and Vijayawada as illustrative pilot markets. Three equal top-level verticals: Agri Workforce, Agri
Experiences, Agri Urban Workers. This is an operations-led managed services platform, not a brochure. Build
actual source files, not screenshots or a design-only answer. Use English initially; provide Telugu-ready
translation keys and implement essential Telugu labels if feasible. All prices, people, farms, ratings, availability
and financial figures are fictional demo data, clearly labelled. No invented real partnerships or live availability.

Architecture and deployment
Use React + TypeScript + Vite, React Router HashRouter, accessible CSS or Tailwind, reusable components,
and a lightweight chart library only if needed. Use npm with a lockfile, stable compatible dependencies and Node
LTS. GitHub Pages is the initial hosting target: configure Vite base './', hash routes, imported local assets, no
server-dependent routes, no secrets. Use typed repository/service interfaces with localStorage persistence,
versioned seed data, reset demo and error recovery. Demo role switching is NOT authentication; display a
persistent demo notice. No real personal data, payments, uploads to servers, SMS, location tracking or external
writes. Simulate checkout and payouts; never request card or bank credentials. Production upgrade path:
Supabase/Postgres or equivalent with real auth, row-level permissions, server-side validation, transactional
capacity, payment provider webhooks, audit and privacy controls. Document this separately; do not claim it
exists.

Design and navigation
Create a premium Indian agriculture visual identity: Agri Ecosystem wordmark, forest green, warm cream, earth
brown, restrained saffron accents, readable typography, accessible contrast. Use locally stored licensed images
or original SVG illustrations; no broken remote assets. Mobile-first 360px through desktop, keyboard navigation,
focus states, labels, loading/empty/error states, reduced motion. Header: Home, Agri Workforce, Agri
Experiences, Agri Urban Workers, Shop, Learn, My Bookings, Partner With Us, Help, Demo Dashboard. Footer:
About, contact demo form, policies, safety, cancellation and privacy. Home includes three vertical cards, location
selector, search, how it works, benefits for farmers/workers/customers, featured demo services and clear CTAs.
No fake testimonials or claims. Every visible action must navigate, mutate demo state, open meaningful details,
or explain an explicitly deferred capability. No dead buttons.

AGRI ECOSYSTEM / CODEX PROMPT

2

A. Agri Workforce
Support farmers, tenant farmers, FPOs, commercial farms, workers and village coordinators. Categories:
agriculture, horticulture, floriculture, sericulture, dairy, aquaculture, poultry, post-harvest, orchard maintenance.
Tasks: sowing, nursery, transplantation, weeding, irrigation, pruning, harvesting, grading, packing, livestock
care, pond support, skilled machinery operators (verified skill required). Farmer request form:
district/mandal/village, crop, task, dates, shift, worker count, skill, wage, transport, food/water, rest, PPE,
facilities, notes. Show quote separating wages, coordination fee, optional transport/meals and total; sample
wage Rs 600/day, fee Rs 75/day, not statutory or market claims. Validate dates/counts and availability. Worker
profile: skills, experience, preferred location, availability, training, earnings, consent and grievance. Coordinator
dashboard: village clusters, demand queue, match by skills/date/location, assign workers, accept/decline,
backup roster, attendance, task completion, no-show and replacement, dispute and cancellation. Farmer sees
request timeline, assignment count, status, payment and feedback. Worker sees assignments, accepts
voluntarily, check-in/out simulation, earnings and payout status. Do not deduct hidden fees from wages. Add
equipment rental enquiry and commercial farm contract enquiry. No children as workers. No unsafe chemical or
machinery assignment without verification.

B. Agri Experiences
Browse real-farm-style fictional listings by region, activity, crop, season, price, duration, accessibility, age
suitability, food and facilities. Categories: paddy/millet/vegetable farming, mango and fruit orchards, flowers,
dairy, sericulture, aquaculture, rural culture, pottery, traditional games, cooking and farm-to-plate. Packages:
Farm Explorer Rs 299-499, Half-Day Farmer Rs 599-899, Farmer for a Day Rs 999-1499, Village Farm Stay Rs
2499-4999, School Farm Discovery Rs 299-599, Corporate Rural Retreat Rs 1499-2999. Seed concrete demo
prices within ranges. Detail page includes itinerary, host, crop calendar, capacity, dates, inclusions/exclusions,
meals, toilets, drinking water, shade, parking, accessibility, safety, cancellation policy. Booking: adult/child
counts, guardian requirement, date, add-ons transport/learning kit, price breakdown, simulated payment,
booking ID and confirmation. Capacity decreases on booking and restores on eligible cancellation. Group
enquiry for schools, colleges, corporates and families; group size, preferred dates, dietary/accessibility needs.
Host dashboard: profile, seasonal activities, capacity, slots, approval, visitor list (fictional), settlement, feedback,
weather cancellation and rescheduling. Provide optional participation certificate preview/print, produce shopping
and seasonal events. Children only supervised educational participation, not labour; no hazardous machinery,
chemical exposure or unsafe water/animal contact. Overnight stays explicitly require compliance before live
launch.

AGRI ECOSYSTEM / CODEX PROMPT

3

C. Agri Urban Workers
Customer segments: apartments, villas, RWAs, schools, colleges, offices, hospitals, hotels, restaurants and
hobby growers. Service catalogue: terrace, balcony, backyard/kitchen gardens, community gardens, urban
orchards, floriculture, ornamental landscaping, vertical gardens, leafy greens/spinach, vegetables, herbs, fruits,
nurseries, microgreens, hydroponics, mushrooms, composting and specialist sericulture feasibility. Include site
assessment, design, installation, soil/media preparation, planting, watering, pruning, weeding, nutrition, pest
diagnosis, irrigation installation/repair, seasonal replanting, harvesting, cleanup, one-time visits, maintenance
subscriptions and institutional AMC. Specialist services require assessment, not instant booking. Assessment
form: area, sunlight, water, drainage, access, existing plants, desired crops, budget, photos simulated with local
preview only, roof/load and waterproofing questions. Flag structural concerns for professional assessment; no
structural safety guarantees. Pricing demo: assessment Rs 399, visit Rs 699, basic Rs 999/month, standard Rs
1999/month (4 visits), premium Rs 3499/month, installation quote Rs 5000+, community AMC quote. Show
scope, exclusions, visit count, consumables, customer watering responsibilities and replacement policy. Book a
visit, choose slot, request quote, subscribe, reschedule, pause/cancel, renewal preview. Garden dashboard:
plant inventory, care calendar, visit history, worker notes, before/after demo evidence, issue ticket, next visit and
harvest log. Gardener dashboard: assigned routes, skills, checklists, visit completion, materials used, earnings.
Admin route clustering by neighbourhood, capacity and travel cost; simple deterministic scheduling, no fake
GPS. No guaranteed yield or pesticide-free claim.

D. Shop and supplier ecosystem
Catalogue with search, filters, product details, quantity, cart, delivery estimate labelled demo, checkout and
order history. Categories: seeds, seedlings, fruit plants, grow bags, pots, cocopeat, compost, potting media,
vermicompost, biofertilisers (Azotobacter, Azospirillum, PSB, mycorrhiza), micronutrients, approved crop
nutrition, biological crop protection, tools, pruners, sprayers, drip irrigation, timers, shade nets, compost bins,
soil/water testing and equipment rental. Regulated pesticides/fertilisers: enquiry-only in demo, no application
doses or unrestricted checkout; verify licences and labels before live sale. Supplier dashboard: catalogue, stock,
batch/expiry where relevant, order fulfilment, invoices and settlement. Research leads only: Ugaoo, NurseryLive,
TrustBasket, IFFCO, Coromandel, IPL Biologicals, Multiplex, Jain Irrigation, Netafim, KisanKraft, local nurseries,
FPOs, SHGs, KVKs and agricultural universities. Do not use logos or imply affiliation. Include optional Soil &
Sprout farm-to-plate cross-sell as future integration, not a fourth main vertical.

E. Shared roles, operations and feedback
Demo roles: customer, farmer, rural worker, urban gardener, coordinator, farm host, supplier, admin;
role-specific dashboards and role switch with fictional personas. Partner onboarding forms, verification status,
skills/training, service zones, availability, consent, safety checklist. Learn hub: worker skill academy, urban
gardening, farm education, irrigation, composting, soil/water diagnostics, welfare and grievance. Support tickets
with severity, owner, status, resolution and reopening; ratings only after completed demo booking; feedback
from both customer and provider. Admin: queues for requests, quotes, bookings, assignments, attendance,
subscriptions, inventory, refunds, complaints, incidents, partner approval, training, settlements and audit
timeline. Status transitions explicit and validated; prevent double booking, negative inventory and duplicate
checkout. Provide cancellation/no-show/replacement/refund flows. Export filtered demo records as CSV;
printable invoice/receipt clearly marked demo. No real financial settlement.

AGRI ECOSYSTEM / CODEX PROMPT

4

F. Data and financial model
Define typed entities: User, Role, Address/Zone, Worker, Skill, Availability, Farm, Experience, Slot, Service,
Garden, Plan, Subscription, Request, Quote, Assignment, Attendance, Booking, Product, Supplier, Inventory,
Cart, Order, Payment, Payout, Ticket, Review, Incident, Training, AuditEvent. Use stable IDs, ISO timestamps,
INR integer paise or consistent integer rupees, explicit status enums, validation and derived totals. Seed at least
6 workers, 4 farms, 6 experience packages, 12 urban services, 15 products, 3 suppliers and sample records
across roles. Keep data deterministic and resettable. Dashboard shows separate vertical P&Ls, gross booking
value vs platform revenue, wages/partner payouts, direct cost, contribution, overhead and operating profit.
Editable simulator defaults: 300 urban subscriptions at Rs 1999, contribution Rs 390 each; 3000 rural
worker-days at Rs 75 fee, Rs 30 contribution each, wages Rs 600 excluded from platform revenue; 8 tourism
events of 25 visitors at Rs 799, contribution Rs 4975/event; overhead Rs 180000. Expected revenue Rs 984500,
contribution Rs 246800, profit Rs 66800; gross billings including wages Rs 2784500. Derive all values, no
hardcoded KPI totals. Show occupancy, renewal, on-time fulfilment, worker payment timeliness, complaint
closure, safety incidents, acquisition cost and route utilisation; distinguish seeded metrics from measured
metrics. Include feedback loop: discover, validate, execute, measure, feedback, improve. Add editable pilot
checklist and 30/60/90-day roadmap.

G. Implementation phases and acceptance
Phase 0: inspect repo, scaffold app, design system, navigation, typed storage, seed data and role switch. Phase
1: workforce end-to-end request -> quote -> assignment -> acceptance -> attendance -> completion ->
simulated settlement -> review. Phase 2: experiences browse -> filter -> detail -> booking -> capacity update ->
cancellation/refund -> host view. Phase 3: urban assessment -> quote/visit -> subscription -> gardener task ->
completion -> renewal/cancellation. Phase 4: shop/cart/order, partner onboarding, learning, support, admin and
financial dashboard. Phase 5: polish, responsive/accessibility, test, build, GitHub Pages workflow and README.
Every phase leaves a runnable site. Prioritise complete vertical slices over decorative features. If time/context
runs short, finish current slice and record remaining items; do not mark incomplete features done.
Acceptance tests: all navigation works; filters change results; invalid forms show errors; quote arithmetic correct;
role changes reveal appropriate demo dashboards; booking persists after refresh; capacity/stock cannot go
below zero; cancellation restores capacity once; cart totals and simulated checkout correct; subscription status
changes persist; feedback only after completion; reset restores seeds; no console errors in tested flows; mobile
no horizontal overflow; direct hash URL refresh works under repository subpath. Run npm install (or npm ci if
lockfile exists), npm run lint, npm run typecheck, npm test, npm run build. Add Vitest tests for calculations and
transitions and Playwright smoke tests for three primary flows if environment permits. Report actual command
results, not fabricated passes. Inspect rendered screens if browser tools available. Provide README with setup,
demo roles, architecture, limitations and deployment steps.

H. GitHub delivery
Create .github/workflows/deploy.yml using official GitHub Pages build/upload/deploy actions, least necessary
permissions, main branch trigger and manual dispatch; build dist and deploy artifact. Include .gitignore, lockfile,
README and no secrets. Explain GitHub Settings > Pages > Source: GitHub Actions; expected project URL
https://USERNAME.github.io/agri-ecosystem/ (placeholder). Do not push, publish, overwrite existing work or
configure remote credentials without explicit permission. GitHub Pages serves static assets only; production
multi-user data and payments need external backend. Final report: files changed, working routes, tests
observed, known limitations, next phase, deployment instructions. Do not claim deployment unless actually
verified.

AGRI ECOSYSTEM / CODEX PROMPT

5

