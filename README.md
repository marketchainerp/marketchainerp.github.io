# MarketChain ERP — Landing Page

Production-quality landing page for MarketChain ERP, built with Next.js, React,
TypeScript, Tailwind CSS, and lucide-react icons.

## Getting started

```bash
npm install
npm run dev       # local dev server at http://localhost:9090
npm run build      # production build
npm run start      # serve the production build
```

## Structure

```
src/
  app/
    layout.tsx               root HTML shell + metadata
    page.tsx                 assembles all landing sections
    signup/page.tsx           account registration entry
    onboarding/*/page.tsx     business profile, type, experience, demo preview
  components/
    Navbar.tsx              sticky nav, mobile menu
    Hero.tsx                headline + CTA + dashboard preview
    DashboardPreview.tsx     KPI cards, revenue chart, insights, inventory
    CountUp.tsx              animated KPI numbers
    Problem.tsx              "data vs. understanding" section
    Features.tsx             six core product areas
    Differentiator.tsx       traditional ERP vs. MarketChain
    Intelligence.tsx         six business-intelligence signal cards
    Reports.tsx              reports framed as owner questions
    FinancialIntelligence.tsx financial health dashboard
    Workflow.tsx             transaction → decision flow
    SMESection.tsx           plain-language vs. technical metric framing
    Benefits.tsx             Clarity / Intelligence / Control principles
    CTA.tsx                  closing call to action
    Footer.tsx
  components/onboarding/     focused onboarding UI and navigation
  config/                    business type and demo preview metadata
  services/                  isolated onboarding API adapter
  types/                     onboarding state and API types
  hooks/
    useInView.ts             single scroll-triggered reveal, used sparingly
  index.css                  Tailwind layers + custom keyframes
tailwind.config.js           design tokens (navy / teal / signal colors)
```

## Onboarding routes

- `/signup`
- `/onboarding/business`
- `/onboarding/business-type`
- `/onboarding/experience`
- `/onboarding/demo-preview`
- `/request-demo` (guided demo request)

The onboarding UI stores only non-sensitive setup choices in session storage.
Email and password stay in memory across the onboarding pages; a refresh requires
re-entering them. Passwords and tokens are never persisted in onboarding state.

## Backend integration

Set these when the backend contracts are available:

```bash
NEXT_PUBLIC_MARKETCHAIN_API_URL=http://127.0.0.1:8080/g8w4y-32as9v
NEXT_PUBLIC_MARKETCHAIN_APP_URL=
MARKETCHAIN_DEMO_REQUEST_URL=
MARKETCHAIN_MESSENGER_URL=
MARKETCHAIN_TELEGRAM_URL=
MARKETCHAIN_WHATSAPP_URL=
MARKETCHAIN_CONTACT_EMAIL=
```

Current adapter calls:

- `GET /onboarding/business-types` (loaded on the server for the business type selector)
- `POST /onboarding/register` (only after the user confirms Demo, Fresh, or Import)
- `GET /auth/google/start?provider=google&callbackPath=/onboarding/business`
- `GET /auth/facebook/start?provider=facebook&callbackPath=/onboarding/business`
- `GET /auth/telegram/start?provider=telegram&callbackPath=/onboarding/business`

Registration creates the Client and owner User together. The landing page uses
USD and English as initial technical defaults and derives a unique store name
from the business name. The backend currently returns auth tokens in JSON;
cross-app session handoff still needs a backend/App contract. After registration,
the landing page links to the App for sign-in.

The guided demo form sends `POST /api/demo-request` to this Next.js app. That
route forwards `{ name, email, businessName, message }` as JSON to the
server-only `MARKETCHAIN_DEMO_REQUEST_URL`. Configure it with the real request
receiver before accepting guided-demo requests. If it is unset, the form shows
an unavailable message and never claims that a request was sent.

Messenger, Telegram, and WhatsApp display as non-clickable "Coming soon" cards
until their real business links are configured. Use the business's full
`https://m.me/...`, `https://t.me/...`, and `https://wa.me/...` links. The email
option appears only when an address is configured. Contact links open the
external channel; they do not submit the form or show a sent confirmation.

## Analytics

Google Analytics 4 is built in and stays off until
`NEXT_PUBLIC_GA_MEASUREMENT_ID` is set in `.env`. See
[docs/google-analytics.md](docs/google-analytics.md) for the GA4 console setup
checklist, the tracked events, and how to add new ones.

## Design notes

- **Palette:** deep navy (`navy-950` `#080E1A`) for the hero, differentiator,
  financial-intelligence and CTA sections; white/soft-gray for the rest, with
  a single teal accent (`teal-500` `#0EA5A0`) reserved for primary actions
  and the "MarketChain" side of every comparison. Status color (green /
  amber / red) is used only for genuine business signals (healthy stock,
  slow-moving, at risk), never as decoration.
- **Type:** Manrope for display/headlines, Inter for body and UI text.
- **Motion:** kept deliberately restrained — a single reveal on the hero
  dashboard (KPI count-up + chart draw-in) rather than fade-in-on-scroll
  applied to every section. Hover states on cards/links respond to the
  user's own action.
- **No invented metrics:** all numbers in the dashboard, chart, and KPI
  cards are sample/demo data for illustration, and the copy avoids
  unverifiable claims (customer counts, uptime, etc.) per the brief.

## Content notes

All copy in the sections that reference specific figures (dashboard KPIs,
insight cards, inventory table, financial-intelligence panel) is sample
data meant to demonstrate the product — replace with live data or wire the
components to your API/backend.
