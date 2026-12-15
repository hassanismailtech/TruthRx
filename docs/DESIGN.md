# TruthRx design system

**Status:** Implementation specification
**Version:** 1.1
**Updated:** 2026-12-15
**Applies to:** Public TruthRx website and evidence-search experience

This specification defines TruthRx's own visual language, shared components, page templates, content patterns, and accessibility behavior. It retains the original prototype's search-first clarity while using richer, deliberate color, more generous editorial type, a visible evidence trail, and a navigation system with the depth of a real product company. Stripe and Devin are references for composition, product proof, page rhythm, and hierarchy only. TruthRx must not copy their visual assets, language, or brand signatures. Future functions must never be described as if they already exist.

## 1. Design thesis

### Product idea

TruthRx's product thesis is evidence infrastructure: preserve a public claim's wording and provenance, connect it to inspectable sources, and keep human review and corrections attached over time. Health is the starting domain; finance and other consequential domains are exploratory expansion questions that need their own sources, buyers, safeguards, and validation. The current implementation supports Europe PMC literature search, local text-PDF extraction, and optional AI claim suggestions from explicitly selected text.

### Visual idea

The signature device is a claim-to-source trail: exact public wording connects to records that a person can open, then to human review and a correction history as proposed future layers. Show that chain with TruthRx's open citation-frame mark, restrained source nodes, and continuous route line. It should read as provenance, never as a medical seal or truth score. The current hero may render a clearly staged representation of the available search workflow, but must not show fabricated publication records, result counts, endorsements, or assessments.

Color has jobs and proportions. Use warm coral and apricot to open the human stakes, orchid/lilac for ideas under design, cobalt for actions and links, teal/mint for source handling, and deep blue-green/navy for technical chapters. Keep paper and ink as the reading ground. The hero may use a confident, soft multicolor wash that leads into the product surface, but text stays on solid or high-contrast surfaces. Alternate paper, warm pale fields, mint, lilac, and a deep technical chapter so the long page has contrast and momentum. Use layered cards only to express real information hierarchy; one visible product surface may use a soft directional shadow. Motion is limited to small trail-node movement, restrained hover lift, and menu transitions; the site remains fully readable and navigable without motion.

### What the site should communicate

1. TruthRx is building a traceable evidence layer for public-health claims.
2. The live product surface is Crossref metadata search with Europe PMC fallback, local text-PDF extraction, and optional AI claim suggestions from explicitly selected text when Gateway is configured.
3. Evidence retrieval is distinct from human assessment; no verdict, study-quality grade, consensus score, or medical advice is produced.
4. APIs, MCP tools, team review, correction history, browser/social intake, and finance or other domains are planned or exploratory, not shipped integrations or validated demand.

## 2. Brand principles

- **Evidence before authority:** show where a record came from; do not use seals, shields, medical crosses, confidence meters, or red/green truth coding.
- **Editorial clarity:** every page has a specific argument, readable hierarchy, and useful depth. Avoid generic feature-card filler.
- **Product in view:** show the real search, result structure, or an honest diagram of the current workflow. Do not use fabricated dashboards or result counts.
- **Confident restraint:** strong composition and color; plain claims and visible limits.
- **Useful density:** pages should answer real questions. Richness comes from detailed sections, navigation, source treatment, diagrams, and real product states—not empty space or ornament.
- **One system:** shared header, footer, content grid, spacing, button geometry, and interaction states across all public routes.

## 3. Brand mark and product naming

- Wordmark: `TruthRx`, exact capitalization. Do not use `Health Oracle` as the product name.
- Wordmark typography: DM Sans semibold, tight tracking. Set `Rx` in the same color and size as `Truth`; do not style it as a superscript prescription symbol.
- Mark: a compact open-corner citation frame with one blue source dot. It represents a reference being opened, not a medical seal. Use the mark beside the wordmark, never as a shield or plus sign.
- Minimum mark size: 24 × 24 CSS px. Minimum wordmark clear space: half the mark width.
- Do not add a slogan into the logo lockup. Use page copy for the current product description.

## 4. Color tokens

Color values are source tokens. Components should consume semantic tokens below rather than hard-coded values. Keep the main surfaces light; reserve navy for a deliberate feature band, footer, or focused technical panel.

