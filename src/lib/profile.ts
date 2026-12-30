import { useSyncExternalStore } from "react";
import type { Category, L10n } from "../content/types";

export const CATEGORY_ORDER: Category[] = ["Primary", "Junior", "Secondary", "Higher Secondary"];

export const CATEGORY_LABELS: Record<Category, L10n> = {
  Primary: { en: "Primary", bn: "প্রাথমিক" },
  Junior: { en: "Junior", bn: "জুনিয়র" },
  Secondary: { en: "Secondary", bn: "মাধ্যমিক" },
  "Higher Secondary": { en: "Higher Secondary", bn: "উচ্চ মাধ্যমিক" },
};

export interface Profile {
  name: string;
  category: Category;
}

const KEY = "bdmo.profile.v1";
const DEFAULT: Profile = { name: "", category: "Higher Secondary" };

const isCategory = (x: string): x is Category => (CATEGORY_ORDER as string[]).includes(x);

function load(): Profile {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<Profile>;
      return {
        name: typeof p.name === "string" ? p.name.slice(0, 40) : "",
        category: typeof p.category === "string" && isCategory(p.category) ? p.category : DEFAULT.category,
      };
    }
  } catch {
    /* ignore */
  }
  return DEFAULT;
}

let state: Profile = load();
const listeners = new Set<() => void>();

function commit(next: Profile) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function useProfile(): Profile {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => {
        listeners.delete(cb);
      };
    },
    () => state,
    () => state
  );
}

export function setProfile(patch: Partial<Profile>) {
  commit({ ...state, ...patch });
}

export function resetProfile() {
  commit(DEFAULT);
}
