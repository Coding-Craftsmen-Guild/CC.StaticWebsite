import { GridColumnContainer, Reveal, Section } from "@repo/ui";
import type { PersonData } from "../../../data/page-content";
import PeopleCarousel from "../../people-carousel";
import TextSection from "../text-section";

interface PeopleSectionProps {
  tag: string;
  heading: string;
  paragraph: string;
  people: PersonData[];
}

const PeopleSection: React.FC<PeopleSectionProps> = ({ tag, heading, paragraph, people }) => {
  return (
    <Section py="2xl" className="gap-y-md">
      <GridColumnContainer colSpan={12}>
        <TextSection py="none" tag={tag} heading={heading} paragraph={paragraph} />
      </GridColumnContainer>
      <GridColumnContainer colSpan={12}>
        <Reveal step={3}>
          <PeopleCarousel people={people} />
        </Reveal>
      </GridColumnContainer>
    </Section>
  );
};

export default PeopleSection;
