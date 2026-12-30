import type { Problem } from "./types";
import { rounds, topics } from "./rounds";
import { chattogram2026 } from "./problems/chattogram-2026";
import { dhaka2026 } from "./problems/dhaka-2026";
import { national2026 } from "./problems/national-2026";

export const allProblems: Problem[] = [...chattogram2026, ...dhaka2026, ...national2026];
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

export const stats = () => {
  const total = allProblems.length;
  const verified = allProblems.filter((p) => p.verified).length;
  return { total, verified };
};
