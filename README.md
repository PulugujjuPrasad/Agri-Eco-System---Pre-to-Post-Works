# Agri Workforce Ecosystem
Use Node 24 LTS. Run npm ci, then npm run dev. Run npm run lint, npm run typecheck, npm test and npm run build. For browser tests run npm exec vite preview -- --base=/agri-ecosystem/ on port 4173 and npm run smoke in another terminal. Set CHROMIUM_PATH if Chromium is outside /usr/bin/chromium.

React and HashRouter render the screens in main.tsx. model.ts holds the fictional catalogues, integer INR calculations and versioned localStorage repository. Vite bundles the original farm.svg and style.css. Use one tab and fictional inputs. Reset demo clears local records. A role switch simulates a shared operations team and offers no security.

Try Farmer → Workforce → My Bookings → Coordinator to assign → Rural worker to accept, check in and complete. As Customer book a visit, switch to Farm host to complete it, or book garden care and switch to Urban gardener. Supplier fulfils shop orders. Admin handles tickets, verification, quotes and the financial simulator under Demo Dashboard.

Routes after #/ are home, workforce, experiences, urban, shop, learn, bookings, partner, help, dashboard, about, contact, policies and logistics.

## Pages
With authorization, put the project contents at the repository root. Select Settings > Pages > Source > GitHub Actions. Push main or run Pages manually. Check the deployment job and refresh https://USERNAME.github.io/agri-ecosystem/#/bookings after deployment. Static hosting only. See docs/STATUS.md for gaps and docs/PRODUCTION.md for future requirements.

## Presentation edition
Open the homepage and select Find farm workers. Complete Work & location, Pay & facilities and Review request. Use the top-right menu to switch roles and open Dashboard. The location selector switches pilot markets. The story arrows, thumbnails and mobile swipes change the featured service. Reset workspace is in the account menu.

After npm run build, run node standalone.mjs for a portable dist/Agri-Ecosystem.html. Learn uses photographs. Credits are in docs/credits.md. Some other illustrations, including the homepage scenes, are generated. Font files are provided by Fontsource under the included licenses. The build inlines these assets so it works without a remote asset host.

For the tourism walkthrough, open #/experiences, select Paddy Farm, enter two adults and one child, and confirm supervision. Review, copy the enquiry or confirm the visit. Open the account menu to switch to Farm host, then use Dashboard to accept and finish the visit. Admin can settle a completed visit and approve listing changes. Visitor ratings and certificates appear after completion. Select Shop farm produce to use the shared cart.

## Urban gardening walkthrough
Open #/urban. Choose a market in the header, then a garden type, neighbourhood and service. Try Balcony and Standard in Madhapur. Fill out the site assessment and review the scope. Confirming opens My Bookings as Customer. The gardener's name appears there.

Switch to Urban gardener in the account menu. In Dashboard pick the assigned gardener (Sita for the first default booking). Accept and check in, fill out all visit checks and exceptions, and complete the visit. In Customer view sign off or ask for correction. Admin can pass the quality audit and pay the worker from Maintenance history. The next visit is scheduled on sign-off if capacity allows. Renew after the last visit.

For custom estimates, try Terrace and Installation. Admin records site findings, verifies clearance and approves the price. Customer accepts before scheduling. Use the admin dashboard for garden service visibility, staff verification, route summaries and purchase orders. Switch to Supplier to receive a batch into the shop.


## Voice and membership
Use HTTPS or localhost for microphone testing. The hosted site downloads a 36 MB Vosk model on first use of English voice input, then recognises speech in the browser. Review the text before sending. Telugu, standalone files and fallback recognition use the browser speech service, which may transmit audio to its provider and may need a network connection. Text input remains available.

The visitor club uses illustrative 90-day terms and a 10% admission discount. Worker ballots and memberships persist in local storage only. No actual elections, insurance enrolment or external payments occur.
