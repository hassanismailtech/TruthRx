# TruthRx launch-slice verification plan

**Status:** Planned; update with actual results in `PROJECT_TRACKER.md`
**Scope:** Public claim-to-PubMed-evidence search slice only

## Automated acceptance cases

### API validation

- Accept a valid JSON claim and return the documented result shape.
- Reject empty, whitespace-only, under-length, over-280-character, malformed JSON, wrong content type, and oversized bodies.
- Reject non-POST methods with an appropriate method response.
- Return configuration error when `NCBI_CONTACT_EMAIL` is missing; verify no upstream request is made.
- Ensure user text can only influence the NCBI `term` parameter and cannot change the host, path, tool, email, or result limit.
- Ensure provider text resembling HTML/script is rendered as text, not executed markup.

### Provider behavior

- Normalize a valid ESearch + ESummary response into PMID, title, journal, date, author list, and a canonical PubMed URL.
- Return a real empty result when NCBI returns no UIDs; never show mock fallback data.
- Handle upstream timeout, HTTP error, rate limit, invalid JSON, missing fields, and partial records without leaking stack traces or claim text.
- Keep upstream result count bounded at six and apply a request timeout.

### UI behavior

- Submit by keyboard and button; disable duplicate submission while loading.
- Show clear loading, success, no-result, input error, unconfigured-service, and upstream-failure states.
- Display source name, publication date, and working PubMed links for each result.
- State visibly that a PubMed match is not a claim verdict or medical advice.
- Confirm search text and results are not added to local storage, cookies, or analytics.

## Manual accessibility and responsive pass

- Keyboard-only path from page load through query, results, and source links.
- Screen-reader labels and announcements for search, loading, result count, errors, and no results.
- WCAG contrast check on text, controls, borders, and focus state.
- Reflow at 320px, 390px, tablet, and desktop; 200% zoom.
- Reduced-motion mode and browser text zoom.

## Simulated-use sessions

These are usability rehearsals, not customer validation. Use fictional claims and no personal health information.

1. **Health communicator:** Search a fictional public claim about malaria vaccine efficacy; find the source date and open the PubMed record.
2. **Fact-checker:** Search a claim with conflicting likely literature; explain what the interface can and cannot conclude.
3. **Student communicator:** Search an obscure claim; recover from a no-result state without mistaking it for a debunk.
4. **Low-bandwidth/error case:** Simulate NCBI timeout; understand whether to retry and that no conclusion was reached.
5. **Keyboard/screen-reader case:** Complete the workflow without a mouse and identify the source/result count.

Capture task completion, time to first relevant source, source-link success, interpretation errors, and user-reported confidence. Do not describe simulated participants or outcomes as real customer validation.

## Production smoke test

Against the production deployment after `truthrx.tech` resolves and HTTPS is valid:

1. Load the landing page without Vercel SSO on the custom domain.
2. Submit a known public query and inspect at least one returned PubMed record directly.
3. Verify empty, invalid, and upstream-error states.
4. Confirm no claim text appears in URL, browser storage, or app logs used for the release review.
5. Check title, description, social metadata, `robots.txt`, and sitemap.
6. Confirm core links, keyboard focus, mobile reflow, and the privacy/limitations text.

## Exit criteria

Release only after all automated cases pass, the production smoke test succeeds, and there are no unresolved critical security or accessibility failures. Keep remaining issues and scope visible; do not claim full platform assurance from this limited test plan.
