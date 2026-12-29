# DECISIONS.md — Locked decisions & change log

Each entry: decision, rationale, date. Changing a locked decision requires a new entry here.

## D1. Bilingual Bangla + English with a UI switch
Rationale: booklet is bilingual; students vary. Every problem authored en+bn.
Status: LOCKED.

## D2. All digits are Western (0-9) in both languages
Rationale: user requirement; consistency in math; avoids Bengali numerals (০১২৩). A lint/
authoring rule enforces this (see CONTENT-GUIDE). UI never renders Bengali numerals.
Status: LOCKED.

## D3. Multi-year, year-aware content model
Rationale: user has 2026 now; previous years exist. Never hard-code 2026. `year` is a field on
each problem; rounds are keyed year+round.
Status: LOCKED.

## D4. National-first, regional-honored
Rationale: primary objective is a top National score; regional still fully covered. Emphasize
archetypal/famous patterns across rounds.
Status: LOCKED.

## D5. Study-first elite design (not decorative)
Rationale: user explicitly wants effectiveness/efficiency over fancy. Every visual must serve
learning. Custom CSS design system gives precise control.
Status: LOCKED.

## D6. Accuracy gate: verify before ship
Rationale: trust is everything for exam prep. Each answer verified by code; record `verified`.
Status: LOCKED.

## D7. Static, local-first, Vercel from BDMO branch
Rationale: zero-friction, free, fast. No backend/login for v1. Progress in localStorage + export/
import.
Status: LOCKED.

## D8. KaTeX rendering + plain fallback
Rationale: the user saw raw LaTeX in chat and disliked it. The site renders KaTeX; a plain toggle
gives readable fallback. Digits stay Western.
Status: LOCKED.

## Change log
- 2026-12-26: Initial decisions D1-D8 recorded (start of build).
