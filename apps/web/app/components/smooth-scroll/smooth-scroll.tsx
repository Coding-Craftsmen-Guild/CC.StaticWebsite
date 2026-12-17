"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/** Share of the distance to the wheel's target covered per frame: lower is softer and slower. */
const LERP = 0.09;
/** Scales each wheel notch, so one notch moves the page a little less than the browser default. */
const WHEEL_MULTIPLIER = 0.8;

/**
 * Smooth wheel scrolling for the whole page (Lenis): a wheel notch eases the
 * page to its target instead of jumping there. It drives the native scroll
 * position, so sticky elements, scroll-driven CSS and Motion's `useScroll`
 * keep working. Touch scrolling and keyboard scrolling stay native.
 *
 * Off under `prefers-reduced-motion`. Nested scroll areas (the preview dock,
 * tables, dropdowns) scroll natively, and the page stops while a modal dialog
 * locks it (`:root:has(dialog[open])` in theme.css).
 */
const SmoothScroll: React.FC = () => {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;

    const sync = () => {
      lenis?.destroy();
      lenis = reducedMotion.matches
        ? undefined
        : new Lenis({
            autoRaf: true,
            autoToggle: true,
            anchors: true,
            allowNestedScroll: true,
            stopInertiaOnNavigate: true,
            lerp: LERP,
            wheelMultiplier: WHEEL_MULTIPLIER,
          });
    };

    sync();
    reducedMotion.addEventListener("change", sync);
    return () => {
      reducedMotion.removeEventListener("change", sync);
      lenis?.destroy();
    };
  }, []);

  return null;
};

export default SmoothScroll;
