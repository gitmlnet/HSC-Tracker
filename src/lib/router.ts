import { useEffect, useState } from "react";

/** Current hash route as a path like "/round/chattogram" (always starts with "/"). */
export function useHashRoute(): string {
  const read = () => {
    const h = window.location.hash.replace(/^#/, "");
    return h.length ? h : "/";
  };
  const [route, setRoute] = useState<string>(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

/** Navigate to a path, e.g. navigate("/problem/chattogram-hs-1"). */
export function navigate(to: string): void {
  const target = to.startsWith("#") ? to : "#" + to;
  if (window.location.hash === target) return;
  window.location.hash = target;
  window.scrollTo({ top: 0, behavior: "auto" });
}

export function segments(route: string): string[] {
  return route.split("/").filter(Boolean);
}
