# TruthRx project tracker

**Updated:** 2026-12-15

**Active goal:** Deliver a defensible, live TruthRx launch slice on `truthrx.tech`, with verified architecture, security/accessibility requirements, grounded financial assumptions, and application/demo materials.

**Execution mode:** Single agent, sequential commits. The app, domain, and application are tightly coupled; parallel agents would increase integration and claim-consistency risk.
**Current phase:** Launch slice is implemented, tested, and committed locally on the feature branch. No branch has been pushed and no deployment has been updated yet.

## Handoff first-read

For any resumed session or agent, read these files in order:

1. `AGENTS.md` — engineering and publication rules.
2. `README.md` — checked-in codebase and current behavior.
3. `docs/PROJECT_TRACKER.md` — this handoff and live task state.
4. `docs/PRD.md`, `docs/TECHNICAL_PRD.md`, `docs/ARCHITECTURE.md`, `docs/DESIGN.md`, `docs/WEBSITE_ARCHITECTURE.md`.
5. `docs/SECURITY_ACCESSIBILITY.md` and `docs/TEST_PLAN.md`.
6. `private/ASSUMPTIONS.md` and private research/GTM files. The `private/` directory is local-only and gitignored; do not commit it.

Check `git status`, current branch, latest commit, DNS, and Vercel's latest deployment before acting. Do not assume the deployment or domain state from this document is still current.

## Verified starting state

- Local working branch created from the privacy-safe published snapshot: `codex/truthrx-launch-slice`.
- Published baseline branch: `codex/privacy-safe-push`, commit `e332d85ce2a4c37a713ceba3c7d8372815512225`.
- `origin/main` also currently points to `e332d85`. The remote default ref `origin/HEAD` still points to `codex/privacy-safe-push`.
- Local `main` points to the older three-commit history beginning at `fbafa70`; it has no merge base with the privacy-safe remote history. Do not merge these unrelated histories or force-push. Preserve local `main` until the owner confirms its recovery, then align local `main` to the reviewed remote `main`.
- `codex/truthrx-launch-slice` is an isolated feature branch based on the published privacy-safe root. Intended flow: commit by tranche, push this branch for a Vercel preview, review a GitHub PR into `main`, then set GitHub's default branch and Vercel's Production Branch to `main`. No production-branch setting has been changed yet.
- Baseline Vercel project: `truthrx`, Vite framework, latest deployment `READY`, source branch `codex/privacy-safe-push`, source commit `e332d85ce2a4c37a713ceba3c7d8372815512225`.
- The launch-slice implementation is present on `codex/truthrx-launch-slice`: TruthRx landing/search UI, bounded Vercel endpoint, PubMed adapter, SEO metadata, and automated API/provider/UI tests. Local production build and automated checks pass; the branch has not yet been pushed or deployed.
- Local implementation commits: `4caec03` docs and handoff; `8bb386f` Bun lockfile standardization; `ebbed6f` PubMed endpoint; `869e329` baseline lint fixes; `06f9e03` TruthRx UI and metadata.
- The deployed HTML metadata still identifies “TruthRx - Health Oracle,” says claims are fact-checked against WHO and journals “in seconds,” credits Lovable, and points social metadata at Lovable. These are release-blocking copy defects.
- Vercel project aliases include `truthrx.vercel.app`; project SSO protection is enabled for aliases and configured to exempt custom domains.
- DNS lookup returned apex A record `216.198.79.1`. Vercel's project domain list did not yet include `truthrx.tech` when last inspected. Domain assignment, TLS, and public access remain unverified.
- No local `.vercel/project.json` is present. The connected Vercel tools confirm the current production deployment source branch; use those tools or the Vercel dashboard to change the Production Branch after GitHub `main` is ready.
- The user is setting up a `truthrx.tech` email alias and asked us to hold off on it as NCBI's developer contact. Do not invent a contact address or call NCBI until `NCBI_CONTACT_EMAIL` is supplied and configured server-side. The endpoint currently returns an explicit 503 without that setting.
- Bun is the canonical package manager because Vercel prioritizes the checked-in `bun.lock`. The stale npm lock and obsolete binary Bun lock have been removed; use `bun install --frozen-lockfile` for a clean install.

## Product scope for the launch slice

Build a real public-claim evidence search: submit a short public health claim; search PubMed through NCBI E-utilities; return dated, source-linked bibliographic records. No automated truth verdict, confidence score, generated medical conclusion, user accounts, persistence, monitoring, browser extension, video analysis, or patient-specific input.

This is a reversible launch-slice decision, not the final TruthRx platform strategy. The long-range venture thesis can remain ambitious: a trusted evidence and review layer for health claims, with a claim history, provenance, accountable review, and correction workflow. Validate the first user and buyer after the application deadline; do not imply market validation today.

## Work tranches and exit checks

### T0 — Design and guardrails (complete; docs commit pending)

- [x] Create active goal and choose mono-agent execution.
- [x] Confirm live deployment source commit and current app mismatch.
- [x] Draft launch-slice architecture and select a bounded real workflow.
- [x] Set OWASP ASVS 5.0.0 relevant Level 1 as the security verification baseline; do not claim certification.
- [x] Set WCAG 2.2 AA as the design/verification target; do not claim conformance before checks.
- [x] Create simulated-use test scenarios and release smoke-test plan.
- [ ] Finish private assumptions and bottom-up financial analysis with sourced inputs.
- [x] Commit this tranche separately from product code.

