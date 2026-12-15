# TruthRx — project tracker and handoff

**Updated:** 2026-12-15  
**Sponsor:** Hassan Ismail (`@hassanismailtech`)  
**Active goal:** Build a credible live first slice of a much larger health-claim evidence infrastructure product, while validating its users, workflow, economics, and safety model.  
**Execution:** Sequential commits on `codex/*` branches; review and merge into GitHub `main`; Vercel Production must deploy from `main` only.

## Current state

- **Production:** Vercel project `truthrx`; deployment `dpl_AfkxryGwr7aXbBTGTUC4tCh9kKMj` is READY from GitHub `main`, merge commit [`bc46a9f`](https://github.com/hassanismailtech/TruthRx/commit/bc46a9f63b5002b3c6bfdb8e9f4f6e4d52a13514). Live at [https://www.truthrx.tech](https://www.truthrx.tech).
- **Release repair:** PR [#2](https://github.com/hassanismailtech/TruthRx/pull/2) merged into `main`. Direct-route preview and sitemap returned HTTP 200. Production `POST /api/evidence` now returns the expected `503 service_not_configured`, not the former Node ESM crash.
- **External dependency:** NCBI live search remains disabled until Hassan supplies a verified `@truthrx.tech` contact address for `NCBI_CONTACT_EMAIL`. Do not invent an email or send NCBI requests without it.
- **Local work:** current branch `codex/truthrx-main-launch-status`, based on `origin/main`; public product/architecture docs are being updated to make the wider product thesis explicit. Private research and screenshots remain in ignored `private/`.
- **Checks on the merged build:** `npm run build`, `npm test -- --run` (16 tests), TypeScript client check, and `npm run lint` passed; lint retains seven existing Fast Refresh warnings. Manual accessibility and browser review remains open.

## Product thesis and present boundary

TruthRx's long-term thesis is evidence infrastructure for public-health claims: preserve exact claim wording and provenance; connect it to dated, inspectable evidence from replaceable source adapters; support accountable human assessment, disagreement, corrections, and updates; and expose that workflow through a web product plus future API/MCP and user-controlled browser/social surfaces.

The hypothesized durable layer is the health-specific provenance and review model above retrieval providers—not a general-purpose crawler or search engine. That differentiation, initial customer, frequency, urgency, budget, willingness to pay, and market size are **unvalidated**. Candidate users include health communicators, fact-checkers, newsroom editors, NGOs, and public-health teams; there are no known interview contacts or validated buyers yet.

**Available now:** public claim text can be sent to the bounded PubMed search endpoint; the endpoint validates input and returns source-linked bibliographic candidates when NCBI contact configuration is present. On Production, live upstream requests are deliberately disabled until that verified contact is configured. The app makes no truth verdict, study-quality assessment, medical recommendation, or persistent claim history.

**Planned or under exploration:** source adapters beyond PubMed; durable claim/evidence history; human review and corrections; documented API and MCP tools; organization workflows; user-controlled browser/social intake; multilingual coverage; monitoring/alerts. These must not be described as shipped or validated. See [PRD](PRD.md), [technical PRD](TECHNICAL_PRD.md), and [architecture](ARCHITECTURE.md).

## Current delivery batch

### 1. Production release — complete

- [x] Repair production Node ESM import resolution.
- [x] Merge PR #2 into `main` using a merge commit; do not deploy a feature branch to Production.
- [x] Confirm Vercel Production deployment is READY from commit `bc46a9f` on `main`.
- [x] Confirm `https://www.truthrx.tech` responds and the API fails closed with `503 service_not_configured` until the email dependency is ready.
- [x] Keep all private research and screenshot references outside the public Git history.

### 2. Product narrative, architecture, and site — in progress

- [x] Correct public product/technical docs so the PubMed slice is clearly distinguished from the platform thesis.
- [ ] Ship a richer, evidence-led public story with a deliberate visual system, full navigation, and useful platform/integrations/team pages.
- [ ] Keep `Available now`, `Planned`, and `Under exploration` distinct in every public capability claim.
- [x] Generate route-specific title, description, canonical, social, and robots metadata in each static route document at build time.
- [ ] Review new pages at desktop, tablet, and mobile widths; keyboard and reduced-motion behavior.
- [ ] Merge the website tranche to `main`; verify the resulting Production commit and custom-domain pages.

### 3. Product validation and full-system design — next

- [ ] Recruit and interview health communicators, fact-checkers, editors, NGO/public-health teams about a recent claim-review workflow; do not treat this as done until interviews occur.
- [ ] Compare candidate workflows and identify user, buyer, operator, trigger, current workaround, failure cost, source needs, correction owner, budget path, and falsification criteria.
- [ ] Write a private evidence register and bottom-up market/economics model with sourced counts, pricing hypotheses, sensitivity, cost assumptions, and refresh triggers. No TAM, ARR, or valuation claims until inputs are defensible.
- [ ] Finalize the system-level technical PRD and architecture against the selected workflow: claim/evidence/review state model, provider adapters, API/MCP permissions and schema, data lifecycle, model evaluation, source rights, observability, abuse controls, localization, performance, cost, and recovery.
- [ ] Build synthetic end-to-end scenarios and source-grounded evaluation cases before adding models, persistence, organization tenancy, extensions, or additional sources.

## Executive-team skill work and evidence outputs

The local `startup-executive-team` skill was applied to this work; the skill file itself remains in the founder's local skills folder and is not copied into the public repository. Its concrete outputs are tracked here:

- **Coordinator / strategy:** restore the ambition of health-claim evidence infrastructure while keeping the health wedge, customer validation, and current slice distinct. See [PRD](PRD.md), [technical PRD](TECHNICAL_PRD.md), and [architecture](ARCHITECTURE.md).
- **Product + design:** public route map, capability-state rules, visual system, and implemented platform/integration/team pages. See [design system](DESIGN.md) and [website architecture](WEBSITE_ARCHITECTURE.md).
- **Market + finance:** private, source-linked desk research and a bottom-up model-input ledger at `private/STRATEGY_RESEARCH_2026-12.md`, linked from `private/FINANCIAL_AND_MARKET.md`. These are ignored by Git. The current evidence does not support a defensible TAM/SAM/SOM or revenue forecast; the prior arbitrary account-count/contract-value examples are not investor projections.
- **Independent AI research pass:** one scoped AI research contributor reviewed primary sources and the existing private financial notes. It found WHO's Africa Misinformation Portal already covers an overlapping public-health response workflow for approved staff/partners, so TruthRx must not position as a generic AI fact-checker or imply displacement. The contributor is not a human adviser and no interviews were completed.
- **Engineering:** separate static metadata is generated for direct routes; new marketing routes are clearly distinguished from deployed integrations. The product still has only a PubMed adapter, and its contact configuration is pending.

Primary-source context in the private brief: [WHO Africa Infodemic Response Alliance](https://www.afro.who.int/aira), [WHO Africa Misinformation Portal](https://www.afro.who.int/aira/amp), [WHO infodemic topic](https://www.who.int/health-topics/infodemic), and the SEC's [2026 alleged social-platform investment-fraud cases](https://www.sec.gov/newsroom/press-releases/2026-95-sec-charges-multiple-entities-fraud-schemes-totaling-least-15-million-used-whatsapp-other-platforms). These sources provide context, not TruthRx market size, Nigerian demand, or revenue evidence.

## Decisions and constraints

- Production deploys only from GitHub/Vercel `main`; use review PRs and merge, never promote Preview to Production.
- NCBI contact email is intentionally unset pending Hassan's domain email setup.
- Public copy must separate retrieval from judgment and must not claim WHO/CDC/social/news integrations, AI verification, truth scores, accuracy, partners, traction, or customers without evidence.
- Never collect private WhatsApp/group content or patient-specific information in the current product.
- Use external-source research for unstable market, technical, legal, and safety claims. Record claim, source, date, geography, basis, and limitation.
- Keep market research, financials, interview notes, application material, legal advice, screenshots, and security findings in ignored `private/` or an approved private workspace.

## Handoff procedure

1. Read this tracker, then `docs/PRD.md`, `docs/TECHNICAL_PRD.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN.md`, `docs/WEBSITE_ARCHITECTURE.md`, and `docs/SECURITY_ACCESSIBILITY.md`.
2. Check `git status`, branch, `origin/main`, GitHub PRs, Vercel Production branch/deployment, and current domain behavior before changing anything.
3. Continue on `codex/truthrx-main-launch-status` for the current doc/site tranche; do not use the legacy local `main` ref, which predates the GitHub repository history and has no shared merge base.
4. Work in reviewable commits. Before pushing, inspect staged paths and verify `private/` is not staged. Open a PR against `main`; only merge after preview and required checks pass.
5. After merge, verify Production source SHA and live custom-domain route behavior, then update this tracker.

## Verification commands

```powershell
npm run build
npm test -- --run
node node_modules/typescript/bin/tsc -p tsconfig.app.json --noEmit
npm run lint
git diff --check
```

These checks demonstrate build/test/lint behavior only; they do not establish accessibility conformance, product-market fit, clinical validity, or production-ready multi-source infrastructure.
