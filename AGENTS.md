# MarketChain ERP — Landing Page Onboarding Implementation

## 1. Objective

Enhance the **existing MarketChain ERP landing page** to support the first phase of business onboarding.

The landing page must support:

1. Marketing (existing)
2. Pricing and Features (existing)
3. Sign Up / Account Registration
4. Business Name
5. Business Type Selection
6. Starting Experience: Demo / Fresh / Import
7. Account and Workspace Creation through Backend API
8. Business-Type-Specific Demo Preview
9. Redirect to MarketChain App

**Important:** This is an enhancement of the existing landing page, not a complete redesign or new project.

Preserve existing UI, layout, branding, animations, components, and working features unless changes are necessary for onboarding.

---

## 2. Repository Inspection — Required Before Coding

Inspect the existing project and identify:

- Framework and version (Next.js, React, Lucide-React, etc.)
- Existing routes and page structure
- Current landing page components
- Existing design tokens and CSS conventions
- Authentication or registration implementation
- Existing API client and environment configuration
- Existing form validation approach
- Existing shared UI components
- Current CTA buttons
- Existing responsive behavior
- Existing design-system documentation

If `UI_DESIGN_SYSTEM.md`, `FRONTEND_RULES.md`, or similar documentation exists, follow it.

Do not introduce another UI framework unnecessarily.

Use existing dependencies and project conventions wherever possible.

Before implementation, summarize which existing components will be reused and which new screens/components are required.

---

## 3. Scope and Responsibilities

| Feature | Landing Page | MarketChain App |
|---|---|---|
| Marketing | Maintain | No changes |
| Pricing and Features | Maintain | No changes |
| Sign Up | Implement/reuse | Authentication integration |
| Business Name | Implement | Consume business profile |
| Business Type | Implement | Use preset |
| Demo / Fresh / Import | Implement | Execute selected flow |
| Account / Workspace Creation | Call backend API | Backend owns persistence |
| Demo Preview | Implement | No changes |
| Location Setup | Not in scope | Later |
| Product Setup | Not in scope | Later |
| Inventory Setup | Not in scope | Later |
| Recipe Setup | Not in scope | Later |
| Supplier Setup | Not in scope | Later |

Do not implement operational ERP modules in the landing project.

---

## 4. Onboarding User Journey

The landing page must support the following flow:

```text
MarketChain Landing Page
        |
        | Start Free / Get Started
        v
Account Registration
        |
        v
Business Profile
        |
        v
Business Type Selection
        |
        v
Choose Starting Experience
        |
        +---- Explore Demo
        |          |
        |          v
        |     Demo Preview
        |          |
        |          v
        |     Create Demo Workspace
        |          |
        |          v
        |     MarketChain App
        |
        +---- Start Fresh
        |          |
        |          v
        |     Create Real Workspace
        |          |
        |          v
        |     MarketChain App Onboarding
        |
        +---- Import Existing Data
                   |
                   v
              Create Real Workspace
                   |
                   v
              MarketChain App Import
```

The flow must support Back/Continue navigation without losing entered information.

---

## 5. Existing Landing Page Integration

Do not remove or replace existing marketing sections.

Identify existing buttons such as:

- Get Started
- Start Free
- Create Account
- Explore Demo
- Try MarketChain

Connect these CTAs to the appropriate onboarding entry point.

Suggested routes (adapt to existing router):

```text
/signup
/onboarding/business
/onboarding/business-type
/onboarding/experience
/onboarding/demo-preview
```

Avoid duplicate routes or components when existing ones already provide equivalent functionality.

Keep the main landing page accessible to visitors without authentication.

---

## 6. Account Registration

Reuse existing authentication if available.

Required capabilities:

- Email registration
- Password registration or existing supported authentication provider
- Input validation
- Duplicate account handling
- Loading and error states
- Secure session establishment
- Continue to business onboarding after successful registration

Do not implement a custom password storage mechanism in the landing frontend.

