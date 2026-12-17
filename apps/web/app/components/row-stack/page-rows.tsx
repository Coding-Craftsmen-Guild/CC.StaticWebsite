import NextLink from "next/link";
import { Button, FaqList, Reveal, StatList, StepList } from "@repo/ui";
import ListingSection from "../sections/listing-section";
import TestimonialCarousel from "../testimonial-carousel";
import type { Question, SectionCopy, Step } from "../../data/page-sections";
import type { TaggedTestimonial } from "../../data/queries";
import type { Stat } from "../../data/types";
import type { RowStackRow } from "./row-stack";

/** Builders for the rows several pages share. Each returns one RowStack row. */

interface Cta {
  text: string;
  label: string;
  href: string;
}

/** Headline figures, with an optional visual under them (meters, logos). */
const statsRow = (key: string, copy: SectionCopy, stats: Stat[], below?: React.ReactNode): RowStackRow => ({
  key,
  content: (
    <ListingSection {...copy}>
      <div className="flex flex-col gap-xl">
        <Reveal step={3}>
          <StatList items={stats} />
        </Reveal>
        {below}
      </div>
    </ListingSection>
  ),
});

/** Numbered steps, with an optional line and link to a page that goes deeper. */
const stepsRow = (key: string, copy: SectionCopy, steps: Step[], cta?: Cta): RowStackRow => ({
  key,
  content: (
    <ListingSection {...copy}>
      <div className="flex flex-col gap-lg">
        <Reveal step={3}>
          <StepList items={steps} columns={steps.length === 3 ? 3 : 4} />
        </Reveal>
        {cta && (
          <Reveal
            step={4}
            className="flex flex-col gap-y-sm border-t border-hairline pt-md md:flex-row md:items-center md:justify-between md:gap-x-xl"
          >
            <p className="max-w-measure">{cta.text}</p>
            <Button asChild className="shrink-0">
              <NextLink href={cta.href}>{cta.label}</NextLink>
            </Button>
          </Reveal>
        )}
      </div>
    </ListingSection>
  ),
});

const faqRow = (key: string, copy: SectionCopy, items: Question[]): RowStackRow => ({
  key,
  content: (
    <ListingSection {...copy}>
      <Reveal step={3} className="lg:w-9/12">
        <FaqList items={items} />
      </Reveal>
    </ListingSection>
  ),
});

const testimonialsRow = (
  key: string,
  copy: SectionCopy,
  testimonials: TaggedTestimonial[],
  label: string,
): RowStackRow => ({
  key,
  content: (
    <ListingSection {...copy}>
      <Reveal step={3}>
        <TestimonialCarousel testimonials={testimonials} label={label} />
      </Reveal>
    </ListingSection>
  ),
});

export { faqRow, statsRow, stepsRow, testimonialsRow };
