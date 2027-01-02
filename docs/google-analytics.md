# Google Analytics 4 (GA4)

The landing site sends page views and custom events to GA4. It is **off until a measurement ID is set**: with no ID, no Google script loads and nothing is sent.

- Status: code is in place; the GA4 property is **not created yet** (see the checklist below).
- Code: `src/components/GoogleAnalytics.tsx`, `src/components/AnalyticsClickTracker.tsx`, `src/lib/analytics.ts`

---

## Setup checklist (GA4 console)

Do these once at [analytics.google.com](https://analytics.google.com). About 15 minutes.

### 1. Account and property

**Admin → Create → Account**, then create a **Property**:

- [ ] Property name: `MarketChain Landing`
- [ ] Time zone: **Cambodia (Phnom Penh)**
- [ ] Currency: **US Dollar**
- [ ] Business objectives: "Generate leads" and "Understand user behavior"

### 2. Web data stream

**Admin → Data streams → Add stream → Web**

- [ ] URL: `https://marketchainerp.github.io` (or the custom domain, if moved; it must match `NEXT_PUBLIC_SITE_URL`)
- [ ] Stream name: `Landing site`
- [ ] **Enhanced measurement: ON**. Click the gear and set:
  - ✅ Page views → **"Page changes based on browser history events"** (required: the site navigates without full page reloads)
  - ✅ Scrolls, Outbound clicks, File downloads
  - ⬜ **Form interactions: OFF** (the site sends its own `sign_up` / `generate_lead`, which are more accurate)
- [ ] Copy the **Measurement ID** (`G-XXXXXXXXXX`) into `.env`:

  ```env
  NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
  ```

  The ID is public, so committing it in `.env` is fine. Push to `main`, and the deploy workflow builds with it.

### 3. Recommended settings

| Where | Set to | Why |
|---|---|---|
| Admin → Data collection and modification → **Data retention** | **14 months** | The default (2 months) deletes detailed exploration data quickly |
| Data stream → Configure tag settings → **Define internal traffic** | Office / home IP addresses | Keeps the team's own clicks out of reports |
| Admin → **Data filters** → Internal traffic | **Active** (start in "Testing" if unsure) | Turns the rule above on |
| Configure tag settings → **List unwanted referrals** | The MarketChain App domain (`NEXT_PUBLIC_MARKETCHAIN_APP_URL`) | Visitors returning from the app are not counted as new referrals |
| Admin → Product links → **Search Console links** | The site's Search Console property | Shows which Google searches bring visitors |

### 4. Custom dimensions

**Admin → Custom definitions → Create custom dimension**. Set the scope to **Event** for every row, and type the parameter names exactly as shown.

Create these **before launch**: a dimension only collects data from the day it is created and is never back-filled.

| Dimension name | Event parameter |
|---|---|
| CTA location | `cta_location` |
| CTA target | `cta_target` |
| CTA name | `cta_name` |
| Onboarding step | `step` |
| Business type | `business_type` |
| Starting experience | `experience` |
| Error type | `error_type` |
| Download platform | `platform` |
| Notify topic | `topic` |

### 5. Key events (conversions)

**Admin → Events**: after each event has fired once, turn on **Mark as key event** for:

- [ ] `sign_up`
- [ ] `generate_lead`
- [ ] `app_download`
- [ ] `onboarding_complete`

If an event is not listed yet, use **Admin → Key events → New key event** and type its exact name.

### 6. Verify

1. Install the **Google Analytics Debugger** Chrome extension and switch it on.
2. Open the site (live, or `npm run dev` with the ID in `.env`) and click through: hero buttons, sign-up flow, a download, the demo request form.
3. Watch **Admin → DebugView**. Events appear within seconds.
4. Standard reports take **24–48 hours** to fill in.

### 7. Saved explorations (Explore)

- **Sign-up funnel** (Funnel exploration):
  1. `cta_click`
  2. `onboarding_step` where step = `account`
  3. `onboarding_step` where step = `business_type`
  4. `sign_up`
  5. `onboarding_complete`
- **Best CTAs** (Free form): rows = CTA location, CTA target; value = Event count; filter: event name = `cta_click`
- **Business type demand** (Free form): rows = Business type; filter: event name = `sign_up`
- **Downloads by platform** (Free form): rows = Download platform; filter: event name = `app_download`

### Later, not needed now

- **Google Tag Manager:** not needed. The site loads GA directly.
- **Cross-domain tracking:** needed only if the MarketChain App uses the **same** GA property. Then add the app domain under Configure tag settings → **Configure your domains**.
- **Google Ads:** when ads start, link Ads and import `sign_up` and `generate_lead` as conversions.

---

## Event reference

| Event | Fires when | Parameters |
|---|---|---|
| `page_view`, `scroll`, `click`, `file_download` | Automatic (Enhanced measurement) | GA defaults |
| `cta_click` | A tracked CTA link is clicked (hero, navbar, CTA section, pricing, POS packages) | `cta_location`, `cta_target` (e.g. `signup`, `signup_demo`, `request_demo`, `download`), `cta_name` (optional, e.g. `sign_in`, `start_free`) |
| `onboarding_step` | An onboarding step is completed | `step` (`account`, `business_name`, `business_type`, `experience`), `business_type`, `experience` |
| `sign_up` ⭐ | The backend confirms account and workspace creation (Fresh, Import or Demo) | `method` (`email`), `business_type`, `experience` |
| `onboarding_error` | Workspace or demo creation fails | `step` (`create_workspace`, `create_demo`), `error_type` (`duplicate_account`, `session`, `validation`, `server`, `network`, `not_configured`, `unknown`) |
| `onboarding_complete` ⭐ | The visitor clicks through to the MarketChain App | `experience` |
| `generate_lead` ⭐ | The guided demo request form is sent successfully | `form` (`guided_demo`) |
| `notify_signup` | A "notify me" form is saved | `topic` (`community_download`, `pro_license`) |
| `app_download` ⭐ | A Community Edition installer link is clicked | `platform` (`windows`, `macos`, `linux`), `cta_location` (`hero`, `download_page`) |

⭐ = mark as key event.

`sign_up` fires on backend success, not when the first sign-up form is submitted: that form only collects credentials, and it sends `onboarding_step` with `step: account`.

---

## Developer notes

### Privacy rule

Never send personal data in event parameters: no email, names, business name, phone, messages, tokens or IDs typed by the user. Google's terms forbid it. Send codes only (`CAFE`, `DEMO`, `windows`).

### Track a link (server or client component)

Add attributes; `AnalyticsClickTracker` picks them up with one delegated listener:

```tsx
<Link href={localeHref(locale, "/signup")} data-cta="hero" data-cta-name="start_free">…</Link>
<a href={download.url} data-download="windows" data-cta="hero">…</a>
```

- `data-cta` must be one of the `CtaLocation` values in `src/lib/analytics.ts`. Add a new location there first.
- `data-cta-name` must be lowercase `a-z`, `0-9`, `_`.
- `cta_target` is derived from the link's path, without the `/km` prefix.

### Send an event from code

```ts
import { trackEvent } from "../lib/analytics";

trackEvent("generate_lead", { form: "guided_demo" });
```

Event names and parameters are typed in `AnalyticsEvents` (`src/lib/analytics.ts`); add new events there. If a new parameter should appear in reports, also register it as a custom dimension (step 4 above).

### Turn it off

Empty `NEXT_PUBLIC_GA_MEASUREMENT_ID` in `.env` and redeploy. An invalid ID (not `G-` + letters/digits) is ignored as well.

### Not yet done

- No cookie-consent banner. Add one (with Google Consent Mode) before targeting EU or UK visitors.