| Token | Value | Use |
|---|---|---|
| `brand-950` | `#102A54` | Deep brand ink, dark section surface |
| `brand-900` | `#153A70` | Dark blue panels, hover emphasis |
| `brand-800` | `#174F9F` | Strong links and secondary action |
| `brand-700` | `#1769C2` | Primary action and active navigation |
| `brand-600` | `#287DE0` | Illustration and focus-adjacent accents |
| `brand-100` | `#E8F2FF` | Selected items and pale blue panels |
| `brand-050` | `#F5F9FF` | Cool page canvas |
| `paper` | `#FFFFFF` | Reading surface and controls |
| `ink-950` | `#162235` | Main text |
| `ink-800` | `#33445A` | Supporting text |
| `ink-600` | `#586A80` | Secondary labels; never for small text on a colored surface without contrast check |
| `line-300` | `#D6E0EC` | Borders and dividers |
| `line-200` | `#E6EDF5` | Quiet separators |
| `teal-700` | `#087D83` | Source/provenance annotation accent |
| `violet-700` | `#6844B8` | Planned/exploratory system layers; not a verdict status |
| `violet-050` | `#F8F5FF` | Soft chapter field |
| `coral-300` | `#F0A9E6` | Small brand spark on a dark system diagram |
| `teal-050` | `#F2FBFA` | Integration chapter field |
| `teal-300` | `#74D8CB` | Positive interaction or provenance accent |
| `amber-050` | `#FFF5DC` | Configuration-pending or open-question state |
| `focus` | `#C45D00` | High-visibility keyboard focus ring |
| `error-800` | `#9E2F2F` | Error text and error border |
| `error-050` | `#FFF3F1` | Error surface |
| `warning-800` | `#805500` | Caution and unavailable states |
| `warning-050` | `#FFF8E6` | Caution surface |
| `success-800` | `#236347` | Successful system operation only; never a truth verdict |
| `success-050` | `#EFF8F2` | Successful system operation surface |

### Semantic mapping

| Semantic token | Light theme | Dark panel theme |
|---|---|---|
| `canvas` | `brand-050` | `brand-950` |
| `surface` | `paper` | `#16325B` |
| `surface-raised` | `paper` | `#1D3C68` |
| `text-primary` | `ink-950` | `#F7FAFF` |
| `text-secondary` | `ink-800` | `#D4E0F0` |
| `text-muted` | `ink-600` | `#A9BCD5` |
| `border` | `line-300` | `#365278` |
| `link` | `brand-800` | `#A9CEFF` |
| `interactive` | `brand-700` | `#287DE0` |

### Color rules

- Blue means brand or interaction, not “verified.” Teal is a small provenance accent only.
- Evidence states are written in words and explained in context. Do not encode a claim's truth value by color.
- Do not use bright red alert strips, blinking dots, or “breaking” badges without a real, sourced, current alert service.
- Use restrained but visibly intentional multicolor gradients only on large hero/chapter fields; they must not reduce text contrast or mimic another brand's artwork. No glass effects, neon aura, or decorative gradient on every card.
- Use elevation tokens only to separate a real product surface, active menu, or highlighted card from its surrounding field. No colored shadow halos; keep shadows soft, directional, and consistent.
- Text, icons, controls, and focus states must meet WCAG 2.2 AA contrast requirements; verify combinations rather than inferring from palette names.

## 5. Typography

### Families

- **Editorial display:** Playfair Display, with Georgia as local fallback. Use for the homepage h1 and selected page titles only.
- **Interface and reading:** DM Sans, with system sans-serif fallbacks. Use for body copy, labels, navigation, controls, metadata, and product UI.
- Do not add a third display face, script face, or monospace face to the marketing site. Code examples, when eventually needed, may use a scoped system monospace stack.
- Load only regular, medium, semibold, and bold weights actually used. Keep font files local or use the existing approved font delivery configuration; avoid adding a new tracking service.

### Type scale

Sizes use CSS `rem` with a 16px root. Use `clamp()` only at the display and section-title levels.

