# TruthRx

Frontend prototype repository for TruthRx.

## Provenance and implementation status

The current UI uses demonstration content stored in frontend code. This repository does not contain a backend, authentication, database, external source retrieval, or AI integration.

## Technology

- React 18 and TypeScript
- Vite
- React Router
- Tailwind CSS and Radix UI components
- Vitest and Testing Library

## Runtime architecture

```text
src/main.tsx
  -> src/App.tsx (providers and client-side routes)
      -> src/pages/*
          -> src/components/* and src/components/ui/*
```

The `/` page keeps search results and recent searches in React component state. Its results are selected from hard-coded arrays after a simulated delay. The `/alerts` page also renders a hard-coded ticker. These values are demonstration data; the interface does not verify claims or fetch live alerts. Other current routes are `/sources`, `/about`, and `/contact`, with a not-found route for unmatched paths.

## Repository layout

- `src/main.tsx` — application entry point
- `src/App.tsx` — router and shared providers
- `src/pages/` — page components
- `src/components/` — application components and UI primitives
- `src/hooks/` and `src/lib/` — shared hooks and utilities
- `docs/` — approved product, design, and engineering specifications
- `AGENTS.md` — repository engineering instructions

## Local development

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

Available verification commands:

```bash
npm run lint
npm test
npm run build
```

## Project documents

- [Product requirements](docs/PRD.md)
- [Design system](docs/DESIGN.md)
- [Technical product requirements](docs/TECHNICAL_PRD.md)
- [Website architecture and content requirements](docs/WEBSITE_ARCHITECTURE.md)

The repository contains no license grant. Public repository visibility does not itself grant permission to reuse the code.
