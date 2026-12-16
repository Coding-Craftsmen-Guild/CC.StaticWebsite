import NextLink from "next/link";
import {
  Avatar,
  Card,
  CardCtaLink,
  Carousel3D,
  GridColumnContainer,
  Reveal,
  Section,
} from "@repo/ui";
import type { PersonData } from "../../../data/page-content";
import TextSection from "../text-section";

interface PeopleSectionProps {
  tag: string;
  heading: string;
  paragraph: string;
  people: PersonData[];
}

const PeopleSection: React.FC<PeopleSectionProps> = ({
  tag,
  heading,
  paragraph,
  people,
}) => {
  return (
    <Section py="2xl" className="gap-y-md">
      <GridColumnContainer colSpan={12}>
        <TextSection py="none" tag={tag} heading={heading} paragraph={paragraph} />
      </GridColumnContainer>
      <GridColumnContainer colSpan={12}>
        <Reveal step={3}>
          <Carousel3D autoplay label="Guild craftsmen">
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
                <CardCtaLink
                  label="Explore profile"
                  href={person.href}
                  context={person.name}
                  linkComponent={NextLink}
                />
              </Card>
            ))}
          </Carousel3D>
        </Reveal>
      </GridColumnContainer>
    </Section>
  );
};

export default PeopleSection;