| Role | Size | Line height | Weight | Tracking |
|---|---:|---:|---:|---:|
| Display / homepage h1 | `clamp(3.25rem, 6.2vw, 5.75rem)` | 0.98–1.06 | 600 | `-0.055em` |
| Page h1 | `clamp(2.75rem, 4.4vw, 4.25rem)` | 1.04 | 600 | `-0.045em` |
| Section h2 | `clamp(2rem, 3vw, 3rem)` | 1.12 | 600 | `-0.035em` |
| Card / section h3 | `1.25rem` | 1.3 | 650 | `-0.02em` |
| Lead | `1.2rem` | 1.55 | 400 | normal |
| Body | `1rem` | 1.65 | 400 | normal |
| Compact body | `0.9375rem` | 1.55 | 400 | normal |
| Control / nav | `0.9375rem` | 1.25 | 600 | normal |
| Metadata | `0.8125rem` | 1.45 | 500 | normal |

No essential copy, metadata, or control label may be smaller than `0.8125rem` (13px). Main body text is 16px or larger. Use sentence case; do not use letter-spaced all-caps eyebrows as a substitute for hierarchy. Headlines should read in two lines or fewer on desktop and four lines or fewer on narrow mobile.

## 6. Layout, grid, and spacing

### Global geometry

- Max site width: `76rem` (1216px).
- Reading measure: `66ch` for long-form body copy; `42–48ch` for introductions and hero standfirsts.
- Grid: 12 columns on wide screens; 8 columns at tablet; 4 columns on mobile.
- Column gap: `1.5rem` desktop, `1rem` tablet, `0.75rem` mobile.
- Outer gutters: `clamp(1.125rem, 4.4vw, 4rem)`.
- Editorial axis: on desktop, title/content starts align to the 5th column (roughly 42% of the inner grid). The left rail may hold a chapter label, source note, or stay open. At widths below 900px, collapse to one left-aligned reading column; never preserve an empty rail at the expense of the content.
- Content section spacing: `clamp(4rem, 8vw, 7.5rem)` vertical. Related compact groups: `2.5rem–3.5rem`.
- Avoid large blank areas greater than half a viewport unless they frame the actual product demonstration.

### Spacing tokens

`space-1: 0.25rem`; `space-2: 0.5rem`; `space-3: 0.75rem`; `space-4: 1rem`; `space-5: 1.25rem`; `space-6: 1.5rem`; `space-8: 2rem`; `space-10: 2.5rem`; `space-12: 3rem`; `space-16: 4rem`; `space-20: 5rem`; `space-24: 6rem`; `space-30: 7.5rem`.

### Breakpoints

| Name | Width | Behavior |
|---|---:|---|
| `sm` | 600px | Narrow controls and stacked utility groups |
| `md` | 760px | Tablet navigation and 2-column layouts collapse |
| `lg` | 980px | Editorial rail and 12-column desktop grid activate |
| `xl` | 1280px | Max-width site frame; no further content expansion |

Use content-led breakpoints where the layout breaks. Avoid device-specific assumptions.

## 7. Shape, border, elevation, and icon rules

- Main surface radius: `0.5rem` (8px). Input and button radius: `0.375rem` (6px). Large feature panel: `0.75rem` (12px). Keep the same radius role consistent across the site.
- Standard border: 1px `line-300`. Use 2px borders only for focus, selected states, or a deliberate editorial frame.
- Use one consistent subtle card elevation for highlighted product panels and dropdown menus, with a visible border. Content cards can stay flat when the section field already creates separation.
- Use Lucide icons already installed. Icons are 18px inline, 20px in controls, 24px only in a feature visual. Never place an icon in a decorative tinted square by default.
- Icons support text; they do not replace labels. Product diagrams use custom SVG with accessible text alternatives.

## 8. Imagery and product illustration

- Primary visual asset is the actual, interactive search form and its result states.
- Use authored SVG/CSS diagrams for the workflow: public wording → Crossref search with Europe PMC fallback → linked bibliographic records → human review. This is a process map, not a model pipeline or a truth engine.
- Never hardcode a record into a “live” result panel. A static example must be explicitly labeled as an example and link to a real source.
- Do not use generic clinician/patient stock photography, fake dashboards, invented organization logos, or decorative medical icons.
- Use the founder's Nigeria Health Watchers cohort image only in an About/founder context, with source credit and alt text, after verifying image reuse permission. Identify the founder as an individual student ambassador; do not imply the organization endorses, funds, or partners with TruthRx.
- Store unpublished screenshots and reference captures in ignored `private/design-references/`; do not include them in app bundles, public docs, or Git commits.
- If visual assets are not available, draw the product's own concept in SVG or CSS. Do not fill the page with arbitrary stock assets.

