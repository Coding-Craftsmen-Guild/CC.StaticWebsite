import { cva, type VariantProps } from "class-variance-authority";
import NextLink from "next/link";
import { Button, ButtonsContainer, GridColumnContainer, Reveal, Section, Tag, cn } from "@repo/ui";
import type { SectionProps } from "@repo/ui";
import type { ButtonData } from "../../../data/page-content";

const textSectionVariants = cva("flex flex-col gap-md", {
  variants: {
    textAlign: {
      left: "",
      center: "text-center items-center",
    },
  },
  defaultVariants: {
    textAlign: "left",
  },
});

interface TextSectionProps extends VariantProps<typeof textSectionVariants> {
  tag: string;
  heading: string;
  paragraph: string;
  button?: ButtonData;
  py?: SectionProps["py"];
}

const TextSection: React.FC<TextSectionProps> = ({
  tag,
  heading,
  paragraph,
  button,
  py = "2xl",
  textAlign,
}) => {
  return (
    <Section py={py}>
      <GridColumnContainer colSpan={12} className={cn(textSectionVariants({ textAlign }))}>
        <Reveal>
          <Tag label={tag} />
        </Reveal>
        <Reveal as="h2" step={1}>
          {heading}
        </Reveal>
        <Reveal step={2} className="flex flex-col gap-sm">
          {paragraph.split("\n\n").map((text, i) => (
            <p key={i} className="max-w-measure">
              {text}
            </p>
          ))}
        </Reveal>
        {button && (
          <Reveal step={3}>
            <ButtonsContainer>
              {button.href ? (
                <Button asChild color={button.color} variant={button.variant}>
                  <NextLink href={button.href}>{button.label}</NextLink>
                </Button>
              ) : (
                <Button color={button.color} variant={button.variant}>
                  {button.label}
                </Button>
              )}
            </ButtonsContainer>
          </Reveal>
        )}
      </GridColumnContainer>
    </Section>
  );
};

export default TextSection;
export type { TextSectionProps };
