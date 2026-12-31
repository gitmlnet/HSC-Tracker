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

/** 1 = recall a tool, 2 = one idea to apply, 3 = a foundational insight. */
export type ConceptDepth = 1 | 2 | 3;

export interface ConceptCheck {
  q: L10n;
  options: L10n[];
  /** Index of the correct option. */
  answer: number;
  /** Shown after a correct answer. */
  explain: L10n;
}

export interface TermDef { term: L10n; meaning: L10n; example?: L10n; /** If set, the term links to /#/concept/<slug>. */ slug?: string; }
export interface LessonStep { title: L10n; body: L10n; example?: L10n; }

export type ConceptVisual = { kind: "factor-pairs"; items: { n: number }[] };

export interface ConceptBlock {
  /** The transferable tool/technique name. */
  title: L10n;
  /** Short intuition. */
  intro: L10n;
  /** Key ideas, each a bullet. */
  points: L10n[];
  /** A tiny worked example (optional). */
  example?: L10n;
  depth?: ConceptDepth;
  /** What this builds on, shown as small chips. */
  prereq?: L10n[];
  /** "Why it is true" moves, concrete first. */
  why?: L10n[];
  /** A foundation mini-lesson for a student who has not met the prerequisites. */
  ifNew?: L10n[];
  /** One ungraded self-check. */
  check?: ConceptCheck;
  /** Formal statement, shown last. */
  formal?: L10n;
  terms?: TermDef[];
  lesson?: LessonStep[];
  traps?: L10n[];
  checks?: ConceptCheck[];
  visual?: ConceptVisual;
}

export type Category = "Primary" | "Junior" | "Secondary" | "Higher Secondary";

export interface Problem {
  id: string; // e.g. "chattogram-hs-1"
  year: number;
  roundId: string;
  problemNo: number;
  category: Category;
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
