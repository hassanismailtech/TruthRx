# Engineering instructions

## Read before changing the product

- `README.md` describes the checked-in implementation and how to run it. Keep speculative product strategy out of the README.
- `docs/PRD.md` is the current product requirements document. Its discovery status is authoritative until the owner marks a direction as decided.
- `docs/DESIGN.md`, `docs/TECHNICAL_PRD.md`, and `docs/WEBSITE_ARCHITECTURE.md` define design, engineering, and public-site requirements. Drafts are not approval to implement unresolved functionality.
- Local research, outreach notes, interview records, private project links, and credentials belong under the ignored `private/` directory or outside the repository. Never move them into tracked documentation without the owner explicitly asking.

## Implementation boundaries

- The current application implements bounded Europe PMC literature search, local-only PDF text extraction, and an optional Vercel AI Gateway feature that suggests candidate claims from explicitly selected text. Do not describe it as a fact-check, verdict, medical service, or study appraisal; it does not assess claims or provide medical advice.
- Keep the live slice within `docs/ARCHITECTURE.md` and `docs/TECHNICAL_PRD.md`. Do not expand it into a verdict engine, database, authentication, source crawler, or wider platform without a new approved architecture and technical requirements.
- Keep secrets out of browser code, Git, and logs. External service credentials belong in server-side environment configuration after an approved architecture exists.
- Preserve the distinction between source evidence, machine-generated suggestions, reviewer judgments, and published conclusions.
- Do not present automated health conclusions as medical advice or as authoritative without a defined human review and correction process.
- Do not invent customers, partners, endorsements, source access, accuracy rates, or product capabilities in the UI or documentation.

## Code changes

- Follow the existing React, TypeScript, Vite, and Tailwind conventions unless an approved technical design changes them.
- Keep components focused and accessible; use semantic HTML, keyboard-operable controls, and visible focus styles.
- Add or change dependencies only when needed for an approved requirement.
- Update the relevant specification when an approved behavior changes. Keep implementation facts in `README.md` and working agreements here.
- Use the package scripts for linting, tests, and builds when the owner requests verification or when a release task requires it.
