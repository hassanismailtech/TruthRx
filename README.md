# TruthRx

TruthRx is a source-linked public-health evidence search prototype. The current implementation sends a short public claim to NCBI PubMed through a server-side Vercel Function and displays up to six bibliographic records. Search ranking is not a truth assessment; the application does not provide medical advice.

## Current implementation

- React 18, TypeScript, and Vite web client.
- `POST /api/evidence` validates a same-origin JSON request and calls NCBI E-utilities.
- Results include a PubMed ID, title, journal, publication date, up to three author names, and a direct PubMed URL.
- No accounts, saved history, database, analytics, automated verdicts, model provider, or client-side secrets.
- `NCBI_CONTACT_EMAIL` is read only by the server function. Until configured, the endpoint returns a service-configuration response and does not call NCBI.
- A transient, per-function-instance IP request limit provides best-effort abuse friction. It is not a global quota.

## Architecture

```text
src/main.tsx -> React app -> POST /api/evidence -> NCBI E-utilities -> PubMed records
```

The server adapter validates and bounds the claim, uses fixed NCBI endpoints, caps upstream responses at 256 KiB, and returns a normalized response. See [the launch-slice architecture](docs/ARCHITECTURE.md), [security and accessibility requirements](docs/SECURITY_ACCESSIBILITY.md), and [verification plan](docs/TEST_PLAN.md).

## Local development

Use Bun, which matches the repository's Vercel package-manager detection and checked-in text lockfile.

```bash
bun install --frozen-lockfile
npm run dev
```

Run checks before publishing:

```bash
npm test
npm run lint
npm run build
```

To exercise the live PubMed provider locally, configure `NCBI_CONTACT_EMAIL` in the server environment. Do not prefix it with `VITE_` or commit real values. The provider and API tests use an injected test contact and mocked upstream responses; they make no real NCBI requests.

## Repository guide

- `api/` — Vercel server functions.
- `src/` — browser application and tests.
- `docs/` — public product and engineering specifications, architecture, release tracker, and verification plan.
- `AGENTS.md` — repository-specific engineering and publication rules.
- `private/` — local-only assumptions and research; ignored by Git.

## Scope and assurance

The launch slice follows the relevant OWASP ASVS Level 1 controls as a checklist and targets WCAG 2.2 AA. These are verification targets, not certification or conformance claims. The supported product boundary and open decisions are documented in [the technical PRD](docs/TECHNICAL_PRD.md) and [project tracker](docs/PROJECT_TRACKER.md).

The repository has no license grant. Public visibility does not itself grant permission to reuse the code.
