"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { cn } from "../../lib/utils";
import { EASE_OUT, ENTRANCE_SECONDS, STEP_SECONDS } from "../../lib/motion";
import { usePrefersReducedMotion } from "../../lib/use-reduced-motion";

interface CountUpProps {
  /** The figure as written, e.g. "52k hrs", "99.98%", "4.8 / 5", "1,200+". Its first number counts up. */
  value: string;
  /** Delay in steps of 150ms, like Reveal. */
  step?: 0 | 1 | 2 | 3 | 4 | 5;
  className?: string;
}

// The first number in the text, with its thousands separators and decimals.
const NUMBER = /\d[\d,]*(?:\.\d+)?/;

const format = (current: number, decimals: number, grouped: boolean) =>
  grouped
    ? current.toLocaleString("en", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : current.toFixed(decimals);

/**
 * A figure that counts up from zero the first time it scrolls into view.
 * The server renders the final text, so it reads correctly without JavaScript; screen readers
 * get the final text only, never the frames.
 */
const CountUp: React.FC<CountUpProps> = ({ value, step = 0, className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    const match = value.match(NUMBER);
    if (!node || !match || reduced) return;
    const raw = match[0];
    const target = Number(raw.replace(/,/g, ""));
    const decimals = raw.split(".")[1]?.length ?? 0;
    const grouped = raw.includes(",");
    const before = value.slice(0, match.index);
    const after = value.slice((match.index ?? 0) + raw.length);
    const render = (current: number) => {
      node.textContent = before + format(current, decimals, grouped) + after;
    };

    if (!inView) {
      render(0);
      return;
    }
    const controls = animate(0, target, {
      duration: ENTRANCE_SECONDS * 1.5,
      ease: EASE_OUT,
      delay: step * STEP_SECONDS,
      onUpdate: render,
    });
    return () => controls.stop();
  }, [inView, reduced, step, value]);

  return (
    // The global `span` rule sets its own size and color; the figure takes its parent's type instead.
    <span className={cn("[font:inherit] text-inherit", className)}>
      <span ref={ref} aria-hidden="true" className="[font:inherit] text-inherit">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
};

export { CountUp };
export type { CountUpProps };
