# ARCHITECTURE.md — Code structure & conventions

## Stack
React 19 + Vite + TypeScript. Custom CSS (CSS variables) design system. KaTeX. Hash router.
localStorage progress store. Static build -> dist/. Deploy Vercel from BDMO branch.

## Directory map
src/
  main.tsx              app entry
  App.tsx               shell + router
  styles/               global.css design tokens + components
  lib/
    router.ts           tiny hash router (useRoute)
    progress.ts         localStorage progress store + hooks
    math.ts             KaTeX render + TeX->plain fallback
    i18n.ts             language context (en/bn), digit guard
  content/
    types.ts            Problem, Round, etc.
    rounds.ts           round metadata (year-aware)
    problems/           one file per round: chattogram-2026.ts ...
    index.ts            aggregate + selectors
  components/            reusable UI (MathText, BilingualToggle, HintLadder, Timer, ProgressRing...)
  pages/                 Home, RoundPage, ProblemPage, ConceptCenter, MockTest, Progress, About

## Data flow
- Content is typed JSON/TS, imported, aggregated in content/index.ts.
- Routing via hash (#/, #/round/<id>, #/problem/<id>, #/mock, #/progress, #/about).
- Progress stored under localStorage key "bdmo.progress.v1"; shape: {status, visits, notes,
  reviewDue, streak, lastVisit}.

## Conventions
- No new runtime deps without reason; keep bundle small.
- All math via <MathText> (KaTeX). All user-facing strings via i18n with en+bn.
- Accessibility: focus outlines, aria labels, reduced-motion, AA contrast.
- Study-first: no purely decorative elements.