### T1 — Evidence-search implementation (local work present; verification pending)

- [x] Replace mock result arrays and fake alert ticker with real PubMed search results or explicit service errors.
- [x] Implement bounded same-origin `POST /api/evidence` Vercel function and schema validation.
- [ ] Include NCBI `tool` and approved developer contact; no placeholder email. Blocked on the user's pending alias.
- [x] Implement empty, loading, valid result, no-result, configuration, timeout, and upstream failure states.
- [x] Add and run automated tests for input, provider normalization, UI states, and failure paths; 16 tests pass.

### T2 — Product identity and disclosure (local work present; copy review pending)

- [x] Rebrand the UI to TruthRx using `docs/DESIGN.md`.
- [x] Remove “Health Oracle,” fake accuracy/confidence, unimplemented integrations, and live-alert claims.
- [x] Rewrite metadata and social tags; add truthful methodology, source, limitation, privacy, and contact/correction content.
- [x] Update `robots.txt` and sitemap only for routes that exist and are safe to index.
- [ ] Confirm the contact/corrections route is monitored before launch.

### T3 — Verification and public release (local checks complete; external release gates pending)

- [x] Run the requested automated checks: 16 tests pass, production build succeeds, client and API TypeScript checks pass, and lint exits successfully with seven existing Fast Refresh warnings in UI primitives.
- [ ] Run a real-provider test and production search after NCBI contact email is configured; no real NCBI calls have been made.
- [ ] Complete browser visual, keyboard, screen-reader, contrast, mobile, and reduced-motion checks.
- [ ] Review the slice against relevant ASVS controls and record exceptions.
- [ ] Merge reviewed feature work into GitHub `main`, set GitHub default branch and Vercel Production Branch to `main`, and verify the production source commit.
- [ ] Attach `truthrx.tech` to the existing TruthRx Vercel project; set registrar DNS only to the exact values Vercel provides.
- [ ] Verify HTTPS certificate, public access, build SHA, product flow, privacy text, and metadata on the custom domain.
- [ ] Produce a truthful short demo or deck; application data must match the deployed build and actual traction.

### T4 — Venture validation after the time-boxed application

- [ ] Conduct structured interviews with health fact-checkers, editors, public-health communicators, and student health communicators.
- [ ] Validate workflow frequency, current alternatives, decision owner, budget path, and correction responsibility.
- [ ] Build source-backed TAM/SAM/SOM and financial scenarios from countable reachable organizations and explicit pricing assumptions.
- [ ] Revise the product, architecture, brand, and GTM strategy only from the evidence collected.
- [ ] Plan persistence, auth, multi-review audit, model use, extra sources, and integrations only after the selected workflow is validated.

## Architecture and assurance references

- [Architecture](ARCHITECTURE.md) — launch slice system design and API contract.
- [Technical PRD](TECHNICAL_PRD.md) — product-level technical constraints and open decisions.
- [Security and accessibility](SECURITY_ACCESSIBILITY.md) — ASVS and WCAG targets.
- [Test plan](TEST_PLAN.md) — automated cases, simulated tasks, and production smoke test.
- [Website architecture](WEBSITE_ARCHITECTURE.md) — sitemap, SEO, policy content, privacy, and corrections.
- [Design system](DESIGN.md) — TruthRx visual identity and interaction direction.

## Commit and release discipline

Use small sequential commits with the repo-local GitHub `noreply` identity. Keep this feature branch away from production until the reviewed PR has been merged into `main` and Vercel's Production Branch is pointed to `main`:

1. `docs: define TruthRx launch slice and handoff workflow` — `4caec03`
2. `chore: standardize dependency installation on Bun` — `8bb386f`
3. `feat: add bounded PubMed evidence search endpoint` — `ebbed6f`
4. `chore: fix existing lint errors` — `869e329`
5. `feat: replace mock landing page with evidence search` — `06f9e03`
6. Add private market assumptions and application/deck materials in a later tranche; keep private inputs out of Git.

Never force-push `main`. Work on `codex/truthrx-launch-slice`; publish a branch or PR only after checking that ignored `private/` files are absent from the staged tree.

## Skills and sources applied

- Product/business analysis and market sizing: define the decision, use bottom-up inputs, separate source facts from assumptions, and test sensitivities.
- Codebase design: place a narrow testable interface around the evidence retrieval behavior.
- Frontend design: preserve a clear blue professional brand and inspect the production build at desktop/mobile sizes.
- Data validation: preserve inputs, formulas, source links, and evidence/assumption labels in any financial analysis.
- Pitch materials: use the Gamma creation workflow only for a new deck; do not revise a nonexistent deck.
- Official engineering references: [OWASP ASVS 5.0.0](https://asvs.owasp.org/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Vercel Node.js Functions](https://vercel.com/docs/functions/runtimes/node-js), [NCBI E-utilities](https://www.ncbi.nlm.nih.gov/books/NBK25499/).
