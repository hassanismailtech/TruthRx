# TruthRx technical product requirements

**Status:** Approved implementation contract for the public health-claim intake slice; full platform architecture remains a discovery draft
**Version:** 0.3
**Owner:** TruthRx

## 1. Product contract

TruthRx is building evidence infrastructure that keeps public claims, source records, human assessments, and corrections connected. Health is the first domain. Future API, MCP, browser, social, newsroom, public-health, and other-domain integrations remain part of the platform thesis, not capabilities claimed as shipped.

The current release is a working evidence-intake flow. A visitor can submit a short public health claim, search scholarly metadata through Crossref (with Europe PMC fallback), and inspect bibliographic records and original links. A visitor can also read a text PDF in their browser, select a passage, and use it as the claim. An optional AI Gateway action may suggest candidate claims from only the selected passage; it never determines truth, evidence quality, or medical action.

## 2. Current implementation requirements

1. **Public claim search:** accept 3–280 characters; send only claim text to the same-origin `/api/evidence` endpoint; return no more than eight normalized records.
2. **Source trail:** include title, source/journal, publication date when available, author string, stable identifier where available, canonical source URL, and search time. Result rank is not an evidence assessment.
3. **Local PDF intake:** browser-only PDF text extraction; 10 MB maximum, 30 pages maximum, and 40,000 extracted characters maximum. Do not upload, persist, or send the PDF to an AI provider. Reject malformed, encrypted, oversized, image-only, or unsupported files with a clear explanation.
4. **Visitor-controlled passage:** the visitor selects text; may copy it into the claim field; must review/edit before searching.
5. **Optional AI claim suggestions:** accept only a selected text excerpt of 30–4,000 characters. Use Vercel AI Gateway server-side, with `AI_GATEWAY_API_KEY`; model may be configured by server-side `TRUTHRX_AI_MODEL`. Return up to five structured candidate assertions, clearly identified as machine suggestions. Do not store the excerpt or log its contents. When no key is configured, return a clear unavailable response and do not contact a provider.
6. **No automated conclusion:** never return or display true/false, misleading, confidence, consensus, study-quality, diagnostic, treatment, or personalized health conclusions.
7. **No persistence:** no account, database, saved searches, public claim history, or analytics in this slice.
8. **No arbitrary URL retrieval:** any optional source URL is a future feature. This release does not fetch user-supplied URLs, social posts, private messages, or documents from remote locations.

## 3. Service behavior

### Evidence endpoint

- `POST /api/evidence` with JSON `{ "claim": string }`.
- Same-origin only; validate method, media type, schema, and 4 KiB request body.
- Apply best-effort in-memory abuse control of six searches per minute per request address; this is not a global quota.
- Search the fixed Crossref works endpoint using URL-encoded bibliographic queries and up to eight records; fall back to the fixed Europe PMC REST search endpoint when Crossref is unavailable.
- Use an eight-second timeout, cap the upstream response at 256 KiB, allowlist returned fields, and construct outgoing URLs only from validated stable identifiers.
- Do not store claim text or expose upstream errors/stack traces. Return `Cache-Control: no-store`.

### AI suggestion endpoint

- `POST /api/claim-suggestions` with JSON `{ "excerpt": string }`.
- Same-origin only; maximum request body 8 KiB and excerpt 30–4,000 characters.
- Require a server-side AI Gateway key. Apply best-effort in-memory limit of three requests/minute per request address, a 12-second provider timeout, and a 32 KiB response cap.
- Send only the selected excerpt. Treat it as untrusted data; ask for structured candidate assertions, validate type and length, and never use the output as an assessment.
- Do not log or persist the excerpt or model response. Provider processing follows the provider's own terms/settings; disclose this before the explicit AI action.
- Default model: `openai/gpt-4.1-mini`; deployments can override with `TRUTHRX_AI_MODEL`. Keep model choice server-side.

## 4. Privacy, safety, and legal boundaries

- Tell visitors that a claim search is transmitted to TruthRx and Crossref, with Europe PMC used as a fallback when needed.
- Explain that PDFs are processed locally and are not uploaded. Only text deliberately selected and submitted through the AI control is sent to Vercel AI Gateway, and only if configured.
- Warn against patient details, symptoms, identifiable health information, private communications, and confidential material.
- Bibliographic metadata is returned; do not reproduce abstracts or full-text passages without a rights review.
- A literature match can be irrelevant, outdated, methodologically weak, or inapplicable. No-match does not mean no evidence exists.
- Do not imply affiliation or endorsement by Europe PMC, EMBL-EBI, PubMed, NCBI, NIH, Nigeria Health Watch, WHO, publishers, or journals.
- The published privacy notice must describe actual processing and acknowledge Vercel, Crossref, and Europe PMC service processing. AI disclosure applies only to the explicit AI action and configured provider.

## 5. Acceptance and release checks

- Search returns normalized metadata and original links from Crossref or Europe PMC without an AI credential or the pending domain email.
- Empty, malformed, timeout, oversized, and upstream-error states never produce sample results or imply falsity.
- PDF tests cover invalid signature, size and page bounds, extractable text, empty/image-only text, and parse failure. The PDF bytes are never included in network requests.
- AI tests cover missing key (no provider call), short/long input, cross-origin request, malformed provider output, provider failure, and only selected excerpt transmission.
- UI remains keyboard-operable, labels validation/status feedback, reflows at mobile widths, and respects reduced motion.
- Production deploys only from `main`; verify Preview first and then verify the resulting production deployment and public API.

## 6. Deliberately deferred system requirements

The full platform needs a separate system architecture and technical PRD after selecting a user, buyer, and workflow. Resolve claim/evidence/review state model, durable provenance, source rights, correction ownership, public/private boundaries, data residency and retention, identity and access, API and MCP scopes, extension permissions, social platform terms, multilingual evaluation, abuse controls, reliability, model evaluation, operating cost, and incident response. Future finance or non-health evidence use requires its own domain expert, safety case, sources, and validation. The current slice does not close or reject those directions.

## 7. Technical references

- [Europe PMC REST API](https://dev.europepmc.org/RestfulWebService)
- [Vercel AI Gateway authentication](https://vercel.com/docs/ai-gateway/authentication-and-byok)
- [Vercel AI Gateway SDKs and APIs](https://vercel.com/docs/ai-gateway/sdks-and-apis)
- [Mozilla PDF.js examples](https://mozilla.github.io/pdf.js/examples/index.html)
- [OWASP File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)
- [OWASP SSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)
