export type Lang = "en" | "bn";

/** A bilingual string. Digits inside are always Western numerals (0-9). */
export interface L10n {
  en: string;
  bn: string;
}

export interface SolutionStep {
  title: L10n;
  body: L10n;
}

export interface ConceptBlock {
  /** The transferable tool/technique name. */
  title: L10n;
  /** Short intuition. */
  intro: L10n;
  /** Key ideas, each a bullet. */
  points: L10n[];
  /** A tiny worked example (optional). */
  example?: L10n;
}

export interface Problem {
  id: string; // e.g. "chattogram-hs-1"
  year: number;
  roundId: string;
  problemNo: number;
  category: "Higher Secondary";
  difficulty: 1 | 2 | 3 | 4 | 5;
  minutes: number;
  /** Tool tags used for topic tracks. */
  topics: string[];
  statement: L10n;
  answer: { value: string; note: L10n };
  concept: ConceptBlock;
  /** 4 staged Socratic hints: restate -> tool -> first move -> crux. */
  hints: L10n[];
  solution: { steps: SolutionStep[]; finalAnswer: L10n };
  pitfalls?: L10n[];
  transfer?: { problem: L10n; answer: L10n };
  related?: string[];
  /** True only after the answer has been independently verified with code. */
  verified: boolean;
}

export interface Round {
  id: string;
  year: number;
  /** Display order, 1..8. */
  index: number;
  name: L10n;
  date: string; // e.g. "2026-01-17"
  kind: "regional" | "national";
}

export interface Topic {
  id: string;
  name: L10n;
}
