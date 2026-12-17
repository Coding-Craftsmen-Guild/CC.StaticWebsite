"use client";

import { MotionConfig, motion } from "motion/react";
import { cn } from "../../lib/utils";

interface TechCloudFloatProps {
  /** Position in the cloud: sets the phase and pace, so neighbours never move together. */
  index: number;
  className?: string;
  children: React.ReactNode;
}

// The drift is the `2xs` spacing step (4px) up and back. Motion animates numbers, not tokens.
const DRIFT = 4;

/** One cloud term on a slow, endless float. Reduced motion keeps it still. */
const TechCloudFloat: React.FC<TechCloudFloatProps> = ({ index, className, children }) => (
  <MotionConfig reducedMotion="user">
    <motion.li
      className={cn("relative", className)}
      animate={{ y: [0, -DRIFT, 0, DRIFT * 0.5, 0] }}
      transition={{
        duration: 7 + (index % 5),
        delay: -((index * 1.7) % 7),
        ease: "easeInOut",
        repeat: Infinity,
      }}
    >
      {children}
    </motion.li>
  </MotionConfig>
);

export { TechCloudFloat };
