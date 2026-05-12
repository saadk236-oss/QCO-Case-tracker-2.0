# LexTax ERP - Project Overview

## 1. Stack / Libraries

- **Framework**: React 19 (`react`, `react-dom`)
- **Bundler / Dev server**: Vite (`vite`, `@vitejs/plugin-react`)
- **Styling**: Tailwind CSS 3 with `postcss` and `autoprefixer`
- **Icons**: `lucide-react`
- **Linting**: ESLint (`eslint`, `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)
- **Build config**:
  - `tailwind.config.js` scans `./index.html` and `./src/**/*.{js,ts,jsx,tsx}`
  - `postcss.config.js` includes `tailwindcss` and `autoprefixer`

## 2. Entry points

- `src/main.jsx` bootstraps the app and renders `App` inside `#root`.
- `src/App.jsx` contains the full application UI, state, flows, and modal logic.
- `src/index.css` is configured with Tailwind directives:
  - `@tailwind base;`
  - `@tailwind components;`
  - `@tailwind utilities;`

## 3. Current application flow

### Navigation structure

The main application is a single-page dashboard with the following top-level tabs:
- `Dashboard`
- `Client Records`
- `Personnel Matrix`
- `Litigation Hub`
- `Refunds Hub`
- `Compliance Matrix`
- `Billing Hub`

There are also detail pages for:
- case detail
- staff detail
- client detail

### Main UI sections

1. **Dashboard**
   - Shows summary cards for active appeals, refund claims, unpaid billing, and total clients.
   - Displays a quick snapshot of active matters.
   - Clicking a case card opens the case details view.

2. **Client Management**
   - Shows a client registry table.
   - Buttons for bulk upload and new client onboarding.
   - Each row can open the client detail view.

3. **Team Performance**
   - Shows staff metrics in a table.
   - Supports staff registration via a modal.
   - Click details to view the staff-specific case list.

4. **Litigation Hub**
   - Shows litigation/refund cases filtered by search.
   - Each case card opens the detailed matter view.

5. **Refunds Hub**
   - Filters by `Income Tax`, `Sales Tax`, and `Exemption`.
   - Displays refund-related matters and their claim values.

6. **Compliance Matrix**
   - Tracks client statutory services across periods.
   - Shows grid status blocks for compliance tasks.
   - Clicking a pending item opens compliance billing modal.

7. **Billing Hub**
   - Shows all billing records with a filter by billing status.
   - Supports settlement recording for bills.

### UI helpers and components

- `NavItem` for sidebar navigation items.
- `StatCard`, `MetricPill`, `MetricBox`, `ForumBar` for dashboard visuals.
- Multiple modal screens for:
  - new matter entry
  - client onboarding
  - compliance billing decisions
  - billing settlement recording
  - bulk upload
  - service assignment
  - event/stage update

## 4. Business model / domain model

The app simulates a tax and litigation ERP for a professional services firm.

### Primary data entities

- `clients`
  - `id`, `name`, `ntn`, `strn`, `type`, `services`, `contact`, `isDemo`
- `team`
  - `id`, `name`, `role`, `isDemo`
- `cases`
  - `id`, `clientId`, `entryCategory`, `taxType`, `period`, `section`, `forum`, `assignedTo`, `exposure`, `snapshot`, `history`, `status`, `isDemo`
- `billing`
  - `id`, `clientId`, `caseId`, `trigger`, `method`, `amount`, `received`, `status`, `settlementStatus`, `locked`, `isDemo`
- `clientServices`
  - mapping of client ID to service codes like `st_fbr`, `st_prov`, `wht`, `adv`, `ait`
- `complianceTracking`
  - keyed by `${clientId}-${serviceKey}-${index}` and stores compliance status/billing info
- `documents`
  - reserved but not currently used in the UI

### Business concepts

- **Matter registry**: create and track litigation/compliance/refund matters per client.
- **Client onboarding**: register new clients and assign service scope.
- **Staff assignment**: assign matters to personnel and evaluate team performance.
- **Compliance tracking**: mark statutory obligations as pending/complied and create billing entries from compliance updates.
- **Billing workflow**: record invoice amount, received payments, balance, and settlement status.
- **Case lifecycle**: log case events, track next actions, and update matter status.

### Important logic points

- The app currently uses **local state only** in `App.jsx`; there is no backend integration.
- Data seeding and rollback exist for demo/test data.
- Case and compliance updates are handled through modals and form submission.
- Billing status calculation occurs during settlement updates and case billing edits.

## 5. Current limitations

- No persistence beyond in-memory application state.
- No API or database layer.
- No routing library is used; navigation is controlled by `activeTab` state.
- The app is structured as one large component file rather than split modules.

## 6. How data flows

1. The app initializes with a default `state` object.
2. The sidebar sets `activeTab` and optionally selected entity IDs.
3. Each page reads from the shared `state` and renders derived UI.
4. Modals mutate `state` via handlers like:
   - `handleCreateEntry`
   - `handleCreateClient`
   - `handleEventUpdate`
   - `finalizeComplianceBilling`
   - `handleSettlementSave`
5. Derived data is computed with `useMemo`:
   - `filteredStats` for dashboard counts
   - `dashboardUpcoming` for next actions
   - `filteredCases` for search-filtered litigation list

## 7. File locations to know

- `package.json` — dependencies and scripts
- `src/main.jsx` — React bootstrapping
- `src/App.jsx` — complete app UI and logic
- `src/index.css` — Tailwind entrypoint
- `tailwind.config.js` — Tailwind content config
- `postcss.config.js` — PostCSS setup

---

This overview captures the current React + Tailwind ERP prototype, its main UI flow, and the business domain being modeled in the code.
