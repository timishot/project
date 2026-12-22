import type Lenis from "lenis";

/** Shared scroll state: the hanging cloths read `velocity` to know how hard to sway. */
export const scroll: { lenis: Lenis | null; velocity: number } = {
  lenis: null,
  velocity: 0,
};

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