Do not store access tokens in localStorage unless the existing approved architecture explicitly requires it.

Prefer secure backend-managed sessions or the established authentication mechanism.

If registration APIs are not available, implement a typed API adapter and clearly identify the missing backend contract.

Do not simulate successful account creation in production.

---

## 7. Business Profile Screen

Title:

**Tell us about your business**

Subtitle:

*We'll personalize MarketChain based on how your business works.*

Required field:

```text
Business Name
[ Brown Coffee House ]
```

Validation:

- Required
- Trim whitespace
- Apply existing backend-supported length limits
- Show inline validation messages

Buttons:

- Back
- Continue

Do not immediately create a business/workspace when the user enters the name. Persist it at the appropriate backend creation step.

---

## 8. Business Type Selection

Title:

**What type of business do you run?**

Subtitle:

*Choose the option that best describes your business.*

Display selectable cards.

Supported options:

| Code | Label | Icon |
|---|---|---|
| RETAIL | Retail / Mini Mart | shopping-cart |
| CAFE | Café / Coffee Shop | coffee |
| RESTAURANT | Restaurant | utensils |
| BAKERY | Bakery | cake-slice |
| FASHION | Fashion / Clothing | shirt |
| WHOLESALE | Wholesale / Distribution | boxes |
| MANUFACTURING | Manufacturing | factory |
| SERVICES | Services | briefcase-business |
| OTHER | Other | layout-grid |

Each card should have:

- Icon
- Name
- Short description
- Selected state
- Keyboard accessibility

Prefer retrieving supported types from the backend API when available.

Otherwise use a centralized typed configuration, not duplicated arrays across components.

Business type must influence the demo preview and the default configuration requested from the backend.

It must not permanently restrict the user's future ERP capabilities.

---

## 9. Starting Experience Screen

Title:

**How would you like to get started?**

Subtitle:

*Choose the easiest way to start using MarketChain.*

Display three selectable cards.

### Option A — Explore with Demo Data

Icon: `sparkles`

Badge: `Recommended`

Description:

*Explore MarketChain with realistic sample products, sales, inventory, purchases, and business reports.*

Value: `DEMO`

### Option B — Start Fresh

Icon: `store`

Description:

*Start with a clean workspace and set up your real business information.*

Value: `FRESH`

### Option C — Import Existing Data

Icon: `file-up`

Description:

*Bring your existing products and inventory into MarketChain.*

Value: `IMPORT`

Selecting an option must update onboarding state.

Do not create the workspace until the user confirms their selection.

---

## 10. Demo Preview Screen

Only display this screen when `startingExperience === "DEMO"`.

The preview must adapt to the selected business type.

Example:

**Explore a Café Demo**

Description:

*See how MarketChain works with a realistic sample café.*

Show preview sections:

**Products**
- Americano
- Iced Latte
- Cappuccino
- Matcha Latte
- Croissant
- Bottled Water

**Ingredients**
- Coffee Beans
- Fresh Milk
- Matcha Powder
- Vanilla Syrup

**Included Features**
- Products and Categories
- Ingredients and Recipes
- Inventory
- Suppliers
- Purchase History
- Sales History
- Business Reports

Show a short message:

*Demo data is separate from your real business data.*

Primary button:

**Create Café Demo**

Secondary button:

**Back**

For Retail, Restaurant, Bakery, Fashion, Wholesale, Manufacturing, and Services, display relevant preview content.

Use a centralized business-type preview configuration or backend-provided metadata.

Do not hardcode Café content for every business type.

If the backend does not yet support demo generation for a selected industry, do not pretend that it does. Provide an accurate unavailable state or supported alternative.

---

## 11. Onboarding State Management

Create a simple typed onboarding state.

Conceptual structure:

```ts
type StartingExperience = "DEMO" | "FRESH" | "IMPORT";

type LandingOnboardingState = {
  businessName: string;
  businessType: string | null;
  startingExperience: StartingExperience | null;
};
```

Reuse the existing form/state solution where possible.

