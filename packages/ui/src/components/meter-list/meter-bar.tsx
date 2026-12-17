"use client";

import { MotionConfig, motion } from "motion/react";
import { EASE_OUT, ENTRANCE_SECONDS, STEP_SECONDS } from "../../lib/motion";
import { cn } from "../../lib/utils";

interface MeterBarProps {
  /** Width class of the fill, e.g. `w-7/20`. */
  widthClassName: string;
  /** Position in the list, to stagger the bars. */
  index: number;
}

/** The accent fill of a meter: grows from the left the first time it scrolls into view. */
const MeterBar: React.FC<MeterBarProps> = ({ widthClassName, index }) => (
  <MotionConfig reducedMotion="user">
    <motion.div
      data-reveal=""
      className={cn("h-full origin-left rounded-sm bg-brand-primary", widthClassName)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: ENTRANCE_SECONDS * 1.5, ease: EASE_OUT, delay: Math.min(index, 5) * STEP_SECONDS }}
    />
  </MotionConfig>
);

export { MeterBar };
