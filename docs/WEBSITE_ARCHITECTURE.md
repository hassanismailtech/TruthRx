# TruthRx website architecture and content requirements

**Status:** Draft; confirm after selecting the product wedge  
**Version:** 0.1

This document defines a first-pass public information architecture and release requirements. It does not claim that the listed pages or services are implemented.

## 1. Proposed public sitemap

| Route | Purpose | Publication condition |
|---|---|---|
| `/` | Explain TruthRx, the audience served, the workflow, and the primary next step | Use only claims supported by the finalized product definition |
| `/methodology` | Explain evidence review, source handling, dates, reviewer roles, and uncertainty states | Publish after the method is operational and reviewable |
| `/sources` | Describe source selection, access limits, and attribution | Publish after source policy and permissions are decided |
| `/limitations` | State what the product cannot conclude or safely handle | Publish before any public claim workflow |
| `/corrections` | Explain how to challenge or correct a published record | Publish only with an owner and monitored channel |
| `/privacy` | Describe collected data, use, retention, processors, cookies, and rights requests | Legal/privacy review; must match actual system behavior |
| `/terms` | Define service boundaries, permitted use, content rights, and disclaimers | Legal review; must match actual product and jurisdiction |
| `/accessibility` | State accessibility contact and known conformance status | Publish after review; do not claim certification without evidence |
| `/contact` | Provide a monitored general contact route | Publish only after the route is tested and an owner is assigned |
| `/for-organizations` | Explain an organizational workflow and pilot request | Add only if discovery confirms this audience and offer |
| `/claims/{slug}` | A public, reviewable claim record | Add only if a public claim product is selected and each record passes human review |

Do not add login, dashboards, browser extensions, video analysis, monitoring, or public claim pages to the navigation until they are selected, implemented, and safe to use.

## 2. Navigation and page relationships

For the first public site, keep the header limited to the home page, methodology, sources, limitations, and a single primary action. Put privacy, terms, accessibility, corrections, and contact links in the footer. If a team product is validated, add a focused organization page and a separate authenticated workspace rather than mixing workspace controls into the marketing site.

The public page hierarchy should answer, in order:

1. What problem and audience does the product address?
2. What does it do today?
3. How are evidence and review handled?
4. What can it not determine?
5. How can a visitor contact the team or request a correction?

## 3. Search and discovery requirements

- Serve meaningful page content in crawlable HTML; do not make search engines depend on client-only rendering for core page text.
- Give every indexable route a unique title, description, canonical URL, and social preview metadata.
- Generate `sitemap.xml` only from approved, public, canonical routes and public records.
- Keep `robots.txt` accurate for the deployed environment. Do not rely on `robots.txt` to protect private data.
- Exclude account pages, drafts, search queries, user-submitted text, private claim records, and error routes from indexing and sitemaps.
- Do not generate thin pages for every claim, keyword, or location. A public record must contain original review work, traceable evidence, date, limitations, and an accountable reviewer.
- Use structured data only when it accurately describes the visible content. Do not add medical ratings, review stars, or health-result schema to imply clinical validation.
- Use descriptive image alternatives, semantic headings, descriptive link text, and fast-loading assets.
- Add localized URLs and `hreflang` only when translations are maintained and reviewed, not machine-generated placeholders.
- Treat SEO as discoverability for useful, trustworthy material; do not promise rankings or use sensational health claims for traffic.

## 4. Claims and health-content rules

Every product or marketing claim must be accurate, attributable where appropriate, and limited to functionality that exists. Show dates and scope for evidence. Distinguish a source's conclusion from TruthRx's reviewer interpretation. Make “unknown” and conflicting evidence visible.

Never:

- claim the system diagnoses, treats, prevents, or gives personalized medical advice;
- state that a claim is definitively true or false when evidence is limited, mixed, or context-specific;
- publish model-generated health conclusions without an accountable human reviewer;
- publish fabricated accuracy, coverage, time-saving, adoption, customer, or impact numbers;
- imply partnership, endorsement, certification, or access to private data without documented authorization;
- present a search rank, model confidence, or source count as proof that a claim is true.

## 5. Public policy pages and internal review material

The **website** may publish methodology, sources, limitations, correction instructions, privacy notice, terms, accessibility information, and contact details. These are public-facing commitments and must describe actual behavior.

The following should remain **private** unless explicitly approved for publication: interview notes, contact lists, outreach drafts, unpublished claims, customer research, vendor assessments, security details, legal advice, incident records, and draft risk reviews. Store these under the ignored `private/` directory, never in public route content or the tracked `docs/` folder by default.

Keep the approved public specifications in `docs/`. Do not place a lawyer's advice or confidential partner information in public documentation.

## 6. Privacy and contact requirements

- Do not add analytics, ad pixels, cookies, account tracking, or third-party chat until there is an approved purpose, disclosure, retention rule, and consent approach where required.
- A privacy notice must identify the data collected, purposes, retention, processors (including AI providers), cross-border transfers where relevant, user choices, and a functioning privacy contact.
- A contact or correction form must collect only the fields needed for its stated purpose, explain how the submission is handled, and avoid requesting medical or patient details.
- Publish only a real contact address or form that is monitored. Do not publish a personal email, phone number, or placeholder as though it were an active support channel.
- Set ownership, response expectations, escalation, and deletion procedures before opening a public submission route.

## 7. Release checks

Before publishing a public website, confirm that:

- each route matches the product actually available;
- visible claims and evidence have been reviewed and dated;
- privacy, terms, contact, and correction content match system behavior and have appropriate review;
- crawlable pages, canonical links, sitemap, robots rules, and metadata are correct for production;
- private data and draft routes are not exposed through HTML, APIs, source maps, or indexing;
- mobile layout, keyboard operation, screen-reader labels, contrast, and reduced-motion behavior are checked;
- the deployed domain, analytics, forms, and processors are the intended TruthRx services.