Requirements:

- Preserve state when navigating Back/Continue
- Validate each step before continuing
- Prevent accidental duplicate submission
- Restore incomplete onboarding using backend state when available
- Clear temporary sensitive information appropriately
- Never persist passwords in onboarding state storage

Avoid unnecessary global state libraries.

---

## 12. API Integration

Create or reuse a centralized onboarding API client.

Conceptual endpoints:

```http
GET /onboarding/business-types

GET /onboarding/business-types/:businessType/preset

POST /onboarding/start

POST /onboarding/starting-experience

POST /onboarding/demo

GET /onboarding/demo/:workspaceId/status

GET /onboarding/status
```

These are proposed contracts, not confirmed existing endpoints.

**Before implementation:**

1. Inspect existing API integrations.
2. Reuse available endpoints.
3. Do not invent backend response fields and treat them as real.
4. Keep API adapters isolated from UI components.
5. Document missing backend endpoints.
6. Use the existing authentication mechanism.

Example conceptual API payload:

```json
{
  "businessName": "Brown Coffee House",
  "businessType": "CAFE",
  "startingExperience": "DEMO"
}
```

If the backend requires separate calls, follow its actual contract.

Account and workspace creation must be handled by the backend.

---

## 13. Demo Workspace Creation

When the user confirms the demo preview:

1. Verify authentication.
2. Submit the selected business type.
3. Request demo workspace creation.
4. Show loading state.
5. Handle asynchronous generation if supported.
6. Wait for confirmed `READY` status.
7. Redirect to the MarketChain App.

Do not generate operational demo records in the landing frontend.

Do not insert sample products, sales, or inventory from the browser.

Demo creation is a backend responsibility.

Handle:

- API errors
- Timeouts
- Existing demo workspace
- Duplicate clicks
- Incomplete generation
- Retry
- Session expiration

Do not redirect to a supposedly ready workspace before backend confirmation.

---

## 14. Fresh Workspace Creation

When the user chooses `FRESH`:

1. Confirm business name and business type.
2. Create the real workspace through the backend.
3. Preserve the selected business type.
4. Redirect to the MarketChain App onboarding entry point.

Example conceptual destination:

```text
https://app.example.com/onboarding/location
```

Use environment configuration for the actual URL.

Do not hardcode production domains.

The MarketChain App will handle:

- Location
- Items
- Recipe
- Opening Stock
- Suppliers
- Onboarding Completion

---

## 15. Import Existing Data

For `IMPORT`:

1. Create or select the real workspace.
2. Preserve `IMPORT` as the starting experience.
3. Redirect to the MarketChain App import entry point.

Do not implement Excel/CSV import processing in the landing project.

If the App import route or backend import API is not yet available, identify the dependency and avoid routing users to a broken page.

---

## 16. Cross-Application Redirect

Landing and MarketChain App are separate projects.

Use configurable URLs:

```env
NEXT_PUBLIC_MARKETCHAIN_APP_URL=
NEXT_PUBLIC_MARKETCHAIN_API_URL=
```

Adapt names to the project's existing environment conventions.

Requirements:

- Safe cross-application navigation
- Session/authentication continuity using the approved authentication design
- No access tokens in query parameters
- No passwords in URLs
- No sensitive business data in URLs
- Validated redirect destinations
- Support for onboarding resume

The App should retrieve onboarding/workspace context from authenticated backend state.

Do not trust a workspace ID from the URL without backend authorization.

---

## 17. Shared UI Consistency

The landing page onboarding must visually match the MarketChain App.

Reuse existing design-system values for:

- Brand colors
- Typography
- Buttons
- Inputs
- Cards
- Border radius
- Shadows
- Spacing
- Icons
- Responsive breakpoints
- Loading states
- Error messages

Use Lucide React if it is already part of the project.

Do not introduce a completely different design language for onboarding.

However, do not copy the ERP sidebar/dashboard layout into the landing page.

Onboarding should use a clean, focused layout with a visible progress indicator.

