import NextLink from "next/link";
import {
  ButtonsContainer,
  Card,
  CardContent,
  CardCtaLink,
  CardGrid,
  CardIcon,
  GridColumnContainer,
  Reveal,
  Section,
} from "@repo/ui";
import type { ButtonData, CraftCardData } from "../../../data/page-content";
import TextSection from "../text-section";
import DataButton from "../../data-button";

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
  return (
    <Section py="2xl" className="gap-y-md">
      <GridColumnContainer colSpan={12}>
        <TextSection py="none" tag={tag} heading={heading} paragraph={paragraph} />
      </GridColumnContainer>
      <GridColumnContainer colSpan={12}>
        <CardGrid columns={3}>
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Card key={card.title} interactive={Boolean(card.href)}>
                <CardIcon>
                  <Icon size={20} aria-hidden="true" />
                </CardIcon>
                <CardContent title={card.title} description={card.description} />
                <CardCtaLink
                  label="Explore craft"
                  href={card.href}
                  context={card.title}
                  linkComponent={NextLink}
                />
              </Card>
            );
          })}
        </CardGrid>
      </GridColumnContainer>
      <GridColumnContainer colSpan={12}>
        <Reveal>
          <ButtonsContainer>
            <DataButton button={button} />
          </ButtonsContainer>
        </Reveal>
      </GridColumnContainer>
    </Section>
  );
};

export default CardListingSection;
