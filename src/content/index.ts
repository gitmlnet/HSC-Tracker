import type { Category, Problem } from "./types";
import { rounds, topics } from "./rounds";
import { chattogram2026 } from "./problems/chattogram-2026";
import { khulna2026 } from "./problems/khulna-2026";
import { chattogramJunior2026 } from "./problems/chattogram-junior-2026";
import { dhakaJunior2026 } from "./problems/dhaka-junior-2026";
import { sylhetJunior2026 } from "./problems/sylhet-junior-2026";
import { dhaka2026 } from "./problems/dhaka-2026";
import { national2026 } from "./problems/national-2026";
import { conceptExtras } from "./concept-depth";
import { conceptLessons } from "./concept-lessons";
import { conceptLessonsCg } from "./concept-lessons-cg";
import { conceptLessonsDh } from "./concept-lessons-dh";
import { conceptLessonsNt } from "./concept-lessons-nt";

const applyExtras = (p: Problem): Problem => {
  const extra = conceptExtras[p.id];
  const lesson = conceptLessons[p.id];
  const cg = conceptLessonsCg[p.id];
  const dh = conceptLessonsDh[p.id];
  const nt = conceptLessonsNt[p.id];
  const alias = p.id === "dhaka-hs-3" ? conceptLessons["chattogram-hs-6"] : undefined;
  if (!extra && !lesson && !cg && !dh && !nt && !alias) return p;
  return { ...p, concept: { ...p.concept, ...extra, ...lesson, ...cg, ...dh, ...nt, ...alias } };
};

export const allProblems: Problem[] = [...khulna2026, ...chattogramJunior2026, ...dhakaJunior2026, ...sylhetJunior2026, ...chattogram2026, ...dhaka2026, ...national2026].map(applyExtras);
export { rounds, topics };

export const getProblem = (id: string): Problem | undefined =>
  allProblems.find((p) => p.id === id);

export const getRound = (id: string) => rounds.find((r) => r.id === id);

export const problemsByRound = (roundId: string): Problem[] =>
  allProblems
    .filter((p) => p.roundId === roundId)
    .sort((a, b) => a.problemNo - b.problemNo);

export const problemsByTopic = (topicId: string): Problem[] =>
  allProblems.filter((p) => p.topics.includes(topicId));

export const roundProgress = (roundId: string) => {
  const list = problemsByRound(roundId);
  return { total: list.length };
};

export const topicNameOf = (id: string) =>
  topics.find((t) => t.id === id)?.name ?? { en: id, bn: id };


export const problemsIn = (cat: Category): Problem[] =>
  allProblems.filter((p) => p.category === cat);

export const problemsByRoundIn = (roundId: string, cat: Category): Problem[] =>
  problemsIn(cat)
    .filter((p) => p.roundId === roundId)
    .sort((a, b) => a.problemNo - b.problemNo);

export const problemsByTopicIn = (topicId: string, cat: Category): Problem[] =>
  problemsIn(cat).filter((p) => p.topics.includes(topicId));

export const roundsFor = (cat: Category) =>
  rounds.filter((r) => problemsIn(cat).some((p) => p.roundId === r.id));

export const topicsFor = (cat: Category) =>
  topics.filter((tp) => problemsIn(cat).some((p) => p.topics.includes(tp.id)));

export const statsIn = (cat: Category) => {
  const list = problemsIn(cat);
  return { total: list.length, verified: list.filter((p) => p.verified).length };
};

export const stats = () => {
  const total = allProblems.length;
  const verified = allProblems.filter((p) => p.verified).length;
  return { total, verified };
};

/** Problems sharing concepts with `id`. Uses curated `related` if present, else shared topics. */
export function relatedProblems(id: string, limit = 4): { problem: Problem; shared: string[] }[] {
  const base = getProblem(id);
  if (!base) return [];
  const cur = new Set(base.topics);
  const pool: Problem[] =
    base.related && base.related.length
      ? base.related.map((x) => getProblem(x)).filter((x): x is Problem => !!x)
      : allProblems.filter((p) => p.id !== id);
  return pool
    .map((p) => ({ problem: p, shared: p.topics.filter((tp) => cur.has(tp)) }))
    .filter((x) => x.shared.length > 0)
    .sort(
      (a, b) =>
        b.shared.length - a.shared.length ||
        a.problem.difficulty - b.problem.difficulty ||
        a.problem.problemNo - b.problem.problemNo
    )
    .slice(0, limit);
}
