# TruthRx public website architecture

**Status:** Implementation baseline; public legal and contact copy has release gates
**Version:** 1.0
**Updated:** 2026-12-15
**Canonical host:** `https://www.truthrx.tech`

This document is the page, route, navigation, SEO, policy, attribution, and publication map for the public TruthRx website. The site must present both the live launch slice and the wider evidence-infrastructure thesis, while labeling what is live, proposed, and unvalidated. Product pages must not imply that future connectors, AI, human review, APIs, MCP tools, browser/social workflows, or organization workflows are implemented.

## 1. Sitemap and route status

| Route | Public purpose | Indexing | Release condition |
|---|---|---|---|
| `/` | TruthRx introduction and public claim search through Crossref and Europe PMC, plus local PDF extraction | Index | Describe Crossref search, Europe PMC fallback, and local PDF extraction; label optional AI output as candidate suggestions, never a verdict |
| `/platform` | Explain the evidence-infrastructure thesis and staged product model | Index | Show current search separately from proposed claim history, human review, and corrections |
| `/integrations` | Explain the intended API, MCP, source-adapter, and user-controlled browser/social direction | Index | Mark each integration `Planned` or `Under exploration`; no availability, compatibility, or provider claims |
| `/teams` | Describe candidate newsroom, fact-checking, NGO, and public-health workflows | Index | Identify these as audiences to validate, not current customers or proven buyers |
| `/methodology` | Explain the request, retrieval, result, and review boundary | Index | State that AI may suggest claim candidates from selected text when configured; no evidence assessment or verdict occurs |
| `/sources` | Explain Europe PMC records, attribution, record links, and access limits | Index | Identify Crossref and Europe PMC as live literature adapters |
| `/limitations` | Explain product, source, health, and privacy limits | Index | Publish before inviting claim searches |
| `/about` | Explain project origin, current prototype, and founder | Index | Do not imply endorsement or partnership from the founder's ambassador role |
| `/contact` | Provide a real, usable founder/project contact route | Index | Use a verified channel; do not display a placeholder or promise a response SLA |
| `/corrections` | Explain how concerns about TruthRx content can be raised | Index | No form or monitoring promise until a channel and owner are assigned |
| `/privacy` | Describe actual data flow, processors, retention, and choices | Index | Must match deployed behavior and receive appropriate legal/privacy review |
| `/terms` | State service boundary, permitted use, content rights, and disclaimer | Index | Legal review before describing as final terms |
| `/accessibility` | State accessibility target, review state, and contact path | Index | Do not claim WCAG conformance or certification before audit |
| `/alerts` | Legacy route explaining no live alert product is available | `noindex`; omit from sitemap | Never display mock or unsourced outbreak cards; link visitors to official sources and `/sources` |
| `*` | Branded not-found response | `noindex` | Provide links to search, Method, and Sources |

Routes such as `/claims/{slug}`, sign-in/workspace pages, actual API reference, MCP tool documentation, browser extensions, video analysis, and monitoring are not public product routes until implemented and supported. The public `/integrations` page describes direction only and links to this distinction.

## 2. Navigation architecture

### Header

- Brand mark + TruthRx wordmark → `/`.
- Primary routes use accessible dropdowns: `Platform` → `/platform`, `/methodology`, `/sources`, `/limitations`; `For teams` → `/teams`; `Developers` → `/integrations` and the public GitHub repository. `About` links directly to `/about`.
- Main action: `Search a claim` → `/#search`.
- On narrow screens, replace inline links with a keyboard-operable menu. Maintain current-route state using `aria-current="page"`.
- Do not show login, pricing, API documentation, alerts ticker, or an unimplemented beta/waitlist action. Dropdowns must link only to implemented public pages.

### Footer

The footer has a brand introduction followed by four link groups: Platform, Trust, Workflows, and Project. Use the groups implemented in `SiteShell`; do not duplicate links simply to fill space. Include the current Europe PMC, local PDF, and optional AI boundary and clearly mark future integrations and review workflows as planned or under exploration. A verified public profile may be added only after confirming the URL and attribution.

