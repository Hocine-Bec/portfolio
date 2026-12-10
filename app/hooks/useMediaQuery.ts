import { useSyncExternalStore } from "react";

/** Whether a media query matches, kept in sync. `fallback` is used while pre-rendering, where there is no window. */
export function useMediaQuery(query: string, fallback = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}

export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
/** The side-by-side layouts (header menu, project panels, hero) start at 1021px. */
export const useIsWide = () => useMediaQuery("(min-width: 1021px)", true);
