# LexTax ERP

A modern React + Vite dashboard for legal and tax case management, built with Tailwind CSS.

## Features

- Case management dashboard with litigation, refunds, compliance, billing, and team views
- Search and filtering across cases and clients
- Modal-driven workflows for entry creation, service assignment, event logging, compliance billing, and settlement
- Reusable UI components for status badges, case cards, billing tables, and timelines
- Local demo data seed / rollback support for rapid testing

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 to view the app.

## Production build

```bash
npm run build
```

## GitHub Actions CI

This repo includes a CI workflow at `.github/workflows/ci.yml` that:

- installs dependencies with `npm ci`
- runs `npm run lint`
- runs `npm run build`

## Project structure

- `src/App.jsx` — top-level app entry
- `src/hooks/useAppState.jsx` — app state and domain logic
- `src/hooks/useModalManager.jsx` — modal visibility and behavior
- `src/components/Layout/AppShell.jsx` — page shell and route rendering
- `src/components/Views/` — page views for each app section
- `src/components/Modals/` — modal dialog components
- `src/components/ui/` — reusable widget components
- `src/data/initialState.js` — seeded application data

## Notes

This project is currently a frontend prototype with client-side state. For a full-stack implementation, you can add an API backend and a database layer later.
