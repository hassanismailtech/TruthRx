# TruthRx — product requirements draft

**Version:** 0.3
**Status:** Product direction draft; buyer and initial customer workflow remain unvalidated
**Updated:** 2026-12-15
**Working product name:** TruthRx

## 1. Product summary

TruthRx's long-term product thesis is evidence infrastructure for public health claims: a traceable layer that connects the original claim, source records, context, human assessments, corrections, and later updates. The intended path is to help health communicators investigate a claim, then support repeatable review and publication workflows for newsrooms, fact-checkers, NGOs, and public-health teams. APIs, MCP tools, browser and social workflows, and additional source adapters are potential delivery surfaces in that thesis; each requires product, safety, access, and customer validation before implementation.

The current implementation slice lets a visitor search Crossref metadata (with Europe PMC fallback) for a public health claim, extract selectable text from a bounded PDF locally, and optionally request candidate claims from a selected passage through Vercel AI Gateway once configured. This slice is not the product definition or a validated buyer proposition. No market, adoption, or willingness-to-pay claim is established yet.

TruthRx must distinguish evidence retrieval from judgment. It is not a diagnostic service, a substitute for a clinician, or an autonomous authority on truth.

## 2. Problem hypothesis

People who review or respond to health claims may spend time locating earlier checks, finding reliable sources, preserving local context, and preparing a reviewable explanation. This problem and its buyer, frequency, urgency, and willingness to pay remain unvalidated.

## 3. Goals

- Make evidence for a health-claim assessment easy to inspect and challenge.
- Preserve source dates, original wording, geography, language, and reviewer changes.
- Reduce avoidable research and review effort if a repeated workflow is confirmed.
- Learn which user group has the clearest unmet need and a credible path to adoption.
- Build trust through traceability, uncertainty, corrections, and human accountability.

## 4. Current slice and release boundaries

The current slice includes public claim search, bounded Crossref search with Europe PMC fallback, local PDF text extraction, visitor-selected passage reuse, and optional AI-generated candidate claims. It deliberately excludes truth verdicts, saved history, private social intake, remote URL fetching, and automated medical conclusions. Product and buyer discovery remains open.



- Diagnosing users or providing personalized medical advice.
- Recommending medication, dosage, or treatment.
- Unsupported numeric confidence or “truth” scores.
- Publishing a verdict without an accountable human reviewer.
- Monitoring private WhatsApp messages, private social accounts, or closed groups.
- Universal fact-checking across every topic and platform.
- Automated truth, credibility, plagiarism, or speaker-authenticity judgments.
- A live outbreak-alert dashboard without maintained sources, update ownership, and a defined public-health use case.

These boundaries describe the current release. They do not remove APIs, MCP integrations, browser/social workflows, or multiple evidence sources from the long-term product thesis. Those surfaces must be designed as safe, testable workflows and prioritized through customer discovery rather than implied by marketing or rushed into the current prototype.

## 5. Users and jobs to validate

Candidate groups:

- People who work in fact-checking and claim review.
- Newsroom or health editors.
- Public-health communications and community-engagement practitioners.
- Members of the public seeking help understanding a health claim.

Do not assume one group is the buyer. Interview each group about a recent real workflow before selecting a product segment.

## 6. Candidate workflow hypothesis

For an organizational evidence-review workflow:

1. A reviewer submits exact claim text and, optionally, a public URL.
2. The system preserves original wording, URL, language, place, submission date, and reviewer.
3. The system searches existing fact-checks and permitted sources and may suggest claim segments.
4. It presents evidence cards with source title, publisher, date, URL, relevant excerpt, and limitations.
5. The reviewer marks items as supporting, contradicting, contextual, or not relevant.
6. The reviewer drafts an assessment: **supported**, **contradicted**, **mixed**, or **insufficient evidence**.
7. A second reviewer can comment or approve.
8. The team shares an evidence packet with citations, limitations, reviewer, date, and correction route.

This workflow is a testable option, not a final product choice.

## 7. Evidence and AI requirements

- AI may help find prior checks, break a post into candidate claims, retrieve sources, and draft a source-grounded summary.
- Retrieval results are evidence candidates, not truth determinations.
- Every externally shared factual statement must link to inspectable evidence or be labeled as reviewer commentary.
- Preserve original text separately from translations, normalizations, and generated summaries.
- Validate model output against a versioned schema; reject incomplete or invalid records.
- Show source publication/update date and retrieval date; mark unavailable or stale material.
- Represent conflicting evidence and unknowns explicitly.
- Require human review before publishing any health assessment.
- Keep model-provider integration behind a server-side interface; never expose API credentials to browser code.
- Before selecting providers, define privacy, retention, region, cost, and source-access requirements.
- Build a small expert-reviewed evaluation set before relying on automated claim matching or summarization.

