/**
 * The one easing curve for movement on the site (ease-out quart): fast start, long soft landing.
 * The same curve is the default for every CSS transition (`--default-transition-timing-function` in theme.css).
 */
const EASE_OUT = [0.25, 1, 0.5, 1] as const;

/** Length of a scroll-in entrance (Reveal, counters, meter bars). */
const ENTRANCE_SECONDS = 1.2;

/** Delay between staggered siblings. */
const STEP_SECONDS = 0.15;

export { EASE_OUT, ENTRANCE_SECONDS, STEP_SECONDS };
