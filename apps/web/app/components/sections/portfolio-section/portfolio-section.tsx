import NextImage from "next/image";
import NextLink from "next/link";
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

const imageFallback = (
  <NextImage src="/imagery/logo.webp" alt="" width={64} height={64} />
);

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
          {cards.map((card) => (
            <li key={card.title} className="col-span-12 md:col-span-6 lg:col-span-4 flex">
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
            </li>
          ))}
        </ul>
      </GridColumnContainer>
      <GridColumnContainer colSpan={12}>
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
      </GridColumnContainer>
    </Section>
  );
};

export default PortfolioSection;