## 8. Review, correction, and safety

- Record reviewer, time, status, edits, and approvals for shared assessments.
- Allow a record to be corrected or reopened when evidence changes.
- Provide a route for affected people or organizations to request correction.
- Do not produce personalized health instructions, treatment recommendations, or emergency triage.
- Minimize personal data and avoid collecting private messages or unnecessary identities.
- Respect source licenses, platform terms, copyright, and applicable privacy requirements.
- Do not imply endorsement by WHO, Africa CDC, Nigeria Health Watch, a journal, or another source.

## 9. MVP options

Select one after interviews:

**A. Team evidence-review workbench**
Claim intake, prior-check search, evidence cards, reviewer notes/decisions, second review, and a shareable evidence packet.

**B. Public claim explainer**
A simple landing/search page that explains a submitted public claim with visible citations, limitations, and a clear “insufficient evidence” state.

**C. Community signal and response workflow**
A permitted way for a health organization to receive public claim reports, triage them, assign reviewers, and prepare responses.

Do not combine all three until a shared user, workflow, and buyer are demonstrated. Preserve the larger infrastructure thesis while validating the first workflow; narrowing the first release does not mean narrowing the company's ambition.

## 10. Success measures

Baseline these in discovery and a pilot before setting targets:

- Time from intake to a reviewable evidence packet.
- Share of evidence links reviewers judge relevant and accurately represented.
- Reviewer correction rate for claim matching and summaries.
- False matches, stale sources, missing citations, and unresolved conflicts.
- Repeat use by the same person or team.
- Whether the responsible user can identify a buyer, budget, and adoption path.

## 11. Design direction

- Use TruthRx's own design system: clear, professional, blue-led, restrained, and evidence-first.
- Make the page explain what TruthRx does, what evidence it uses, and the limits of its assessments before inviting a user to submit a claim.
- Use accessible contrast, responsive layouts, clear source links, and visible uncertainty states.
- If discovery selects an organizational workflow, separate the public marketing page from the reviewer workspace.
- The visual tokens, typography, layout, and component guidance are specified in [DESIGN.md](DESIGN.md).

## 12. Product evolution and integration surfaces

The following are roadmap hypotheses, not shipped features or commitments:

1. **Evidence discovery:** connect permitted biomedical, public-health, and prior fact-check sources through replaceable adapters; expose source, date, retrieval time, context, and access limitations.
2. **Claim records:** preserve exact public wording and its provenance, then connect evidence items and later updates without collapsing disagreement into a score.
3. **Human review:** support accountable reviewer notes, decisions, second review, corrections, and shareable evidence packets if teams confirm that workflow.
4. **Integration surface:** evaluate a documented API and MCP tools for source-backed evidence retrieval, followed by browser or social intake where platform terms, privacy, and user control permit.
5. **Operations:** consider alerts, multilingual workflows, and organization-level coordination only when a specific operator, update cadence, support model, and public benefit are established.
6. **Cross-domain question:** a domain-neutral provenance core may later support other consequential public claims, including finance, but TruthRx is health-first today. Finance requires separate source authorities, evidence standards, buyer research, safety rules, expert review, and a brand decision before it becomes a product commitment.

The integration concept is not to replace general web search, crawling, or search infrastructure. TruthRx's proposed layer is the health-claim-specific provenance and review model above interchangeable retrieval providers. This differentiation is a hypothesis to validate, not a moat claim.

## 13. Hosting and deployment

The current application is deployed on the existing Vercel project at `https://www.truthrx.tech`, connected to this repository. Production deployment must originate from GitHub `main`; `codex/*` branches are for review and Preview only. The NCBI developer-contact environment variable remains unset pending the founder's verified domain email alias, so the endpoint returns `503 service_not_configured` until configured.

## 14. Release gates

**Discovery:** repeated workflow, reachable users, real examples, and an identified adoption path.

**Safety:** supported claim categories, prohibited outputs, reviewer responsibilities, freshness, corrections, and escalation.

**Architecture:** data sensitivity, source access, provider requirements, cost, and hosting boundaries reviewed.

**Build:** implement only the smallest product option that tests repeat use and value.

**Release:** verify the production build, content, safety states, privacy notices, and deployment target before publishing.

The current technical and website requirements are documented in [TECHNICAL_PRD.md](TECHNICAL_PRD.md) and [WEBSITE_ARCHITECTURE.md](WEBSITE_ARCHITECTURE.md). They remain drafts until their open decisions are resolved.
