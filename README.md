# TruthRx

TruthRx is building evidence infrastructure for public claims. This repository currently contains an unauthenticated health-claim research workflow: visitors search biomedical literature, inspect source records, and optionally extract selectable text from a PDF in their browser. Search results and AI suggestions are inputs for human review, not truth judgments or medical advice.

## What works in this repository

- React 18, TypeScript, and Vite public website with product, source, methodology, privacy, terms, and accessibility routes.
- `POST /api/evidence` validates a public claim and searches Crossref, with Europe PMC as a fallback. It returns up to eight bibliographic metadata records with dates, identifiers, and links to original records.
- PDF.js extracts selectable text in the browser from PDFs up to 10 MB and 30 pages. The PDF is not uploaded; extracted text is capped at 40,000 characters.
- A visitor may select a passage and copy it into the claim field. An optional, explicit AI action sends only the selected excerpt (up to 4,000 characters) to Vercel AI Gateway to suggest candidate claims. It does not issue a verdict.
- `POST /api/claim-suggestions` requires server-side `AI_GATEWAY_API_KEY`; no AI provider call is made until it is configured. `TRUTHRX_AI_MODEL` can override the default model.
- No account, database, saved claim history, analytics, remote URL fetching, or PDF upload is implemented.

## Request architecture

```text
Browser claim ──> /api/evidence ──> Crossref REST API ──> source records
                                      └─ fallback: Europe PMC REST API
Local PDF ──> PDF.js in browser ──> selected passage ──┬──> claim search
                                                     └──> optional AI Gateway suggestions
```

The AI key must remain server-side and must not use a `VITE_` variable. In Vercel, configure `AI_GATEWAY_API_KEY` in the desired environment. Production deploys only from GitHub `main`. See [architecture](docs/ARCHITECTURE.md), [technical requirements](docs/TECHNICAL_PRD.md), and [security and accessibility requirements](docs/SECURITY_ACCESSIBILITY.md).

## Local development

Use Bun, the repository lockfile manager:

```bash
bun install --frozen-lockfile
bun run dev
```

Run verification:

```bash
bun run test
bun run lint
bun run build
```

The app works locally and in production without an AI key; AI suggestions remain unavailable until the server-side Gateway credential is configured. Evidence search uses Crossref and falls back to Europe PMC when Crossref is unavailable.

## Repository guide

- `api/` — Vercel Node.js functions.
- `src/` — browser application, source adapters, and tests.
- `docs/` — public product, design, architecture, security, verification, and release documents.
- `AGENTS.md` — repository working agreements and publication boundaries.
- `private/` — ignored local assumptions, research, outreach, and other working material.

## Assurance scope

OWASP ASVS 5.0.0 and WCAG 2.2 AA are implementation targets, not certification or conformance claims. Automated checks do not replace manual accessibility, privacy, source-rights, or security review. The full multi-source platform, API/MCP tools, review history, user teams, browser/social intake, and domain expansion are not implemented by this repository's current slice. They remain part of the product thesis and require staged architecture and workflow validation.

The repository has no license grant. Public visibility does not itself grant permission to reuse the code.
