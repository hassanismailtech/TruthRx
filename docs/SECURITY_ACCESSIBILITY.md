# Security, privacy, and accessibility baseline

**Status:** Requirements for the current public evidence-intake slice
**Security reference:** Relevant OWASP ASVS 5.0.0 Level 1 controls are a target; this is not a certification.
**Accessibility target:** WCAG 2.2 Level AA; verify manually before making a conformance claim.

## Request and source security

- Validate method, same-origin, content type, request-body size, JSON schema, and claim/excerpt lengths on the server.
- Construct requests only to the fixed Crossref, Europe PMC, and Vercel AI Gateway hosts. Do not fetch visitor-provided URLs or accept remote document URLs.
- Bound timeouts and response sizes. Normalize and allowlist output fields; construct source URLs from validated identifiers.
- Escape by rendering provider/model content as text. Do not render untrusted HTML.
- Keep API credentials server-side. `AI_GATEWAY_API_KEY` and optional `TRUTHRX_AI_MODEL` must never use `VITE_` names or appear in browser bundles, Git, logs, or error messages.
- AI request volume is limited best-effort in function memory; this is not a global control. Before public-scale use, add a shared limiter, abuse monitoring, and usage/billing alerts.
- Do not log claim or excerpt text. Use `Cache-Control: no-store`; keep stack traces and upstream response bodies out of client errors.
- Retain the restrictive Content Security Policy and security headers in `vercel.json`; check them against runtime assets and worker behavior on Preview.
- Review dependency advisories and new package licensing during release work.

## PDF handling

- PDF.js processes selected files in the user's browser. Current guardrails are 10 MB, 30 pages, and 40,000 extracted characters.
- Check the PDF signature, not only the filename or browser MIME type. Reject malformed, encrypted, image-only/no-text, and oversized files with a clear error.
- The PDF itself is never sent to TruthRx's API or the AI provider. Extracted text remains client-side until a visitor selects a passage and explicitly asks for AI claim suggestions.
- AI requests contain at most 4,000 selected characters. Do not automatically send the full extracted document or any claim to a model.
- These are initial engineering limits, not a security certification. Reassess with adversarial PDFs, worker/CSP behavior, memory limits, and library advisories.

## Privacy and health safety

- Tell visitors that claim searches are sent through TruthRx to Crossref and may also be sent to Europe PMC as a fallback.
- Explain that a PDF is parsed locally. Explain separately that selected passage text is sent to Vercel AI Gateway only after the visitor activates the AI control and only when configured.
- Warn against patient details, symptoms, identifiable health information, private social content, or confidential communications.
- No login, account, database, search history, or analytics in this slice. Vercel and source/model vendors may process operational data under their own terms, policies, and settings; do not claim zero third-party retention.
- Literature records are search leads, not conclusions. No-match does not mean no evidence exists. Do not provide diagnosis, treatment, dosage, emergency triage, or personalized care recommendations.
- Do not imply endorsement by Europe PMC, EMBL-EBI, PubMed, NCBI, NIH, WHO, Nigeria Health Watch, journals, or publishers.
- Display only bibliographic metadata and links until content-rights review permits more.
- Keep contact/correction routes and privacy language aligned with operational reality. Jurisdiction-specific legal review remains outstanding.

## Accessibility and interaction

- Keep all navigation, file selection, PDF passage actions, search, AI suggestion, and result links keyboard-operable with visible focus.
- Use programmatic labels, heading order, landmarks, descriptive link names, announced loading/errors/results, and non-color-only status states.
- Maintain core-task reflow at 320 CSS pixels and 200% zoom without horizontal overflow; aim for 44×44 CSS pixel primary controls.
- Respect reduced-motion preferences; status must not depend on animation.
- Check color contrast and focus visibility. Run automated checks and manual keyboard/screen-reader review before claiming conformance.

## Release evidence

Record the commit and Vercel deployment, production API result, supported browser/viewport checks, accessibility findings, dependency advisory state, and remaining security issues in `PROJECT_TRACKER.md`. Use scoped claims only; do not say “secure,” “WCAG compliant,” or “production ready” without corresponding evidence.

## References

- [OWASP Application Security Verification Standard](https://asvs.owasp.org/)
- [OWASP File Upload Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)
- [OWASP SSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)
- [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/)
- [Vercel Node.js Functions](https://vercel.com/docs/functions/runtimes/node-js)
- [Vercel AI Gateway authentication](https://vercel.com/docs/ai-gateway/authentication-and-byok)
- [Mozilla PDF.js examples](https://mozilla.github.io/pdf.js/examples/index.html)
