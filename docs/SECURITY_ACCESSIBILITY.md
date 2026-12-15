# Security, privacy, and accessibility baseline

**Status:** Launch-slice requirements

**Security reference:** OWASP ASVS 5.0.0; apply relevant Level 1 requirements to this public, unauthenticated slice. This is a target checklist, not a certification claim.

**Accessibility target:** WCAG 2.2 Level AA for the public workflow.

## Security controls

- Validate request method, content type, body size, JSON schema, and query length on the server.
- Encode user input only as URL query parameters. Do not accept arbitrary URLs, file uploads, HTML, or scripts.
- Make server-side requests only to the fixed NCBI E-utilities host and known paths; set a strict timeout and response-size bound.
- Do not put NCBI contact email, tokens, or other future provider credentials in client code or `VITE_*` variables.
- Render upstream text as text, never as trusted HTML. Reject malformed provider records and keep the output schema allowlisted.
- Use same-origin requests and do not enable permissive cross-origin access.
- Do not store claim submissions or log request bodies. Avoid query strings for claim content.
- Return generic errors to the browser; keep stack traces and upstream internals out of responses.
- Add security headers through Vercel configuration: a restrictive Content Security Policy, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a frame restriction. Validate the CSP against the actual font and asset origins before release.
- Keep dependencies minimal and review newly added packages. Check dependency advisories as part of release verification.
- A shared rate limiter and abuse monitoring are required before marketing the endpoint for significant traffic; an in-memory per-function counter is not sufficient protection at scale.
- The prototype keeps a bounded in-memory map (up to 1,000 address buckets) and processes Vercel's request IP header transiently for abuse control. Requests may reach distinct function instances, so this is a best-effort friction measure, not a global quota.

## Privacy and health-safety rules

- No account, profile, claim history, or analytics is part of the launch slice.
- Explain that searches are sent to PubMed through NCBI E-utilities and handled by TruthRx's Vercel-hosted endpoint.
- Do not ask for personal symptoms, patient information, private social content, or confidential communications.
- Present bibliographic matches as search results, not evidence that a claim is supported or refuted.
- Never provide diagnosis, treatment, medication, dosage, emergency triage, or personalized medical recommendations.
- Put the source date and direct source URL beside each result. State clearly when no matching records are found or the source service is unavailable.
- Do not imply endorsement by NCBI, NIH, Nigeria Health Watch, WHO, journals, or other publishers.
- A public contact/correction route must be monitored and approved before the application is advertised.

## Accessibility checks

- All search and navigation actions work by keyboard; focus is visible and not obscured.
- Use a real label for the claim field, an announced result count, and announced loading/error/no-result states.
- Preserve heading order, landmarks, link purpose, and descriptive names for controls.
- Meet text and non-text contrast requirements; do not use color alone to express evidence state.
- Maintain usable reflow at 320 CSS pixels and at 200% zoom without horizontal scrolling for core content.
- Interactive targets meet WCAG 2.2 AA minimum target-size requirements or the spacing exception; aim for 44×44 CSS pixels for primary controls.
- Respect reduced-motion preferences and do not rely on animation to communicate loading or status.
- Test with keyboard-only navigation and at least one screen reader before release, in addition to automated checks.

## Release evidence

Record the commit and deployment tested, browser/device viewports, API test outcomes, accessibility findings, and unresolved security items in `docs/PROJECT_TRACKER.md`. Do not state “secure,” “WCAG compliant,” or “production ready” without scoped evidence supporting that exact claim.

## References

- [OWASP Application Security Verification Standard 5.0.0](https://asvs.owasp.org/)
- [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/)
- [Vercel Node.js Functions](https://vercel.com/docs/functions/runtimes/node-js)
- [NCBI E-utilities usage policy and reference](https://www.ncbi.nlm.nih.gov/books/NBK25499/)
