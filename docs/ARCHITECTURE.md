# TruthRx current-slice architecture

**Status:** Approved implementation architecture for the current evidence-intake release
**Decision date:** 2026-12-15

## Goal and limits

This release turns public health claims and passages in a user-provided local PDF into a reviewable evidence search. Health is the initial domain inside the broader TruthRx evidence-infrastructure thesis. The application does not decide whether a claim is true, grade evidence, publish assessments, or give medical advice. API/MCP, browser, social, newsroom, and non-health integrations remain future platform work.

## Current runtime

```text
React / Vite browser
  ├── Public claim text ──POST /api/evidence──> Vercel Node Function
  │                                              ├── fixed Crossref REST API
  │                                              └── Europe PMC fallback
  │                                                    └── bounded metadata + source links
  ├── PDF bytes ──> PDF.js in browser ──> selectable text kept in browser
  │                                      ├── visitor selects exact claim ─> /api/evidence
  │                                      └── explicit AI action ─> /api/claim-suggestions
  │                                                                    └── Vercel AI Gateway (optional)
  └── Render source records and machine claim suggestions as separate states
```

No database, accounts, saved claim history, browser URL fetch, social crawler, scheduled monitor, or analytics are introduced.

## Components

### Browser

- Collect a short public health claim, validate its length, and submit it only to the same-origin evidence API.
- Read PDF files locally with PDF.js. Enforce a 10 MB file limit, 30 page limit, and 40,000 extracted-character limit. Present selectable text and clearly state that the file was not uploaded.
- The visitor chooses a passage and either puts it in the claim field or explicitly submits that passage (up to 4,000 characters) for candidate-claim suggestions.
- Keep results labeled by state: source records are provider data; candidate claims are AI suggestions. Never style a search match as a verdict.
- Handle all progress/errors with accessible status messaging and keyboard-operable controls.

### `POST /api/evidence`

- Validate same-origin POST, JSON content type, body limit, and claim length.
- Apply a best-effort per-instance rate limit; do not treat it as global abuse protection.
- Query only the fixed Crossref works endpoint; use the Europe PMC REST search endpoint if Crossref is unavailable. Both calls use URL-encoded queries and bounded page sizes.
- Normalize up to eight metadata records. Build URLs only from validated PMID, PMCID, or DOI identifiers; never trust arbitrary URLs from the response.
- Use a fixed timeout and response-size bound, omit persistent storage, avoid logging request content, and return no-store responses.
- Do not include abstracts or full text. Rights and access conditions differ by record.

### `POST /api/claim-suggestions`

- Accept only a selected excerpt, not a PDF or an uploaded document. Enforce same-origin, 8 KiB request body, and a 30–4,000 character excerpt.
- Require `AI_GATEWAY_API_KEY` on the server. Without it, return an explicit unavailable state and make no provider request.
- Send only the visitor-selected passage to Vercel AI Gateway. Default to `openai/gpt-4.1-mini`, overridable via server-side `TRUTHRX_AI_MODEL`.
- Request JSON containing up to five factual-claim candidates; bound the call at 12 seconds and response at 32 KiB, validate the output, and disclose that it is generated text.
- Apply best-effort in-memory abuse control. No excerpt, prompt, or response is persisted or logged by TruthRx. Gateway/provider processing is subject to their respective service terms and settings.

## Data flow and persistence

Claim and excerpt text exist transiently in the browser and serverless request memory. Search sends claim text through TruthRx to Crossref; if unavailable, it tries Europe PMC. AI sends only explicitly selected excerpt text through TruthRx to Vercel AI Gateway when the feature is configured. PDF bytes and extracted text are not uploaded; visitor state is not saved across sessions. Vercel and upstream provider operational processing is governed by those services' policies. Do not claim that no third-party processing or logging occurs.

The current metadata result record is intentionally small: provider ID, title, journal/source name, date, authors, canonical URL, and optional DOI/PMID/PMCID. It has no evidence relation, study-quality rating, review state, or truth label.

## Failure behavior

- Invalid input returns a field-appropriate 4xx response.
- If Crossref fails, Europe PMC is tried. If both sources fail, the API returns a generic unavailable response; no mock data is substituted.
- No results means only that this source returned no matching bibliographic records.
- Missing Gateway credentials returns 503 without contacting an AI provider. Provider errors never fall back to invented claims.
- Invalid, oversized, encrypted, too-long, or image-only PDFs receive a user-readable local error; no file is sent as a fallback.

## Deployment

The public site and API run in the existing Vercel project. Production must deploy from GitHub `main`. `AI_GATEWAY_API_KEY` and optional `TRUTHRX_AI_MODEL` are server-side Vercel environment variables; never use `VITE_` names for credentials. Current metadata lookup requires neither an AI key nor the pending domain email.

## Full-platform architecture direction

```text
Web product | documented API | MCP tools | user-controlled browser/social intake
                            |
                claim + provenance record
                            |
             replaceable evidence adapters
                            |
     dated evidence, rights, context, and retrieval history
                            |
        accountable human review and corrections
```

This direction retains the user's wider ambition: integrations and evidence tooling beyond a PubMed lookup, with future applicability across health and potentially other consequential domains. The durable layer and differentiation are hypotheses, not validated market facts. Before adding durable claims, team workflows, public APIs/MCP, extension permissions, social intake, or another domain, complete workflow discovery and a system-level architecture covering source rights, privacy, retention, evaluation, cost, reliability, abuse control, and correction ownership.
