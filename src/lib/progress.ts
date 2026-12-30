import { useSyncExternalStore } from "react";

export type Status = "new" | "learning" | "solved" | "mastered";

export interface PState {
  status: Status;
  attempts: number;
  lastSeen: number;
  note: string;
}

export interface Progress {
  problems: Record<string, PState>;
}

const KEY = "bdmo.progress.v1";
const EMPTY: PState = { status: "new", attempts: 0, lastSeen: 0, note: "" };

function load(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw) as Progress;
      if (p && typeof p === "object" && p.problems) return p;
    }
  } catch {
    /* ignore */
  }
  return { problems: {} };
}

let state: Progress = load();
const listeners = new Set<() => void>();

function commit(next: Progress) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function getProblemState(id: string): PState {
  return state.problems[id] ?? EMPTY;
}

export function setStatus(id: string, status: Status) {
  const cur = getProblemState(id);
  commit({
    problems: {
      ...state.problems,
      [id]: { ...cur, status, lastSeen: Date.now() },
    },
  });
}

export function setNote(id: string, note: string) {
  const cur = getProblemState(id);
  commit({ problems: { ...state.problems, [id]: { ...cur, note, lastSeen: Date.now() } } });
}

export function bumpAttempt(id: string) {
  const cur = getProblemState(id);
  commit({ problems: { ...state.problems, [id]: { ...cur, attempts: cur.attempts + 1 } } });
}

export function resetAll() {
  commit({ problems: {} });
}

export function exportProgress(): string {
  return JSON.stringify(state, null, 2);
}

export function importProgress(json: string): boolean {
  try {
    const parsed = JSON.parse(json) as { problems?: Record<string, unknown> };
    const src = parsed && typeof parsed === "object" ? parsed.problems : null;
    if (!src || typeof src !== "object") return false;
    const valid = new Set<Status>(["new", "learning", "solved", "mastered"]);
    const problems: Record<string, PState> = {};
    for (const [id, raw] of Object.entries(src)) {
      const v = (raw ?? {}) as Partial<PState>;
      problems[id] = {
        status: v.status && valid.has(v.status) ? v.status : "new",
        attempts: Number.isFinite(v.attempts) ? (v.attempts as number) : 0,
        lastSeen: Number.isFinite(v.lastSeen) ? (v.lastSeen as number) : 0,
        note: typeof v.note === "string" ? v.note : "",
      };
    }
    commit({ problems });
    return true;
  } catch {
    return false;
  }
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

export function counts(): { solved: number; mastered: number; learning: number } {
  let solved = 0,
    mastered = 0,
    learning = 0;
  for (const k of Object.keys(state.problems)) {
    const s = state.problems[k].status;
    if (s === "solved") solved++;
    else if (s === "mastered") mastered++;
    else if (s === "learning") learning++;
  }
  return { solved, mastered, learning };
}