Add source attribution next to returned records and a Europe PMC and EMBL-EBI attribution on `/sources`. Do not use institutional seals or present source organizations as partners.

## 3. Page content contract

### Home

Required order: evidence infrastructure thesis → honest current product surface → how a claim can move from source discovery toward human review and correction → working search → explicit current boundary → trust/policy summary → complete footer. Keep the first search action visible and make the venture-scale direction legible without presenting the roadmap as shipped or validated.

### Method

Describe the live sequence: public claim text is validated; the server sends a bounded query to Europe PMC; bibliographic metadata and source links are returned; visitors open and review original records. PDF text is extracted in-browser. Only selected excerpts may be sent for optional AI candidate suggestions. State that search ranking is not a relevance judgment by TruthRx and that the product does not appraise a study or the claim.

### Sources

Show `Available now` for Crossref with Europe PMC fallback and local PDF extraction. Describe source ownership, record types, direct record links, and possible gaps. Use a separate “Not connected in this prototype” label if naming potential future sources is necessary. Do not include a list of institutional logos or imply permission, endorsement, or integration.

### Platform, integrations, and teams

Explain the proposed evidence record connecting exact claim wording, permitted source records, context, human review, and corrections. Integration direction may include source adapters, a documented API, MCP tools, and user-controlled browser/social intake; each must be labeled as planned or under exploration until it is implemented, tested, and supported. Explain that TruthRx's thesis is a health-claim provenance and review layer, not a general web crawler, and that this distinction is unvalidated. Candidate team workflows are not customer proof. Do not invent customer logos, market size, usage metrics, or financial outcomes.

### Limitations

Cover at least: no truth/falsity verdict; no medical advice; no diagnosis or treatment; no study-quality assessment; no consensus calculation; Europe PMC coverage limits; query and ranking limits; source availability and date; no personal or patient information; no saved search history or user account.

### About

Give a concise origin story and current build status. Identify any founder details as founder biography. A student ambassador title is an individual role, not an organizational affiliation or endorsement of TruthRx. Do not publish the cohort photo until its reuse permission and credit are confirmed.

### Contact and corrections

Use only a real channel that the founder can receive. The TruthRx domain email alias is not yet configured, so no `@truthrx.tech` address may be published until confirmed. No fake backend contact form, “we usually reply in 24 hours,” or customer-support language. Do not ask visitors for health, patient, or private claim details. Corrections must say there are no published TruthRx claim verdicts today.

### Privacy and terms

Privacy content must document the claim request path, hosting provider, Crossref and Europe PMC requests, local PDF extraction, optional selected-text AI processing, transient abuse limiting, lack of application database/accounts/analytics, and provider-side processing/retention to the extent verified from authoritative provider policy. Do not promise zero retention for third parties. State last review date and owner.

Terms must be reviewed for the relevant jurisdiction before being labeled final. They should describe an informational research prototype and disallow patient-specific submissions without implying that a disclaimer cures unsafe product behavior.

### Accessibility

State WCAG 2.2 AA as a target. Publish tested status, known barriers, date, and contact route only after checks. Do not claim certified or full conformance based only on automated tools.

### Legacy alerts

The previous prototype contained mock outbreak cards and ticker copy. Never port them. `/alerts` should either redirect to `/sources` or display “Live alerts are not available in this prototype,” marked `noindex`. It must not present sample events as current or real.

## 4. Search engine and sharing rules

