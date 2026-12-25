# Agri Workforce Ecosystem

Agri Workforce Ecosystem brings together farm workforce coordination, farm experiences, urban gardening, and learning resources for Telangana and Andhra Pradesh. The shop lists farm equipment and agricultural inputs. Agri Logistics is planned as a B2B service.

[Visit the live website](https://agriworkforceecosystem.vercel.app/)

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

For browser tests, serve the build with `npm exec vite preview -- --base=/agri-ecosystem/` and run `npm run smoke` in a second terminal. Set `CHROMIUM_PATH` if Chromium is installed outside `/usr/bin/chromium`.

## Deployment

The production site uses Vercel. Build from the repository root with the Vite preset, `npm run build`, and `dist` as the output directory. The app uses hash routes and stores prototype records in the visitor’s browser. Bookings, orders, and payments are simulated.

The assistant supports typed questions and microphone input. English dictation downloads a speech model on first use. Use HTTPS or localhost for microphone access.

See [media and speech credits](docs/credits.md) and the [product specification](docs/PRODUCT.md).