## 9. Motion and interaction

- Motion explains a transition or acknowledges an action; it is not a substitute for visual hierarchy.
- Default transition: 160–200ms ease-out for hover/focus/press. Use very slow, low-amplitude motion only on the evidence-trail diagram; content remains visible without animation.
- Do not use autoplay video, a moving ticker, scroll-jacking, parallax, or fake alert activity.
- A search submits on explicit action or Enter. It must not auto-submit while typing.
- Loading uses a labeled inline status and a restrained spinner; it does not pulse indefinitely without text.
- All controls have hover, focus-visible, active, disabled, and error behavior. Focus uses a 3px `focus` ring with 2px offset and remains visible against both light and dark surfaces.
- Honor `prefers-reduced-motion: reduce`; remove nonessential transitions and animated indicators.

## 10. Shared site shell

### Announcement strip

Do not show an announcement strip unless TruthRx has a dated, sourced, current message that matters to visitors. No outbreak, breaking-news, cohort, waitlist, or beta announcement may be invented to fill the strip.

### Header

- Sticky only after usability review; default is a static header, 72px desktop / 64px mobile, white surface, 1px bottom border.
- Left: citation-frame mark and TruthRx wordmark linking to `/`.
- Desktop navigation uses caret menus for `Platform`, `Solutions`, `Developers`, and `Resources`, with `About` as a direct link and `Search a claim` as the persistent primary action. Menus expose only existing pages. The Solutions page describes candidate workflows, not customers; Developers describes planned direction, not a live public API or MCP. Resources includes Method, Sources, Limitations, and Corrections.
- Primary action: `Search a claim`, anchored to `/#search` from any route.
- Mobile: wordmark and a labeled menu button. The menu opens a focus-managed panel; Escape closes it; focus returns to the menu button. All routes remain reachable without hover.
- Current route uses `aria-current="page"` and a clear visual state. Links remain links; buttons perform actions.

### Footer

The footer is a full, structured close to the site, not a single muted line. Use a navy field with readable white/soft-blue text and four groups:

1. TruthRx name, current product description, and a brief “not a verdict or medical advice” statement.
2. Product: Evidence search, Method, Sources, Limitations.
3. Trust: Privacy, Terms, Accessibility, Corrections.
4. Company: About, Contact, GitHub/LinkedIn only when those destinations are verified.

Attribute Crossref and Europe PMC/EMBL-EBI wherever source records are displayed; link out to PubMed where a record has a PMID. Keep copyright year generated at build/render time. Do not display an unmonitored email or imply an active support team.

## 11. Component specifications

### 11.1 Buttons and links

| Variant | Treatment | Use |
|---|---|---|
| Primary | Brand-700 fill, white text, 48px min height | Main search action only |
| Secondary | White fill, brand-800 text, 1px brand border | Alternate navigation action |
| Text | Underlined or arrow-followed text link | Supporting route or source link |
| Quiet | Transparent, ink text, clear hover surface | Menus and low-priority actions |

Buttons use 14–16px horizontal padding, semibold DM Sans, 6px radius, and clear disabled styling. Link affordance must not depend on color alone. Do not use multiple primary buttons in one viewport.

### 11.2 Search panel

- Panel heading tells users what they can search; field label is always visible.
- Text field is a single claim textarea with a 280-character limit, visible character count, and a clear instruction not to enter patient/personal health information.
- Primary action reads `Search evidence`. During loading it reads `Searching literature…` and is disabled. A keyboard user can submit with Ctrl/Command+Enter only if the hint is visible; Enter alone creates a new line.
- Example prompts are buttons that insert and submit only when selected, and are labeled as examples. Keep them to three or fewer and use non-personal public-health topics.
- Explain that search matches are bibliographic results and do not assess a claim. This explanation sits adjacent to the input, not only in a legal footer.
- API unconfigured/error state is honest and actionable: state that search is temporarily unavailable, explain no assessment occurred, and retain the entered query for retry.

### 11.3 Evidence result list

- Result heading repeats the searched text with safe truncation; show the result count and source name.
- Each result is a semantic list item with article title, journal, publication date, up to three available authors, and a direct original-record link.
- Distinguish publication date from search time. Do not fabricate abstract text, relevance scores, study quality, endorsement, or claim support labels.
- The caveat below results says that records are search matches and require review in context.
- Loading, empty, provider unavailable, malformed response, and success states have distinct text and `role="status"`/`role="alert"` behavior.

