import {
  Button,
  ButtonsContainer,
  Card,
  CardContent,
  CardCtaLink,
  CardIcon,
  Section,
  Tag,
} from "@repo/ui";
import type { MediaProp } from "@repo/ui";
import type { ButtonData, CraftCardData } from "../../../data/page-content";

interface CardListingSectionProps {
  tag: string;
  heading: string;
  paragraph: string;
  cards: CraftCardData[];
  button: ButtonData;
  bgImage: string;
}

const CardListingSection: React.FC<CardListingSectionProps> = ({
  tag,
  heading,
  paragraph,
  cards,
  button,
  bgImage,
}) => {
  const ButtonIcon = button.icon;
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
      <div className="grid grid-cols-12 gap-md">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title} className="col-span-4">
              <CardIcon>
                <Icon size={20} />
              </CardIcon>
              <CardContent title={card.title} description={card.description} />
              <CardCtaLink />
            </Card>
          );
        })}
      </div>
      <ButtonsContainer>
        <Button color={button.color} variant={button.variant}>
          {button.label}
          {ButtonIcon && <ButtonIcon size={15} />}
        </Button>
      </ButtonsContainer>
    </Section>
  );
};

export default CardListingSection;
