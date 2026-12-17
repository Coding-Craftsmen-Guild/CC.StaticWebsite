"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "../../lib/utils";

interface StackedSectionProps {
  className?: string;
  children?: React.ReactNode;
}

/** How dark a section gets once the next one covers it completely. */
const COVERED_OPACITY = 0.6;

/**
 * A page section that stays in place while the next one slides up over it,
 * like cards laid on a pile. Wrap each full-width section of a page; the
 * sections must have an opaque background. The last child of its parent is
 * never held (nothing comes after it to cover it), so the last section of a
 * page scrolls into the footer as usual.
 *
 * A section taller than the screen scrolls normally until its bottom edge
 * reaches the bottom of the screen and only then stays, so none of its content
 * is covered before it was shown. While it is covered it darkens.
 *
 * From `md` up only, and not under `prefers-reduced-motion`: there the
 * sections scroll as usual.
 */
const StackedSection: React.FC<StackedSectionProps> = ({ className, children }) => {
  // A zero-height marker in normal flow: it keeps the section's own place in the page while the section is stuck.
  const markerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ height: 0, pinned: false });
  const { scrollY } = useScroll();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const measure = () => {
      const height = section.offsetHeight;
      stateRef.current = { height, pinned: getComputedStyle(section).position === "sticky" };
      section.style.setProperty("--stack-top", `min(0px, calc(100vh - ${height}px))`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  /** How far the section has scrolled past the point where it sticks, in px. */
  const scrolledPast = () => {
    const marker = markerRef.current;
    const { height, pinned } = stateRef.current;
    if (!marker || !pinned || height === 0) return 0;
    return -marker.getBoundingClientRect().top - Math.max(0, height - window.innerHeight);
  };

  const scrimOpacity = useTransform(scrollY, () => {
    // Nothing is measured on the server or before the first layout: no scrim.
    const { height, pinned } = stateRef.current;
    if (!pinned || height === 0) return 0;
    const visible = Math.min(height, window.innerHeight);
    return Math.min(1, Math.max(0, scrolledPast() / visible)) * COVERED_OPACITY;
  });

  // Focus moving into a covered section (Shift+Tab, a skip link) would land behind
  // the section on top of it: scroll back so the focused element is on screen.
  const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    const past = scrolledPast();
    if (past <= 0) return;
    const { height } = stateRef.current;
    const visibleBottom = Math.min(height, window.innerHeight) - past;
    const target = event.target.getBoundingClientRect();
    if (target.bottom <= visibleBottom) return;
    window.scrollBy({ top: -(target.bottom - visibleBottom) - window.innerHeight / 4 });
  };

  return (
    <>
      <div ref={markerRef} aria-hidden="true" />
      <div
        ref={sectionRef}
        onFocus={handleFocus}
        // --stack-top is set from the measured height: 0 for a short section, negative for a tall one.
        className={cn("relative md:motion-safe:not-last:sticky md:motion-safe:not-last:top-(--stack-top)", className)}
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden bg-media-scrim-strong md:motion-safe:block"
          style={{ opacity: scrimOpacity }}
        />
      </div>
    </>
  );
};

export { StackedSection };
export type { StackedSectionProps };
