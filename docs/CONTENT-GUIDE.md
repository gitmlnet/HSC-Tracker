# CONTENT-GUIDE.md — Authoring & verification

## Golden rules
- Bilingual: provide `en` and `bn` for every human field.
- Digits: always 0-9 (Western) in BOTH languages. Never use Bengali numerals.
- Math: wrap inline math in `$...$`. Author TeX that also degrades readably in plain mode
  (avoid exotic macros; prefer \frac, \sqrt, ^, _, \cdot, \times, \le, \ge, \angle, \triangle).
- Accuracy: verify every numeric/geometric answer with code BEFORE setting `verified: true`.

## Problem record template (see src/content/types.ts)
- id: "<roundId>-hs-<n>" ; year ; roundId ; roundName{en,bn} ; problemNo ; category "Higher Secondary"
- difficulty (1-5), minutes, topics[] (tool tags)
- statement{en,bn}
- answer{ value (string), note{en,bn} }
- concept{ title{en,bn}, intro{en,bn}, points:{en,bn}[], example{en,bn} }
- hints: 4 staged {en,bn} (1 restate -> 2 name tool -> 3 first move -> 4 crux)
- solution{ steps:{title{en,bn}, body{en,bn}}[], finalAnswer{en,bn} }
- pitfalls: {en,bn}[] ; transfer{ problem{en,bn}, answer{en,bn} } ; related[] ; verified

## Verification workflow (reproducible)
Write a Python script that brute-forces or computes the answer independently, then confirm it
matches the authored answer. Examples already done for Chattogram HS:
- P1: identity (sum)^2 = sumsq + 2(pairwise sum) -> 110
- P2: search smallest n with n/2 square and n/3 cube -> 648
- P3: count numbers <=100 with odd divisor count -> perfect squares -> 10
- P4: brute force 1/x+1/y+1/z=1/2, x<=y<=z -> 10 solutions
- P5: simulate x3 mod 60 from 1 -> reached {1,3,9,27,21} -> 55 unreachable
- P6: n<400 perfect squares m^2 with tau(n)=m -> n in {1,9} -> sum 10
- P7: coordinate/angle-chase numeric solve -> angle ABD = 20 deg
- P8: coordinate geometry of square+incircle -> angle KOP = 45 deg (independent of P)

## Tone
Tight, clear, encouraging. Concept = the reusable tool. Solution = "why each step", not just
"what". Always name the transferable technique explicitly.
