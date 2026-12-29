# SPEC.md — Product Specification

## 1. Vision
A focused, elite training cockpit for a student with the **BDMO Higher Secondary exam days
away**. Not a textbook, not a wiki — a guided trainer that makes the student understand the
concept first, attempt the real olympiad problem, and only then reveal a model solution, with
progress tracked. "AoPS-grade rigor, laser-focused, deadline-driven."

## 2. Learner & journey
Primary user: Class 11–12 student, 2–10 days before the exam, uneven strength, studies on phone
and laptop. Their real questions: What concept do I need? Do I get it? Can I do this exact
problem? Why did my attempt fail? What is the transferable trick?

Core loop: Learn (Concept) -> Attempt (Practice, timer + staged hints) -> Reveal (Solution) ->
Transfer (mastery check) -> Track (progress/mastery).

## 3. Pedagogy
- Decompose before solving: tag each problem to a few "tools".
- Worked example -> faded guidance (worked-example effect + fading).
- Staged Socratic hints (4 levels; never the answer up front).
- Retrieval practice + spaced review queue (1/3/7 days).
- Metacognition: after reveal, student records one takeaway.
- Two-language rigor with upright English digits.
- Show difficulty + time estimates for deadline planning.

## 4. Information architecture
- Home / Roadmap: deadline plan + big progress ring.
- Rounds: 8 cards (7 regional + National) with mastery %.
- Tracks (by topic): Number Theory, Algebra, Combinatorics, Geometry, Sequences, Functions/Calculus.
- Problem page: the core loop.
- Concept Center: reusable micro-lessons per tool.
- Mock Test: timed full paper, no hints, then scored review.
- Progress/Dashboard: mastery, streaks, review queue, notes, weak topics.
- About / How to use.

## 5. Content model
Typed records (see src/content/types.ts): id, year, roundId, roundName{en,bn}, problemNo,
category, difficulty 1-5, minutes, topics[], statement{en,bn}, answer{value,note}, concept{title,
intro,points[],example}, hints[]{en,bn}, solution{steps[],finalAnswer}, pitfalls[], transfer,
related[], verified.

## 6. Design system (study-first elite)
- Aesthetic: calm, scholarly, confident. Ink/navy base + warm amber accent; precise typography.
- Typography: elegant serif for headings/math, clean sans for UI.
- Math: KaTeX inline/display on a subtle "notebook" surface; "plain" accessibility toggle.
- Layout: generous whitespace, one primary action per screen; sticky hint ladder + timer.
- Motion: restrained, purposeful. Light+dark. Mobile-first. WCAG-AA. Reduced-motion support.
- Performance: static, fast, PWA-ready.

## 7. Tech stack
React 19 + Vite + TS, custom CSS design system, KaTeX, hash router, localStorage progress,
typed JSON content validated at build. Deploy on Vercel from `BDMO` branch.

## 8. Content production & accuracy
Author concept + staged hints + full bilingual solution. Verify every answer with code
(Python) before `verified: true`. Geometry gets rigorous written proofs (+ diagrams). Proofread
Bangla and English. Ship a vertical slice first, then scale.

## 9. Milestones
1. Docs + scaffold + design system + core loop skeleton.
2. Vertical slice: Chattogram & Cumilla HS fully authored + verified + deployed.
3. Remaining 6 regional (48) + National (10).
4. QA + polish + final deploy.

## 10. Non-goals (for now)
- User accounts / cloud sync (deferred; local-first).
- Non-HS categories (Primary/Junior/Secondary) — out of scope unless requested.
- AI chat tutoring inside the app (possible future; not now).