- Canonical production host: `https://www.truthrx.tech`; apex redirects to this host.
- Every indexable route gets a unique title, description, canonical URL, and Open Graph/Twitter metadata. `scripts/prerender-routes.mjs` writes route-specific metadata into static HTML for each listed public route; verify the generated files after each build and keep `src/lib/site-pages.json` aligned with the sitemap and implemented routes.
- `sitemap.xml` contains only public canonical routes listed above that have been implemented and approved. Exclude `/alerts`, `*`, API routes, search text, and private material.
- Search query text stays in the POST body; never place it in URL parameters, metadata, logs, or analytics.
- `robots.txt` controls crawler behavior only; it is not an access control mechanism.
- Add structured data only when it describes visible content accurately. Never use medical ratings, review stars, organization `sameAs` links that imply partnership, or health claim markup.
- No search page per query, generated claim URL, or thin location page.
- Social cards use TruthRx-owned text and visual assets. Do not use competitor screenshots or the founder cohort image without permission.

## 5. Claims, safety, and source attribution

Public copy must match the deployed product and have an accountable owner. Use verbs `search`, `retrieve`, `show`, and `inspect`. Avoid `verify`, `fact-check`, `detect misinformation`, `prove`, `AI-powered`, `trust score`, and “accurate in seconds” for current functionality.

For each literature record, show its title, journal, publication date, available authors, and direct PubMed URL. Label the records as query matches. Keep TruthRx interpretation separate from source content; the current product contains no interpretation layer.

Never invent live updates, product metrics, evidence classifications, accuracy, partner logos, endorsements, citations, testimonials, awards, or market validation. Do not present an empty result as evidence that a claim is false.

## 6. Data flow, privacy, and operational boundaries

Current search path:

```text
Visitor browser
  └─ POST /api/evidence (claim text; same-origin; bounded body/rate)
       └─ Crossref REST API with Europe PMC fallback; optional Vercel AI Gateway (selected passage only)
            └─ bibliographic records and stable original-source links
```

- No account, saved search, application database, uploaded file, advertising pixel, third-party analytics, or personalization is part of the current slice.
- The runtime rate limiter keeps transient IP-related state in process memory; do not describe it as permanent storage or as a durable per-user limit.
- Claims must not contain symptoms, diagnoses, patient details, direct identifiers, private messages, or confidential information.
- Do not claim the service logs no data until the hosting platform configuration and policies have been reviewed. Explain provider processing in the public privacy notice.
- Do not publish an interactive contact/correction form until a secure destination, retention, response owner, and deletion process are implemented.

## 7. Public and private material

Keep public technical/product specifications under `docs/`. Keep screenshots, competitor research, source comparison, market sizing, interview notes, outreach records, application drafts, confidential legal advice, incident details, unpublished claims, and customer data in ignored `private/` or an approved private system. Never import private screenshots or notes into public assets or Git.

## 8. SEO and policy metadata checklist

For each route:

- H1 matches the route's actual purpose and appears once.
- Title is unique, specific, and avoids unsupported medical claims.
- Description summarizes the current experience; it does not promise an assessment.
- Canonical URL uses the `www` production host.
- Open Graph image is owned by TruthRx, correctly sized, and does not show private research.
- Robots and sitemap state match route status.
- Links to source policies open safely and have descriptive labels.
- Policy pages show last updated/reviewed dates and do not claim legal review that did not happen.

## 9. Release checklist

- [ ] Every linked route loads directly on Vercel and refreshes without a client-router 404.
- [ ] Header menu, active route, skip link, footer groups, source links, and contact links work by keyboard and touch.
- [ ] Home route submits only public claim text and displays honest loading, empty, error, and result states.
- [ ] `/methodology`, `/sources`, and `/limitations` agree with code and API behavior.
- [ ] `/alerts` contains no fake/live alert content and is excluded from sitemap.
- [ ] Privacy/terms/contact/corrections text reflect real channels, configuration, vendors, and retention.
- [ ] Sitemap, robots, canonical URLs, and per-route metadata are correct.
- [ ] Private screenshots/research remain ignored, absent from `git ls-files`, and absent from production bundle.
- [ ] Review mobile layout, keyboard navigation, screen-reader announcements, 200% zoom, contrast, and reduced motion.
- [ ] Production branch remains `main`; merge reviewed changes to `main` and verify the deployed source commit.
