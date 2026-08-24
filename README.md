# ShopVoice

A mobile-first voice shopping assistant built with React, TypeScript, Zustand, and the browser Web Speech API.

**Live application:** [https://voice-commanding-shubham1402.vercel.app/](https://voice-commanding-shubham1402.vercel.app/)

**Source:** [github.com/shubhamjain1402/Voice_Commanding](https://github.com/shubhamjain1402/Voice_Commanding)

## Deliverables

1. [Public Vercel application](https://voice-commanding-shubham1402.vercel.app/)
2. [GitHub source repository](https://github.com/shubhamjain1402/Voice_Commanding)
3. [Implementation approach](APPROACH.md) (under 200 words)

## What it demonstrates

- Natural voice or typed commands for adding, removing, updating, completing, and reading list items
- English, Hindi (Roman script), and Spanish command recognition with common product translation
- Quantity and unit parsing, including commands such as “Add 2 bottles of water”
- Automatic categorization across groceries, fashion, electronics, home, health, and other categories
- Catalog search by product, brand, price, color, size, attributes, and specifications
- History, reorder, seasonal, preference, and substitute recommendations
- Product details and comparison for up to three catalog items
- Local persistence, undo, explicit loading/error states, and spoken confirmations
- Responsive mobile UI with keyboard-accessible controls

The product catalog and currency conversion rates are deterministic demo data. They are intentionally isolated behind services so a production commerce API can replace them.

## Supported commands

| Action | Examples |
| --- | --- |
| Add | “Add milk”, “I need apples”, “Add 2 bottles of water” |
| Add several | “Add milk and bread” |
| Remove | “Remove milk from my list” |
| Update | “Make the milk quantity 3”, “Change shoe size to 9” |
| Complete | “Mark milk as purchased” |
| Search | “Find Samsung phone”, “Find toothpaste under $5” |
| Alternatives | “Suggest alternatives to Nike shoes” |
| Recommendations | “What else should I buy?” |
| List controls | “Show my list”, “Clear purchased”, “Undo” |
| Spanish | “Agregar dos manzanas”, “Buscar café orgánico” |
| Hindi | “Mujhe do seb jodo”, “Doodh hatado” |

## Run locally

Requirements: Node.js 20.19+ and npm.

```bash
git clone https://github.com/shubhamjain1402/Voice_Commanding.git
cd Voice_Commanding
npm ci
npm run dev
```

Open `http://localhost:5173`. Voice recognition needs a supported browser, microphone permission, a secure context when deployed, and may require network access depending on the browser.

## Quality checks

```bash
npm run lint
npm run test
npm run build
# or all three
npm run check
```

Tests cover parser regressions, multilingual commands, categorization, catalog filtering, recommendation logic, currency limits, and critical UI flows.

## Architecture

```text
src/
  components/   reusable UI, dialogs, cards, and error boundary
  data/         replaceable demo product and seasonal datasets
  lib/          deterministic NLP parsing and categorization
  pages/        list, search, suggestions, history, and settings
  services/     speech, search, recommendations, and persistence
  store/        Zustand application state and actions
  test/         unit and integration tests
```

Shopping data stays in browser localStorage. Raw audio is not stored by ShopVoice; recognition is delegated to the browser’s speech service, whose processing and retention behavior is governed by that browser/provider.

## Deployment

The production application is deployed publicly on Vercel. `vercel.json` defines the Vite build, output directory, caching, and security headers.

To publish a production deployment from the connected Vercel project:

```bash
npm run check
npx vercel --prod
```

Every push to `main` also runs lint, tests, and a production build before publishing the verified `dist` bundle to GitHub Pages through [the deployment workflow](.github/workflows/deploy.yml).

## Limitations and next production steps

- Web Speech API support varies by browser; typed commands remain available as fallback.
- Catalog, availability, prices, promotions, and exchange rates are demo data—not live commerce data.
- Multi-device sync and authentication are intentionally outside this client-only demonstration.
- A real deployment should add observability, privacy/legal review, live catalog APIs, and end-to-end tests on physical mobile devices.

See [APPROACH.md](APPROACH.md) for the short implementation write-up. Licensed under the [MIT License](LICENSE).
