# TruthRx design system

**Status:** Design foundation; pending implementation review  
**Version:** 0.1

## Brand expression

TruthRx should feel clear, calm, precise, and approachable. Use a restrained blue identity and generous whitespace. Design should make evidence and uncertainty easy to inspect without using alarm, authority, or clinical imagery to imply certainty.

## Color tokens

| Token | Value | Use |
|---|---|---|
| Brand blue | `#1769AA` | Primary actions, links, selected navigation |
| Deep blue | `#123B5D` | High contrast headings, footer, emphasis |
| Pale blue | `#EAF3FB` | Informational surfaces and selected states |
| Canvas | `#F7F9FC` | Page background |
| Surface | `#FFFFFF` | Cards and content panels |
| Ink | `#17212B` | Main text |
| Muted ink | `#586675` | Secondary text and metadata |
| Border | `#DCE3EA` | Dividers, fields, card edges |
| Positive | `#247A57` | Explicitly supporting evidence state |
| Caution | `#9A5B00` | Uncertainty, missing, or stale evidence |
| Critical | `#B42318` | Contradicting evidence or urgent interface errors |

Color is never the only signal. Pair each evidence state with a label and, where useful, an icon. Do not use “green means true” or “red means false” styling for an overall claim assessment.

## Typography

- Use **DM Sans** for navigation, controls, body copy, metadata, and data-dense content.
- Use **Playfair Display** sparingly for editorial page titles and major landing-page headlines.
- Keep body text comfortable to read on mobile; avoid long all-caps labels and low-contrast metadata.
- Use tabular numerals for dates and counts when they improve comparison.

## Layout and components

- Use a centered content column with a readable maximum width and consistent spacing scale.
- Keep the landing page focused: one clear description, one primary action, a short process explanation, evidence examples, and limitations.
- Evidence cards should separate source title, publisher, publication date, retrieval date, excerpt, source link, and reviewer interpretation.
- Use plain status labels such as “supports,” “contradicts,” “context,” and “not enough evidence.” Explain what the label refers to.
- Use visible focus indicators, descriptive form labels, inline error text, and keyboard-operable interactions.
- Motion should be brief and optional; honor `prefers-reduced-motion`.

## Content tone

Write in direct, neutral language. Show what is known, what is uncertain, and when a source was published. Do not use “truth score,” “100% verified,” or language that makes an automated result sound like medical advice.

## Imagery and trust cues

- Prefer diagrams, source excerpts, and product interface examples over generic doctor or patient stock photography.
- Do not use fabricated partner logos, awards, user counts, testimonials, certifications, or institutional seals.
- Do not imply endorsement by a health organization, government body, journal, or source publisher.

## Responsive and accessibility requirements

- Design for narrow screens first; evidence details must remain readable without horizontal scrolling.
- Meet WCAG 2.2 AA contrast targets for text and interactive controls.
- Use semantic headings, landmarks, accessible names, and announced status/error messages.
- Keep charts and color-coded evidence states understandable to screen-reader and color-vision users.
