import {
  Avatar,
  Card,
  CardCtaLink,
  Carousel3D,
  Section,
  Tag,
} from "@repo/ui";
import type { MediaProp } from "@repo/ui";
import type { PersonData } from "../../../data/page-content";

interface PeopleSectionProps {
  tag: string;
  heading: string;
  paragraph: string;
  people: PersonData[];
  bgImage: string;
}

const PeopleSection: React.FC<PeopleSectionProps> = ({
  tag,
  heading,
  paragraph,
  people,
  bgImage,
}) => {
  const paragraphLines = paragraph.split("\n");

  const media: MediaProp = {
    kind: "image",
    imageRenderer: () => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={bgImage}
        alt=""
        className="w-full h-full object-cover grayscale opacity-30"
      />
    ),
  };

  return (
    <Section
      bgColor="background"
      media={media}
      border="top"
      py="2xl"
      className="flex flex-col gap-md"
    >
      <Tag label={tag} />
      <h2>{heading}</h2>
      <p>
        {paragraphLines.map((line, i) => (
          <span key={i}>
            {line}
            {i < paragraphLines.length - 1 && <br />}
          </span>
        ))}
      </p>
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
    </Section>
  );
};

export default PeopleSection;
