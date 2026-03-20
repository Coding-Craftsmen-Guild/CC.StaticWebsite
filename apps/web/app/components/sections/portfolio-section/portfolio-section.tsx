import {
  Button,
  ButtonsContainer,
  Card,
  CardContent,
  CardCtaLink,
  CardImage,
  GridColumnContainer,
  Section,
  Tag,
} from "@repo/ui";
import type { ButtonData, PortfolioCardData } from "../../../data/page-content";
import TextSection from "../text-section";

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

  return (
    <Section py="2xl" className="gap-md">
      <GridColumnContainer colSpan={12}>
        <TextSection py="none" tag={tag} heading={heading} paragraph={paragraph} />
      </GridColumnContainer>
      <GridColumnContainer colSpan={12}>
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
      </GridColumnContainer>
      <GridColumnContainer colSpan={12}>
        <ButtonsContainer>
          <Button color={button.color} variant={button.variant}>
            {button.label}
            {ButtonIcon && <ButtonIcon size={15} />}
          </Button>
        </ButtonsContainer>
      </GridColumnContainer>
    </Section>
  );
};

export default PortfolioSection;
