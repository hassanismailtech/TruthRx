# TruthRx — project tracker and handoff

**Updated:** 2026-12-15
**Sponsor:** Hassan Ismail (`@hassanismailtech`)
**Active goal:** Build a credible live first slice of a much larger health-claim evidence infrastructure product, while validating its users, workflow, economics, and safety model.
**Execution:** GitHub `main` is the Vercel Production source of truth. Keep commits reviewable; Preview can be used for visual checks, but Production releases must come from `main`.

## Current state

- **Current Production:** the product code in `58abfb0` (`feat: strengthen TruthRx evidence trail story`) is live at [https://www.truthrx.tech](https://www.truthrx.tech). Vercel Production deploys from GitHub `main`; check Vercel for the latest deployment SHA and status. The prior pre-design baseline was `38a447d`, deployment `dpl_81zVcM1vZEx6hmAPEhRwg1G6m61c`.
- **Active branch:** `main`, aligned to `origin/main` at the start of this tranche. Vercel Production is configured to deploy from `main`; do not switch the production branch to a `codex/*` branch.
- **Current product contract:** public claim intake, Crossref search with Europe PMC fallback, local-only PDF text extraction, visitor-selected passage reuse, and optional AI candidate claims through Vercel AI Gateway. No verdict, saved history, or document upload.
- **Gateway configuration:** the Vercel project has no environment variables configured. AI remains disabled until Hassan adds `AI_GATEWAY_API_KEY` in Vercel; no provider call is made in its absence. Crossref search does not need the pending domain email.
- **Private research:** strategy, market, finance, interview, and screenshot notes remain in ignored `private/`; the skill playbooks remain in the local skills directory and are not copied into Git.
- **Release checks:** PR #4 Vercel Preview passed; live Preview and Production claim requests each returned eight Crossref records. Production homepage returned HTTP 200. AI suggestions returned `ai_not_configured` and confirmed no excerpt was sent. Local synthetic PDF extraction, production build, TypeScript, 15 tests, and lint completed; lint has seven existing Fast Refresh warnings and no errors.

## Product thesis and present boundary

TruthRx's long-term thesis is evidence infrastructure for public-health claims: preserve exact claim wording and provenance; connect it to dated, inspectable evidence from replaceable source adapters; support accountable human assessment, disagreement, corrections, and updates; and expose that workflow through a web product plus future API/MCP and user-controlled browser/social surfaces.

The hypothesized durable layer is the health-specific provenance and review model above retrieval providers—not a general-purpose crawler or search engine. That differentiation, initial customer, frequency, urgency, budget, willingness to pay, and market size are **unvalidated**. Candidate users include health communicators, fact-checkers, newsroom editors, NGOs, and public-health teams; there are no known interview contacts or validated buyers yet.

**Available in Production:** public claim search through Crossref with Europe PMC fallback; local extraction of selectable text from a bounded PDF; copy a selected passage into claim search; optional AI claim suggestions from a selected excerpt when a Vercel AI Gateway key is configured. No truth verdict, study-quality assessment, medical recommendation, PDF upload, or persistent claim history.

**Planned or under exploration:** additional evidence adapters; durable claim/evidence history; human review and corrections; documented API and MCP tools; organization workflows; user-controlled browser/social intake; multilingual coverage; monitoring/alerts; validated applications beyond health. These must not be described as shipped or validated. See [PRD](PRD.md), [technical PRD](TECHNICAL_PRD.md), and [architecture](ARCHITECTURE.md).

## Current delivery batch

### 1. Production release — complete

- [x] Repair production Node ESM import resolution.
- [x] Merge PR #3 into `main` using a merge commit; do not deploy a feature branch to Production.
- [x] Merge PR #4 into `main` as `38a447d`; Vercel Production deployment `dpl_81zVcM1vZEx6hmAPEhRwg1G6m61c` is READY from `main`.
- [x] Confirm `https://www.truthrx.tech` returns HTTP 200 and the production claim API returns live Crossref bibliographic records.
- [x] Confirm the AI endpoint fails closed without a Gateway key and tells the visitor that selected text was not sent.
- [x] Keep all private research and screenshot references outside the public Git history.

### 2. Product narrative, architecture, and site — in progress

- [x] Update the current product contract and public pages to scholarly metadata search, local PDF intake, and optional Gateway claim suggestions; retain the wider platform thesis.
- [x] Ship the current multi-page story, shared site structure, and platform/integrations/team routes.
- [x] Apply the first visual and copy tranche: more intentional warm/cool color chapters; larger human-centered headline; a TruthRx-specific claim-to-source product illustration; fuller Solutions/Resources navigation; and explicit Find/Review/Connect capability states.
- [x] Expand `DESIGN.md` with the implemented palette proportions, route navigation, product-visual rules, homepage sections, and precise Crossref/Europe PMC scope.
- [x] Use `design-taste-frontend`, `startup-executive-team`, and `technical-product-team` guidance; independent design and positioning critiques confirmed the gap between design spec and implementation and supplied the messaging hierarchy.
- [x] Local mobile visual review of the homepage and mobile menu; menu closes on Escape. Desktop menu and complete-page responsive review remain open.
- [x] Review the Production homepage at desktop width and open the Platform dropdown; confirm the new copy, evidence-trail visual, route links, color chapters, and CTA are present on `truthrx.tech`.
- [x] Push commit `58abfb0` to `main`; Vercel Production deployment for that exact Git SHA is READY and the custom-domain homepage renders the updated page.
- [x] Keep `Available now`, `Planned`, and `Under exploration` distinct in current product and integration copy.
- [x] Generate route-specific title, description, canonical, social, and robots metadata in each static route document at build time.
- [ ] Review new pages at desktop, tablet, and mobile widths; keyboard and reduced-motion behavior.
- [x] Merge the functional claim-workflow tranche to `main`; verify production API and custom-domain homepage.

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
- **Engineering:** separate static metadata is generated for direct routes; new marketing routes are clearly distinguished from deployed integrations. The functional tranche adds Crossref search with Europe PMC fallback, local PDF extraction, and optional Gateway-powered claim suggestions. PR #4 Preview and Production source checks passed. Full manual accessibility review and the broader product/brand redesign remain open.

Primary-source context in the private brief: [WHO Africa Infodemic Response Alliance](https://www.afro.who.int/aira), [WHO Africa Misinformation Portal](https://www.afro.who.int/aira/amp), [WHO infodemic topic](https://www.who.int/health-topics/infodemic), and the SEC's [2026 alleged social-platform investment-fraud cases](https://www.sec.gov/newsroom/press-releases/2026-95-sec-charges-multiple-entities-fraud-schemes-totaling-least-15-million-used-whatsapp-other-platforms). These sources provide context, not TruthRx market size, Nigerian demand, or revenue evidence.

## Decisions and constraints

- Production deploys only from GitHub/Vercel `main`; use review PRs and merge, never promote Preview to Production.
- Vercel AI Gateway key remains unset pending founder configuration; do not add credentials to Git or expose them to the browser.
- Public copy must separate retrieval from judgment and must not claim WHO/CDC/social/news integrations, AI verification, truth scores, accuracy, partners, traction, or customers without evidence.
- Never collect private WhatsApp/group content or patient-specific information in the current product.
- Use external-source research for unstable market, technical, legal, and safety claims. Record claim, source, date, geography, basis, and limitation.
- Keep market research, financials, interview notes, application material, legal advice, screenshots, and security findings in ignored `private/` or an approved private workspace.

## Handoff procedure

1. Read this tracker, then `docs/PRD.md`, `docs/TECHNICAL_PRD.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN.md`, `docs/WEBSITE_ARCHITECTURE.md`, and `docs/SECURITY_ACCESSIBILITY.md`.
2. Check `git status`, branch, `origin/main`, GitHub PRs, Vercel Production branch/deployment, and current domain behavior before changing anything.
3. Start from the latest `origin/main`. Keep Vercel Production pointed at `main`; do not deploy a feature branch as Production.
4. Work in reviewable commits. Before pushing, inspect staged paths and verify `private/` and `.taste-skill/` are not staged. Use a Preview to inspect larger changes, then merge to or commit on `main` according to the sponsor's current release direction.
5. After the `main` update, verify Production source SHA and live custom-domain route behavior, then update this tracker.

## Verification commands

```powershell
bun run build
bun run test
bun run lint
git diff --check
```

These checks demonstrate build/test/lint behavior only; they do not establish accessibility conformance, product-market fit, clinical validity, or production-ready multi-source infrastructure.
