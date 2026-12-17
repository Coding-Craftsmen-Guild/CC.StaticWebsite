import NextLink from "next/link";
import { Avatar, Card, CardCtaLink, Carousel3D } from "@repo/ui";
import type { PersonData } from "../../data/page-content";
import type { Member } from "../../data/types";

interface PeopleCarouselProps {
  people: PersonData[];
  /** Accessible name of the carousel. */
  label?: string;
  /** Cards visible from `lg` up. Use 1.5 in a narrow column, so a card and a half show. Default 3. */
  slidesPerView?: number;
}

/** Card props for a guild member. */
const toPerson = (member: Member): PersonData => ({
  name: member.name,
  role: member.role,
  bio: member.bio,
  href: `/members/${member.slug}`,
});

/**
 * The 3D carousel of craftsman cards, as on the homepage: a slow continuous glide like the logo
 * carousels; hovering it pauses. Wrap it in a Reveal when it is below the first screen.
 */
const PeopleCarousel: React.FC<PeopleCarouselProps> = ({ people, label = "Guild craftsmen", slidesPerView }) => (
  <Carousel3D autoplay continuous autoplaySpeed={10000} label={label} slidesPerView={slidesPerView}>
    {people.map((person) => (
      <Card key={person.name} interactive={Boolean(person.href)}>
        <div className="flex flex-row gap-md items-center">
          <div className="shrink-0">
            <Avatar name={person.name} className="size-20 text-xl" />
          </div>
          <div className="flex flex-col">
            <h3>{person.name}</h3>
            <p className="text-muted text-sm">{person.role}</p>
          </div>
        </div>
        <div className="flex flex-col gap-sm">
          <p className="text-foreground-light text-sm">{person.bio}</p>
        </div>
        <CardCtaLink label="Explore profile" href={person.href} context={person.name} linkComponent={NextLink} />
      </Card>
    ))}
  </Carousel3D>
);

export default PeopleCarousel;
export { toPerson };
