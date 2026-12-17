import NextLink from "next/link";
import {
  ButtonsContainer,
  Card,
  CardContent,
  CardCtaLink,
  CardGrid,
  CardImage,
  CardOverlay,
  GridColumnContainer,
  Reveal,
  Section,
  Tag,
} from "@repo/ui";
import type { ButtonData, PortfolioCardData } from "../../../data/page-content";
import TextSection from "../text-section";
import GuildEmblem from "../../guild-emblem";
import DataButton from "../../data-button";

interface PortfolioSectionProps {
  tag: string;
  heading: string;
  paragraph: string;
  cards: PortfolioCardData[];
  button: ButtonData;
}

const imageFallback = <GuildEmblem className="h-16" />;

const PortfolioSection: React.FC<PortfolioSectionProps> = ({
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
          {cards.map((card) => (
            <Card key={card.title} interactive={Boolean(card.href)}>
              <CardOverlay>
                <Tag variant="small" label={card.tag} />
              </CardOverlay>
              <CardImage src={card.image} fallback={imageFallback} />
              <CardContent title={card.title} description={card.description} />
              <CardCtaLink
                label="Explore the work"
                href={card.href}
                context={card.title}
                linkComponent={NextLink}
              />
            </Card>
          ))}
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

export default PortfolioSection;