---

## 18. Suggested Component Structure

Adapt to the existing repository.

```text
components/
  onboarding/
    OnboardingLayout
    OnboardingProgress
    BusinessProfileForm
    BusinessTypeSelector
    StartingExperienceSelector
    DemoPreview
    DemoCreationProgress
    OnboardingNavigation

services/
  onboarding-api

config/
  business-type-preview

types/
  onboarding
```

These are logical responsibilities, not mandatory filenames.

Do not create unnecessary abstractions.

---

## 19. UX Requirements

- Keep the onboarding flow short.
- Use one primary decision per screen.
- Show clear progress.
- Provide Back and Continue buttons.
- Preserve previously entered information.
- Make selected options obvious.
- Show meaningful validation errors.
- Provide proper loading states.
- Prevent duplicate submissions.
- Make all selection cards keyboard-accessible.
- Support mobile, tablet, and desktop.
- Do not require users to configure inventory or accounting on the landing page.

For returning users with incomplete onboarding, resume rather than starting over whenever backend state permits.

---

## 20. Important Edge Cases

Handle:

- User already has an account.
- User already has a workspace.
- User refreshes during onboarding.
- User changes business type after selecting Demo.
- User goes Back from Demo Preview.
- User submits twice.
- API request fails.
- Authentication expires.
- Demo generation fails.
- Demo workspace already exists.
- Business type is unsupported by backend.
- User returns after partial completion.
- Redirect target is unavailable.

Changing business type should update the demo preview and invalidate any stale preset data.

Do not accidentally create multiple workspaces because of navigation or retry.

---

## 21. Testing

Add relevant tests following existing project conventions.

Test:

- Business name validation
- Business type selection
- Starting experience selection
- Navigation between steps
- Back navigation preserves state
- Demo preview matches business type
- Demo API success
- Demo API failure
- Fresh workspace creation
- Import redirect
- Duplicate submission prevention
- Resume behavior
- Responsive behavior
- Accessibility of selectable cards

Run available lint, typecheck, and tests.

---

## 22. Implementation Phases

### Phase 1 — Landing UI

- Integrate existing CTA buttons
- Registration integration
- Business profile
- Business type selection
- Starting experience selection
- Demo preview
- Shared onboarding layout

### Phase 2 — API Integration

- Authentication/session
- Business type presets
- Business/workspace creation
- Onboarding state
- Demo creation/status
- Error handling

### Phase 3 — MarketChain App Handoff

- Demo workspace redirect
- Fresh onboarding redirect
- Import redirect
- Session continuity
- Resume onboarding

Do not implement operational MarketChain App screens in this repository.

---

## 23. Acceptance Criteria

The implementation is complete when:

- Existing landing page functionality remains working.
- Visitors can enter onboarding through the existing CTAs.
- Users can register or use an existing account.
- Users can provide business name and type.
- Users can choose Demo, Fresh, or Import.
- Demo preview adapts to business type.
- Workspace creation uses the backend.
- Demo and real workspace modes are clearly distinguished.
- Redirect to the MarketChain App works securely.
- Back navigation and validation work correctly.
- The UI matches the existing MarketChain design system.
- Mobile and desktop layouts work.
- No operational ERP logic is duplicated in the landing project.

---

## 24. Final Instructions to Codex

**Do not immediately rewrite the landing page.**

First inspect the existing repository and prepare a short implementation plan showing:

1. Existing components/routes to reuse.
2. Required new screens.
3. Existing APIs that can be reused.
4. Missing backend contracts.
5. Files that need modification.
6. How onboarding will integrate with the existing landing page.
7. How authentication will continue into the MarketChain App.

Then implement incrementally.

Preserve all unrelated functionality.

Do not use mocked successful API responses in production paths.

Do not implement duplicate backend business logic in the frontend.

After implementation, provide:

- Changed-file summary
- New routes
- API dependencies
- Environment variables
- Manual testing instructions
- Remaining backend/App integration requirements
