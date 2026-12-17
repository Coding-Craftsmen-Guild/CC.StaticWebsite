"use client";

import { MotionConfig, motion } from "motion/react";
import { EASE_OUT, ENTRANCE_SECONDS, STEP_SECONDS } from "../../lib/motion";

type RevealElement = "div" | "li" | "h2";

interface RevealProps {
  /** Element to render. Default `div`. */
  as?: RevealElement;
  /** Delay in steps of 150ms, to stagger siblings (tag, heading, text; cards in a row). */
  step?: 0 | 1 | 2 | 3 | 4 | 5;
  className?: string;
  children?: React.ReactNode;
}

// The distance is the `md` spacing step (24px). Motion animates numbers, not tokens.
const variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0 },
};

/**
 * A `motion.div` (or `li` / `h2`) that fades up once when it scrolls into view.
 * Under `prefers-reduced-motion` Motion drops the movement and keeps the fade.
 * `data-reveal` lets the page show the content when JavaScript is off (layout.tsx).
 */
const Reveal: React.FC<RevealProps> = ({ as = "div", step = 0, className, children }) => {
  // Every motion.<tag> takes these props; the cast keeps the union of tags from widening the type.
  const Component = motion[as] as typeof motion.div;

  return (
    <MotionConfig reducedMotion="user">
      <Component
        data-reveal=""
        className={className}
        variants={variants}
        initial="hidden"
        whileInView="shown"
        // Once, a little after the top edge clears the bottom of the viewport.
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: ENTRANCE_SECONDS, ease: EASE_OUT, delay: step * STEP_SECONDS }}
      >
        {children}
      </Component>
    </MotionConfig>
  );
};

export { Reveal };
export type { RevealProps, RevealElement };
