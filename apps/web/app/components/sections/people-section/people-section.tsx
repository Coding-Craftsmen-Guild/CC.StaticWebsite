import {
  Avatar,
  Card,
  CardCtaLink,
  Carousel3D,
  GridColumnContainer,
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
    <Section py="2xl" className="gap-md">
      <GridColumnContainer colSpan={12}>
        <TextSection py="none" tag={tag} heading={heading} paragraph={paragraph} />
      </GridColumnContainer>
      <GridColumnContainer colSpan={12}>
        <Carousel3D>
          {people.map((person) => (
            <Card key={person.name}>
              <div className="flex flex-row gap-md items-center">
                <div className="shrink-0">
                  <Avatar name={person.name} className="w-20 h-20 text-xl" />
                </div>
                <div className="flex flex-col">
                  <h3>{person.name}</h3>
                  <label className="text-brand-primary">{person.role}</label>
                </div>
              </div>
              <div className="flex flex-col gap-sm">
                <p className="text-foreground-light text-sm">{person.bio}</p>
              </div>
              <CardCtaLink label="Explore Profile" />
            </Card>
          ))}
        </Carousel3D>
      </GridColumnContainer>
    </Section>
  );
};

export default PeopleSection;
