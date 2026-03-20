import { Button, ButtonsContainer, Section, type SectionProps, Tag } from "@repo/ui";
import type { ButtonData } from "../../../data/page-content";

type TextSectionProps = Omit<SectionProps, "children"> & {
  tag: string;
  heading: string;
  paragraph: string;
  button?: ButtonData;
};

const TextSection: React.FC<TextSectionProps> = ({
  tag,
  heading,
  paragraph,
  button,
  colSpan,
  ...sectionProps
}) => {
  return (
    <Section
      bgColor="background-elevated"
      py="2xl"
      className="grid grid-cols-12"
      {...sectionProps}
    >
      <Section colSpan={colSpan} className="flex flex-col gap-md">
        <Tag label={tag} />
        <h2>{heading}</h2>
        <p>{paragraph}</p>
        {button && (
          <ButtonsContainer>
            <Button color={button.color} variant={button.variant}>
              {button.label}
            </Button>
          </ButtonsContainer>
        )}
      </Section>
    </Section>
  );
};

export default TextSection;
