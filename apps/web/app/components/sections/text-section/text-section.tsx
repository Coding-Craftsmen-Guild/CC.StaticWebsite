import { Button, ButtonsContainer, GridColumnContainer, Section, Tag } from "@repo/ui";
import type { SectionProps } from "@repo/ui";
import type { ButtonData } from "../../../data/page-content";

interface TextSectionProps {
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
}) => {
  return (
    <Section py={py}>
      <GridColumnContainer colSpan={12} className="flex flex-col gap-md">
        <Tag label={tag} />
        <h2>{heading}</h2>
        <p className="whitespace-pre-line">{paragraph}</p>
        {button && (
          <ButtonsContainer>
            <Button color={button.color} variant={button.variant}>
              {button.label}
            </Button>
          </ButtonsContainer>
        )}
      </GridColumnContainer>
    </Section>
  );
};

export default TextSection;
