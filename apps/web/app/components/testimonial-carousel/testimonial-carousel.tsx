import NextLink from "next/link";
import { Avatar, Card, Carousel3D, Chip, ChipList } from "@repo/ui";
import { getCraft, type TaggedTestimonial } from "../../data/queries";

interface TestimonialCarouselProps {
  testimonials: TaggedTestimonial[];
  /** Accessible name of the carousel. */
  label?: string;
}

/**
 * Client quotes in the 3D carousel, two at a time. Each card ends with the crafts the
 * quote speaks for, as links to their pages. Wrap it in a Reveal below the first screen.
 */
const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({ testimonials, label = "Client testimonials" }) => (
  <Carousel3D autoplay continuous slidesPerView={2} autoplaySpeed={12000} label={label}>
    {testimonials.map((testimonial) => (
      <Card key={testimonial.text}>
        <blockquote className="flex-1 flex flex-col justify-center">
          <p className="text-lg text-foreground">&ldquo;{testimonial.text}&rdquo;</p>
        </blockquote>
        <div className="flex flex-row gap-sm items-center pt-md border-t border-hairline">
          <Avatar name={testimonial.name} size="lg" className="text-sm" />
          <div className="flex flex-col">
            <span className="font-semibold text-sm text-foreground">{testimonial.name}</span>
            <span className="text-xs text-muted">{testimonial.title}</span>
          </div>
        </div>
        <ChipList>
          {testimonial.crafts.map((slug) => {
            const craft = getCraft(slug);
            return craft ? (
              <li key={slug}>
                <Chip label={craft.name} href={`/crafts/${slug}`} linkComponent={NextLink} />
              </li>
            ) : null;
          })}
        </ChipList>
      </Card>
    ))}
  </Carousel3D>
);

export default TestimonialCarousel;