### 11.4 Editorial section / evidence path

- Use a 42% left axis for the section heading and chapter label; align explanatory copy and diagram to the same grid.
- Use one custom, thin-line diagram per section at most. Diagram labels are 14px minimum and have a text equivalent.
- A numbered sequence is allowed only when the order is functionally meaningful; do not use 01/02/03 as decoration.
- Cards are used for bounded concepts, not every paragraph. Where appropriate use a broad, connected panel with dividers to show the relationship between source, record, and action.

### 11.5 Navigation, menu, disclosure, and page frame

- Use the same header/footer across every public route.
- Breadcrumbs appear on deeper routes when they improve orientation; they use semantic navigation and a current-page label.
- FAQ/disclosure controls use native button semantics, `aria-expanded`, associated content IDs, and 44px minimum touch targets.
- Do not hide core policy text behind an accordion.

### 11.6 Notices and status blocks

- Info: pale blue panel with a left border and a concise title.
- Caution: pale yellow panel and explicit uncertainty language.
- Error: pale red panel, error title, next step, and retry where supported.
- Success: only for successful interface operations (e.g. “Search complete”), never for a claim verdict.
- Every non-color state uses visible text and an accessible announcement.

## 12. Page templates and route expression

Shared grid, color, type, and navigation stay consistent; section order and page composition should fit the job of each route.

### Home `/`

1. Full company navigation with caret menus for Platform, Solutions, Developers, Resources; About; and a persistent `Search a claim` action.
2. Hero: a human statement about claims losing source context, a right-side visual of TruthRx's current evidence trail, and a direct search CTA. Use a warm-to-lilac field to lead into the product surface. The visual must not show fabricated records, counts, or verdicts. On mobile, headline, explanation, and CTA precede the visual.
3. Prominent product strip: Crossref search, Europe PMC fallback, local PDF text extraction, and selected-passage AI suggestions only when configured. State that source records are search matches, not claim assessments.
4. Stakes section: explain how exact wording and original context can separate as a claim circulates. Do not present a customer anecdote, impact statistic, or unverified research claim.
5. Staged platform direction: `Find` (available now), `Review` (planned), and `Connect` (under exploration). State is expressed in words and never by color alone.
6. Evidence path diagram: public claim entered → bounded Crossref search with Europe PMC fallback → linked source records → visitor reviews originals.
7. Detailed explanation of current scope and the difference between discovery and assessment, plus visible limitations and privacy notes.
8. Footer with full navigation and source attribution.

### Method `/methodology`

Explain only today's retrieval process: text validation, bounded Crossref search with Europe PMC fallback, metadata returned, and link to the original record. State what is not done: no AI truth assessment or claim verdict; optional selected-text claim suggestions remain clearly marked as AI-generated, study appraisal, consensus computation, or human review. Use a request/data-flow diagram with the external service named and data boundaries labeled.

### Sources `/sources`

Show Crossref and Europe PMC/EMBL-EBI as current connected literature search services, describe what their bibliographic records contain and what they do not establish, and link to their documentation. Any other organizations or databases appear only in a separate `Not connected in this prototype` section if useful; never present them as active integrations or partners. Include attribution and retrieval limitations.

### Limitations `/limitations`

Use direct, scannable sections: not a verdict engine; not medical advice; search coverage and ranking limits; publication quality not assessed; no patient/private text; source freshness and availability; no user accounts/history. Include a clear link back to search and methodology.

### About `/about`

Explain the origin in health misinformation and the current prototype. Keep long-term goals labeled as goals. Founder credit must use the founder's preferred name and public profile links. If the student ambassador role is mentioned, say it is the founder's individual role and explicitly disclaim endorsement/partnership; use the official image only with permission and a source caption.

### Contact `/contact` and corrections `/corrections`

Only publish contact channels that are real and usable. Until the TruthRx alias is ready, use a verified public profile link if the founder approves; do not show a fake form, placeholder email, or false response SLA. The corrections page must say there are no public reviewed claim records yet and must not imply that the prototype publishes verdicts. Do not invite patient details.

### Privacy `/privacy`, terms `/terms`, accessibility `/accessibility`

