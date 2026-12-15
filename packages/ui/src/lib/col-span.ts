/**
 * Responsive column spans for the 12-track page grid.
 * Class strings are written out in full so Tailwind can see them.
 */

type ColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/** A number spans that many columns from `md` up and the full row below it. An object sets each breakpoint. */
type ResponsiveColSpan = ColSpan | { base?: ColSpan; sm?: ColSpan; md?: ColSpan; lg?: ColSpan };

const baseSpan: Record<ColSpan, string> = {
  1: "col-span-1", 2: "col-span-2", 3: "col-span-3", 4: "col-span-4",
  5: "col-span-5", 6: "col-span-6", 7: "col-span-7", 8: "col-span-8",
  9: "col-span-9", 10: "col-span-10", 11: "col-span-11", 12: "col-span-12",
};

const smSpan: Record<ColSpan, string> = {
  1: "sm:col-span-1", 2: "sm:col-span-2", 3: "sm:col-span-3", 4: "sm:col-span-4",
  5: "sm:col-span-5", 6: "sm:col-span-6", 7: "sm:col-span-7", 8: "sm:col-span-8",
  9: "sm:col-span-9", 10: "sm:col-span-10", 11: "sm:col-span-11", 12: "sm:col-span-12",
};

const mdSpan: Record<ColSpan, string> = {
  1: "md:col-span-1", 2: "md:col-span-2", 3: "md:col-span-3", 4: "md:col-span-4",
  5: "md:col-span-5", 6: "md:col-span-6", 7: "md:col-span-7", 8: "md:col-span-8",
  9: "md:col-span-9", 10: "md:col-span-10", 11: "md:col-span-11", 12: "md:col-span-12",
};

const lgSpan: Record<ColSpan, string> = {
  1: "lg:col-span-1", 2: "lg:col-span-2", 3: "lg:col-span-3", 4: "lg:col-span-4",
  5: "lg:col-span-5", 6: "lg:col-span-6", 7: "lg:col-span-7", 8: "lg:col-span-8",
  9: "lg:col-span-9", 10: "lg:col-span-10", 11: "lg:col-span-11", 12: "lg:col-span-12",
};

function colSpanClasses(span: ResponsiveColSpan): string[] {
  if (typeof span === "number") {
    return span === 12 ? [baseSpan[12]] : [baseSpan[12], mdSpan[span]];
  }
  const { base = 12, sm, md, lg } = span;
  return [baseSpan[base], sm && smSpan[sm], md && mdSpan[md], lg && lgSpan[lg]].filter(
    (c): c is string => Boolean(c)
  );
}

export { colSpanClasses };
export type { ColSpan, ResponsiveColSpan };
