import {
  Button,
  ButtonsContainer,
  Card,
  CardContent,
  CardCtaLink,
  CardImage,
  Section,
  Tag,
} from "@repo/ui";
import type { ButtonData, PortfolioCardData } from "../../../data/page-content";

interface PortfolioSectionProps {
  tag: string;
  heading: string;
  paragraph: string;
  cards: PortfolioCardData[];
  button: ButtonData;
}

const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  tag,
  heading,
  paragraph,
  cards,
  button,
}) => {
  const ButtonIcon = button.icon;
  const paragraphLines = paragraph.split("\n");

  return (
    <Section
      bgColor="background-elevated"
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
        {cards.map((card) => (
          <Card key={card.title} className="col-span-4 relative">
            <div className="absolute left-lg top-lg flex gap-sm">
              <Tag variant="small" label={card.tag} />
            </div>
            <CardImage src={card.image} />
            <CardContent title={card.title} description={card.description} />
            <CardCtaLink label="Explore the work" />
          </Card>
        ))}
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

export default PortfolioSection;
