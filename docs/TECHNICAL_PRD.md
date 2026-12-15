# TruthRx technical product requirements

**Status:** Approved for the bounded launch slice only; full-platform requirements remain draft
**Version:** 0.2
**Owner:** TruthRx

## 1. Purpose

Define the engineering requirements for a future TruthRx product. The owner has authorized implementation only of the bounded launch slice in [ARCHITECTURE.md](ARCHITECTURE.md): public claim text to PubMed search results with source metadata, no automated verdict, and no persistence. The customer segment and long-term workflow remain unvalidated; all work beyond this slice is still gated on discovery and a separate architecture decision.

## 2. Current implementation baseline

The repository contains a React 18 and TypeScript frontend built with Vite and a Vercel Node.js Function at `POST /api/evidence`. The function validates a short public claim, calls NCBI E-utilities using server-side `NCBI_CONTACT_EMAIL`, and returns up to six normalized PubMed records. The current implementation has no database, accounts, saved history, analytics, model provider, verdict engine, or medical advice workflow. Until the contact email is configured in the server environment, the endpoint returns a configuration error without contacting NCBI.

## 3. Product boundary to validate

The first product may be an organizational evidence-review workflow, a public claim explainer, or a community signal-and-response workflow. Select one based on observed user work and a reachable pilot owner before finalizing system boundaries.

If evidence review is selected, the conceptual path is:

```text
Web client
  -> application API
      -> claim intake and normalization
      -> permitted source and prior-check adapters
      -> optional model-provider adapter
      -> output schema and citation validation
      -> persistence and review audit trail
  -> reviewer-controlled evidence packet
```

This is a candidate architecture, not an approved implementation design. Provider, hosting, storage, and source access choices remain open.

## 4. Candidate data concepts

Validate these concepts with users and a domain reviewer before finalizing a schema:

- **Claim:** exact submitted wording, source URL if public, language, context, and intake time.
- **Evidence source:** publisher, title, stable URL, publication/update date, retrieval time, and access/rights notes.
- **Evidence item:** cited excerpt or relevant passage, relation to the claim, limitations, and retrieval provenance.
- **Assessment:** reviewer-written interpretation, status, scope, and evidence cutoff date.
- **Review event:** author, reviewer, timestamp, changes, approval, correction, or reopening.

Do not store private messages, patient details, or personal data unless a validated use case requires it and a reviewed data-handling plan permits it.

## 5. Functional requirements for the selected MVP

Final requirements depend on discovery. Any selected workflow must:

1. Preserve the original claim separately from normalized text, translation, and generated content.
2. Show source identity, dates, URL, relevant excerpt, and retrieval time for each evidence item.
3. Keep retrieved evidence distinct from generated suggestions and human judgments.
4. Represent disagreement, stale sources, missing evidence, and “insufficient evidence” without forcing a binary verdict.
5. Require accountable human approval before publishing a health assessment.
6. Support corrections and preserve an audit trail for published assessments.
7. Make the correction/contact route clear to readers.

## 6. AI and retrieval constraints

- Model use is optional and must be justified by a measured user task.
- Keep model and search credentials server-side; do not ship secrets to browser bundles.
- Treat model outputs as untrusted suggestions. Validate them against versioned schemas and validate citations against retrieved source records.
- Do not fabricate citations, quote unsupported source text, or turn retrieval ranking into a claim truth score.
- Define evaluation cases, reviewer criteria, failure thresholds, and monitoring before relying on automated claim matching or summaries.
- Record model/provider and prompt/version metadata when required for reproducibility, subject to privacy and retention limits.
- Decide data retention, region, vendor processing, and deletion behavior before selecting providers.

## 7. Security, privacy, and reliability requirements

- Minimize collection and retention of personal data.
- Define access controls and audit logging if users, organizations, or private claim records are introduced.
- Validate untrusted URLs and content; defend against injection, unsafe file handling, and server-side request forgery if URL retrieval is implemented.
- Respect source copyrights, licenses, platform terms, and access restrictions.
- Avoid logging claim content or user identifiers unless required and documented.
- Provide backup, deletion, incident response, and service recovery requirements before production data is stored.
- Publish privacy and terms content only after it matches actual processing and receives appropriate review.

## 8. Deployment boundary

The current TruthRx project is hosted on Vercel and uses a Vercel Node.js Function for the bounded PubMed search. `truthrx.vercel.app` is the known project alias. The custom domain `truthrx.tech`, production TLS, public access, and configured server environment must each be verified before describing them as live. Do not place long-running or sensitive jobs in a client-only flow.

## 9. Decisions required before implementation

- First user, buyer, and workflow.
- Public product versus authenticated team workspace boundary.
- Supported claim categories, languages, geographies, and excluded use cases.
- Source providers, permissions, freshness policy, and fallback behavior.
- Whether AI is needed, which tasks it may perform, and the evaluation plan.
- Data model, persistence, identity, access control, retention, deletion, and audit needs.
- API shape, hosting responsibilities, monitoring, backup, and incident handling.
- Publication, review, correction, and escalation ownership.
- Measurable acceptance criteria for the first user workflow.

## 10. Engineering gate

The architecture and this technical PRD are approved for the launch slice only. Implement to those constraints and the acceptance cases in [TEST_PLAN.md](TEST_PLAN.md). Substantial work on additional user workflows, model integration, persistence, accounts, organization tenancy, monitoring, browser/video extensions, or a broader health assessment platform starts only after the product PRD and a full-system architecture are reviewed and marked final by the owner.
