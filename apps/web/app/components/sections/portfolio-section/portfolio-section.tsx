import NextLink from "next/link";
import {
  Button,
  ButtonsContainer,
  Card,
  CardContent,
  CardCtaLink,
  CardImage,
  GridColumnContainer,
  Reveal,
  Section,
  Tag,
} from "@repo/ui";
import type { ButtonData, PortfolioCardData } from "../../../data/page-content";
import TextSection from "../text-section";
import GuildEmblem from "../../guild-emblem";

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
  const ButtonIcon = button.icon;
  const buttonContent = (
    <>
      {button.label}
      {ButtonIcon && <ButtonIcon size={15} aria-hidden="true" />}
    </>
  );

  return (
    <Section py="2xl" className="gap-y-md">
      <GridColumnContainer colSpan={12}>
        <TextSection py="none" tag={tag} heading={heading} paragraph={paragraph} />
      </GridColumnContainer>
      <GridColumnContainer colSpan={12}>
        <ul className="grid grid-cols-12 gap-md list-none">
          {cards.map((card, index) => (
            <Reveal
              as="li"
              key={card.title}
              step={(index % 3) as 0 | 1 | 2}
              className="col-span-12 md:col-span-6 lg:col-span-4 flex"
            >
              <Card interactive={Boolean(card.href)} className="w-full">
                <div className="absolute left-lg top-lg z-10 flex gap-sm pointer-events-none">
                  <Tag variant="small" label={card.tag} />
                </div>
                <CardImage src={card.image} fallback={imageFallback} />
                <CardContent title={card.title} description={card.description} />
                <CardCtaLink
                  label="Explore the work"
                  href={card.href}
                  context={card.title}
                  linkComponent={NextLink}
                />
              </Card>
            </Reveal>
          ))}
        </ul>
      </GridColumnContainer>
      <GridColumnContainer colSpan={12}>
        <Reveal>
          <ButtonsContainer>
            {button.href ? (
              <Button asChild color={button.color} variant={button.variant}>
                <NextLink href={button.href}>{buttonContent}</NextLink>
              </Button>
            ) : (
              <Button color={button.color} variant={button.variant}>
                {buttonContent}
              </Button>
            )}
          </ButtonsContainer>
        </Reveal>
      </GridColumnContainer>
    </Section>
  );
};

export default PortfolioSection;