These are full pages in the footer, not modal-only notices. Their content must match the deployed data flow, hosting, source requests, and actual accessibility verification. Mark legal review and conformance status honestly. Do not imply certification or legal advice. Keep an approved date and owner/contact path in the page metadata.

### Alerts `/alerts`

Do not render mock outbreak notices or a ticker. If a legacy route is retained, show a concise unavailable/not-launched page with links to the current sources and methodology. Add a live alerts feed only after source integration, update cadence, correction ownership, and public-health review are designed and operational.

## 13. Content rules

- Say `search`, `records`, `sources`, and `inspect`; do not say `verify`, `fact-check`, `detect misinformation`, `trust score`, or `AI-powered` for the current product.
- Do not claim “in seconds” or “maximum accuracy.” A result list is not an assessment.
- Use dates, source names, and direct links where relevant.
- Separate product behavior from roadmap and hypothesis with explicit labels: `Available now`, `Planned`, and `Under exploration`.
- Do not name another product as if it is a TruthRx architecture or roadmap. The design system is defined here in TruthRx terms.
- Avoid urgency, sensationalism, shame, fear, or a medical authority voice.

## 14. Responsive behavior

- At desktop, use the 12-column grid and asymmetric two-column hero; keep the search panel large enough for a 280-character claim without compressing labels.
- At tablet, stack hero content if the search panel would fall below 400px; keep nav links available without overflow.
- At mobile, use a single column, 18px outer gutters, 48px minimum controls, 44px minimum touch targets, stacked metadata, and no horizontal scrolling.
- Long literature titles wrap naturally; outbound-link labels remain visible and do not overflow.
- Footer groups collapse into two columns then one. Maintain generous tap spacing and visible headings.
- Test at 320, 375, 768, 1024, and 1440px widths, including browser zoom at 200%.

## 15. Accessibility requirements

- Target WCAG 2.2 AA; do not claim conformance until a documented audit is complete.
- Use one `<h1>` per route, ordered heading levels, `header`, labeled `nav`, `main`, and `footer` landmarks.
- Provide skip link, visible keyboard focus, logical tab order, and no keyboard traps.
- Labels remain visible when fields contain text. Errors identify the field and correction; required instructions are not color-only.
- Announce loading, completion, empty, and error states politely. Do not announce every result title individually.
- Diagrams have a concise text alternative or equivalent list; decorative elements are hidden from assistive technology.
- Respect reduced motion, zoom, reflow, color contrast, and target-size requirements.
- Manual checks are required for keyboard-only navigation, screen reader flow, contrast, text resizing, mobile, and reduced motion.

## 16. Frontend token contract

Expose design tokens as CSS custom properties at `:root`; component styles reference semantic tokens. Keep raw color hexes in one token block only.

```css
:root {
  --color-brand-950: #102a54;
  --color-brand-900: #153a70;
  --color-brand-800: #174f9f;
  --color-brand-700: #1769c2;
  --color-brand-600: #287de0;
  --color-brand-100: #e8f2ff;
  --color-brand-050: #f5f9ff;
  --color-paper: #ffffff;
  --color-ink-950: #162235;
  --color-ink-800: #33445a;
  --color-ink-600: #586a80;
  --color-line-300: #d6e0ec;
  --color-line-200: #e6edf5;
  --color-teal-700: #087d83;
  --color-focus: #c45d00;
  --font-display: "Playfair Display", Georgia, serif;
  --font-sans: "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --radius-control: 0.375rem;
  --radius-card: 0.5rem;
  --radius-feature: 0.75rem;
  --content-max: 76rem;
  --reading-max: 66ch;
}
```

The production implementation may add semantic state variables and dark-surface equivalents, but it must preserve this token contract and keep component-specific values out of page markup.

## 17. Definition of done for a public page

- Page has a specific purpose and matches the current sitemap.
- Header, active route state, footer, and mobile menu are shared and functional.
- Copy states what exists now and avoids implied integrations or conclusions.
- Unique title, description, canonical URL, Open Graph metadata, and sitemap inclusion are correct.
- All interactive states work with keyboard and screen reader; no horizontal overflow at required widths.
- Search and source content are genuine; no fabricated live data or unsupported trust signals.
- Page has been visually reviewed at desktop, tablet, and mobile before merge.
- New public promises have privacy, legal, accessibility, and operational review where applicable.
