# ROADMAP.md — Milestones & multi-year plan

## Definition of Done (per problem)
- Bilingual statement + concept + 4 hints + full solution + pitfall + transfer.
- Answer verified with code; `verified: true`.
- Renders correctly with KaTeX; plain mode readable; digits Western.
- Progress tracking works; mobile + desktop fine.

## Phases
Phase 0 (now): docs + scaffold + design system + core loop.
Phase 1: Chattogram & Cumilla 2026 HS (8 problems) fully authored, verified, deployed (vertical
         slice; user reviews quality).
Phase 2: Remaining 6 regional rounds 2026 (48 problems) + National round 2026 (10 problems).
Phase 3: Previous years' BDMO Higher Secondary (needs source PDFs from user; system is year-aware
         so adding a year = add a data file + round metadata).
Phase 4: QA (accuracy audit, mobile, a11y, perf), mock test mode, review queue tuning, SEO,
         final deployment.

## Multi-year content ingestion checklist (when new source provided)
1. Add PDF under repo (or extract text).
2. Create src/content/problems/<year>-<round>.ts with typed records.
3. Verify each answer with code; mark verified.
4. Add round metadata (year, name, date, region) to src/content/rounds.ts.
5. Rebuild + deploy.

## Internal deadlines
- Phase 1 live: first.
- Phase 2 complete: after Phase 1 review approved.
- Phase 3: when sources arrive.
