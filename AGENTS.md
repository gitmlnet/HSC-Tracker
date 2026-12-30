# AGENTS.md — Project Memory (read me first)

This file is the persistent brain of this repository. Any new chat working here MUST read
this file, then the docs in `docs/`. Do not contradict decisions recorded here without
explicitly updating them.

## What this project is
A premium, study-first web trainer for **BDMO (Bangladesh Mathematical Olympiad) Higher
Secondary** questions. North-star goal of the learner: **secure the National round with a top
score while never neglecting regional rounds.** It teaches each problem as: **Concept →
Attempt (timer + staged Socratic hints) → Reveal (full bilingual solution) → Transfer
(mastery check) → Track (progress).**

It is inspired by Art of Problem Solving's rigor, but laser-focused and deadline-driven.

## Hard, locked decisions (do not silently change)
1. **Bilingual**: every problem is authored in **Bangla (bn)** and **English (en)** with a UI
   switch. See `docs/DECISIONS.md`.
2. **All digits are always Western/Arabic numerals (0-9)** in BOTH languages. Bangla text never
   uses Bengali numerals (০১২…). Enforced in content and UI.
3. **Multi-year**: content model is year-aware. 2026 is the first dataset; previous years will be
   added. Never hard-code "2026 only".
4. **National-first, regional-honored**: every round/section gets maximum care; archetypal
   "famous" problem patterns are emphasized.
5. **Study-first elite design**: elegant but every visual earns its place. No decorative clutter.
6. **Accuracy is non-negotiable**: every numeric/geometric answer is verified with code before
   shipping (see `docs/CONTENT-GUIDE.md`). A problem record is only `verified: true` then.
7. **Static, local-first**: no backend. Progress saved in the browser (localStorage) + export/
   import. Deployed on Vercel from the `BDMO` branch.
8. **Bilingual math integrity**: math is rendered with KaTeX from `$...$` segments; a "plain"
   accessibility toggle can convert TeX to readable text.

## Tech stack (actual)
- React 19 + Vite + TypeScript. Custom CSS design system (CSS variables, no Tailwind) for full
  control of the elite look. KaTeX for math. Hash-based router (works on static hosting without
  server rewrites). Progress via a small custom store (localStorage). No other runtime deps.
- Deploy: Vercel, project connected to repo `gitmlnet/HSC-Tracker`, branch `BDMO`.

## Repo map
- `AGENTS.md` — this file (project memory / rules).
- `docs/SPEC.md` — full product spec (vision, pedagogy, IA, design, content model, milestones).
- `docs/DECISIONS.md` — locked decisions + rationale + change log.
- `docs/CONTENT-GUIDE.md` — authoring template + bilingual rules + verification workflow.
- `docs/ROADMAP.md` — milestones, multi-year content plan, definition of done.
- `docs/ARCHITECTURE.md` — code structure, data flow, conventions.
- `docs/DEPLOYMENT.md` — Vercel live URL, project, deploy steps.
- `src/content/` — typed content: `types.ts`, `rounds.ts`, `problems/<round>.ts`.
- `src/` — app (components, pages, lib, styles).
- `papers/2026/bdmo-2026-regional-and-national.pdf` — SOURCE booklet (Bangla+English). Keep for verification.

## Verified Chattogram & Cumilla 2026 — Higher Secondary answers (source of truth)
1. Magic chest x+y+z=18, xy+yz+zx=107 -> k = x^2+y^2+z^2 = **110**
2. Smallest n with n/2 perfect square and n/3 perfect cube -> **648**
3. 100 boxes, lids toggled by divisors -> open = **10** (perfect squares <= 100)
4. Perfect boxes (V = total surface Area), integer sides 1<=x<=y<=z -> **10**
5. Magic clock (x3 mod 60 from 1), unreachable positions -> **55**
6. sqrt(n) = tau(n), n < 400, sum of such n -> **10** (n = 1, 9)
7. Quadrilateral angle chase (30,10,60,60) -> angle ABD = **20 degrees**
8. Square ABCD, inscribed circle, KFP//CP construction -> angle KOP = **45 degrees**

(Verification scripts are reproducible; see docs/CONTENT-GUIDE.md for the method. Re-verify any
new answer before marking verified.)

## How to run / build / deploy
- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build` (tsc --noEmit && vite build) -> outputs `dist/`
- Preview build: `npm run preview`
- Deploy: Vercel project `bdmo-ascend` (team vercel-be18). LIVE: https://bdmo-ascend.vercel.app
- See docs/DEPLOYMENT.md. Manual: `npx --yes vercel@latest deploy --prod --yes --name bdmo-ascend --token $VERCEL_TOKEN`

## Ground rules for future agents
- Read AGENTS.md + docs before editing.
- Keep answers verified; never ship an unverified numeric/geometric answer as "verified".
- Keep digits in English numerals in both languages.
- Keep the design study-first; reject purely decorative additions.
- Update docs/DECISIONS.md change-log when you change a locked decision.
- Do not push to `main`. Work on `BDMO`.

## Content status (2026) — continuously updated
- Chattogram & Cumilla HS: 8/8 done. Answers: 110, 648, 10, 10, 55, 10, 20 deg, 45 deg (all code-verified).
- Dhaka HS: 2 done so far -> `dhaka-hs-1` (primes p,p+2,p+4 -> sum = 3), `dhaka-hs-5` (sum gcd(k,2026) = 6075, since 2026=2*1013). Both code-verified.
  - Dhaka HS remaining: 2,3,4,6,7,8. NOTE: Dhaka HS-3 is IDENTICAL to Chattogram HS-6 (sqrt(n)=tau(n)) -> dedupe when authoring.
- All authored answers must pass a code check before `verified: true`.
- Dhaka HS COMPLETE 8/8. Answers: 1=3, 2=2, 3=10, 4=1, 5=6075, 6=27, 7=1, 8=16 (all code-verified; HS-8 ratio 45/106 so n-2m=16). HS-3 duplicates Chattogram HS-6 (both authored).
- National HS COMPLETE 10/10. Answers: 1=3/20, 2=2026, 3=PQ∥AB (proof), 4=112, 5=k=1, 6=Beta formula (I_1=4/15), 7=n=3, 8=(3,3,0)&(3,5,6), 9=S≡3 mod10 (S odd & ≡3 mod5, last digit 3), 10=NO such n (double count forces n=21, but srg(21,8,4,2) has non-integer eigenvalue multiplicities). All numeric answers code-verified.

- Vercel production branch locked to BDMO (was main); verified via API. Pushes to BDMO now build production.
