import { useCallback, useState } from "react";

const STORAGE_KEY = "studyhub:recent";
const LIMIT = 4;

const readRecents = (): string[] => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
};

export const useRecents = () => {
  const [recents, setRecents] = useState<string[]>(readRecents);

  const remember = useCallback((id: string) => {
    setRecents((current) => {
      const next = [id, ...current.filter((entry) => entry !== id)].slice(0, LIMIT);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return { recents, remember };
};
