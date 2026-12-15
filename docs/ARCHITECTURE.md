# TruthRx launch-slice architecture

**Status:** Deployed launch-slice architecture; not the final TruthRx platform architecture
**Decision date:** 2026-12-15

## Goal

This architecture records the deployed first slice: enter a public-health claim and retrieve relevant PubMed records with traceable metadata. The system returns evidence candidates. It does not judge whether the claim is true, generate medical advice, or replace a reviewer. TruthRx's broader product thesis is a health-claim evidence layer spanning source adapters, claim provenance, human review, corrections, and eventually API/MCP and user-controlled browser or social workflows. Those platform components are not implemented by this diagram.

## Context and components

```text
Browser (React/Vite)
  └── POST /api/evidence { claim }
        └── Vercel Node function
              ├── validates bounded input
              ├── calls fixed NCBI E-utilities endpoints
              ├── validates and normalizes result metadata
              └── returns source-linked evidence candidates
                    └── Browser renders title, journal, date, authors, PubMed URL
```

No database, user accounts, claim history, model provider, analytics, arbitrary-URL fetch, or background worker is in this slice.

## Module responsibilities

### Web client

- Collect one short, public claim; reject empty or oversized input before sending.
- Warn users not to submit personal symptoms, patient details, private messages, or confidential information.
- Show loading, result, no-result, configuration, timeout, and upstream-error states.
- Label results as PubMed search matches; preserve source dates and direct links.
- Never display a verdict, truth score, or generated conclusion.

### Evidence endpoint

- Accept only same-origin `POST /api/evidence` with JSON `{ "claim": "..." }`.
- Validate content type, JSON shape, and 3–280 character claim length; cap request body at 4 KiB.
- Use a fixed allowlisted NCBI hostname and fixed E-utilities paths; never fetch a user-provided URL.
- Send `tool=truthrx` and a configured `NCBI_CONTACT_EMAIL` with upstream requests.
- Search PubMed, retrieve at most six summaries, and return a normalized response schema.
- Use a short timeout and a 256 KiB upstream response cap. Return generic errors without upstream stack traces or raw request content.
- Do not persist request bodies or log claim text. Return `Cache-Control: no-store` until privacy and cache behavior are reviewed.
- Apply a best-effort in-memory request limit using Vercel's request IP header. IP addresses are processed transiently for abuse control; this limit is per function instance and is not a global enforcement boundary.
- If `NCBI_CONTACT_EMAIL` is unset or invalid, return a clear service-configuration error; do not send a placeholder address.

### NCBI adapter

- Encapsulate URL construction, rate policy, timeout, JSON parsing, and normalization in one module.
- Include only the requested query, tool name, email, and bounded result count.
- Preserve PubMed ID, title, journal, publication date, author names, and canonical record URL.
- Treat NCBI as the source of bibliographic records, not as an endorsement of TruthRx or a claim assessment.

## Runtime and deployment

- Keep the existing React 18, TypeScript, and Vite client.
- Use a Vercel Node function under `/api`; do not introduce a separate service for this slice.
- Keep `NCBI_CONTACT_EMAIL` in Vercel server-side environment configuration only. Never expose it through `VITE_*` variables or the client bundle.
- Keep Vercel aliases and custom domain routing within the existing `truthrx` Vercel project. Production is live at `https://www.truthrx.tech`; Production deploys must come from GitHub `main`.
- The actual long-term domain, storage, user identity, and service-region choices remain subject to product discovery and privacy review.

## Failure and recovery behavior

- Invalid input: return a field-level 400 error.
- Missing server configuration: return 503 without making an upstream request.
- NCBI timeout/rate limit/unavailability: return 502/503 with a retry message and no fabricated fallback data.
- No matches: return an explicit empty state; never substitute sample results.
- Malformed upstream data: reject the response and report temporary unavailability.

## Full-platform decisions deferred

The first slice deliberately does not settle buyer, multi-review workflow, claim graph, AI use, source licensing beyond PubMed metadata use, persistence, authentication, organization tenancy, paid plans, public API/MCP contracts, monitoring ingestion, browser/video products, or long-term infrastructure. These are open platform decisions, not rejected product directions. Resolve them through discovery and a system-level architecture decision before extending this system.

## Platform architecture direction (proposed; not approved for implementation)

```text
Web app | documented API | MCP tools | user-controlled browser/social intake
                         |
                 Claim and provenance layer
                         |
        Source adapters + prior-check retrieval
                         |
     Evidence records, dates, context, rights metadata
                         |
       Human review, correction, publication history
```

The hypothesis is that the durable product layer is the health-specific record of how a public claim was sourced, reviewed, corrected, and revisited—not a general-purpose crawler or search engine. This remains a differentiation hypothesis. Before implementation, validate user roles and workflow, canonical claim/evidence/review schema, public/private data boundaries, source access and licensing, model evaluation, identity and audit needs, API/MCP permissions, browser extension safety, localization, hosting, reliability, and cost. No AI provider, database, extension, or source beyond PubMed is represented as currently connected.
