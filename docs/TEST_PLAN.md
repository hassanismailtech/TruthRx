# TruthRx verification plan

**Scope:** Public health-claim evidence intake currently implemented in this repository.

## Automated test coverage

- Validate same-origin API method, content type, JSON shape, claim/excerpt limits, and request-body limits.
- Validate best-effort per-instance search throttling and generic provider failure behavior.
- Normalize Europe PMC metadata; cap records and upstream body size; construct stable source URLs from validated identifiers; do not infer a verdict from result count.
- Verify missing AI Gateway configuration returns without a provider call; validate selected-excerpt bounds, origin checks, output schema, and provider-failure paths.
- Verify the AI request contains only visitor-selected text, not the PDF bytes or full extracted document.
- Validate local PDF type/signature, size/page/character limits, parse errors, and local-only handling.
- Verify loading, result, no-result, failure, and privacy disclosure UI states.

## Manual workflow scenarios

1. Search a public malaria vaccine statement, inspect publication date and identifiers, then open the original record.
2. Submit a query with no matches; confirm the UI does not imply falsity or absence of all evidence.
3. Disable or stub Europe PMC; confirm the UI reports unavailability and never shows fabricated fallback data.
4. Select a text PDF within limits; confirm extraction occurs locally. Copy a selected passage into the claim field and search it.
5. Try a malformed, encrypted, scanned-image, oversized, and over-page-limit PDF; confirm clear rejection and no upload.
6. Without a Gateway key, request AI suggestions; confirm that the API says the excerpt was not sent to a provider.
7. With a test Gateway key only, select a passage and request suggestions; confirm only the selected passage is sent and each result is presented as a suggestion, not a finding.
8. Use keyboard-only navigation at desktop and mobile widths; test focus order, labels, live status, reduced motion, and zoom/reflow.

## Release evidence

Before merge, run:

```powershell
bun run build
bun run test
bun run lint
git diff --check
```

Preview is the visual and API release gate. After merging to `main`, verify the Vercel production deployment commit, website routes, `POST /api/evidence` against Europe PMC, and the no-key AI response. Record results and remaining manual checks in `PROJECT_TRACKER.md`. Automated checks do not establish user validation, clinical validity, privacy compliance, WCAG conformance, global rate limiting, or production-scale reliability.
