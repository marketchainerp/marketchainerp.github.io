# MarketChain ERP — Landing Page

Production-quality landing page for MarketChain ERP, built with Next.js, React,
TypeScript, Tailwind CSS, and lucide-react icons.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build
npm run start      # serve the production build
```

## Structure

```
src/
  app/
    layout.tsx               root HTML shell + metadata
    page.tsx                 assembles all landing sections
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
  hooks/
    useInView.ts             single scroll-triggered reveal, used sparingly
  index.css                  Tailwind layers + custom keyframes
tailwind.config.js           design tokens (navy / teal / signal colors)
```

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
