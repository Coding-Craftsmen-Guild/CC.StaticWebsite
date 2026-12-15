import NextLink from "next/link";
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
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <li key={card.title} className="col-span-12 md:col-span-6 lg:col-span-4 flex">
                <Card interactive={Boolean(card.href)} className="w-full">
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
              </li>
            );
          })}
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

export default CardListingSection;
