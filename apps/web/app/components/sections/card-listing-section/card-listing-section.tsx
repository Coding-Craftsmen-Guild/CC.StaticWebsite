import {
  Button,
  ButtonsContainer,
  Card,
  CardContent,
  CardCtaLink,
  CardIcon,
  GridColumnContainer,
  Section,
} from "@repo/ui";
import type { ButtonData, CraftCardData } from "../../../data/page-content";
import TextSection from "../text-section";

interface CardListingSectionProps {
  tag: string;
  heading: string;
  paragraph: string;
  cards: CraftCardData[];
  button: ButtonData;
}

const CardListingSection: React.FC<CardListingSectionProps> = ({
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

export default CardListingSection;
