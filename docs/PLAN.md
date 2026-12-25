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
