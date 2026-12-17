import NextImage from "next/image";
import { GridColumnContainer, GridRowContainer, Reveal, cn } from "@repo/ui";
import type { SectionProps, GridRowContainerProps } from "@repo/ui";
import type { ButtonData } from "../../../data/page-content";
import TextSection from "../text-section";

interface TextImageSectionProps {
  tag: string;
  heading: string;
  paragraph: string;
  button?: ButtonData;
  py?: SectionProps["py"];
  imageSrc: string;
  imagePosition?: "left" | "right";
  bgColor?: GridRowContainerProps["bgColor"];
  border?: GridRowContainerProps["border"];
}

const TextImageSection: React.FC<TextImageSectionProps> = ({
  tag,
  heading,
  paragraph,
  button,
  py,
  imageSrc,
  imagePosition = "right",
  bgColor = "background-elevated",
  border = "none",
}) => {
  return (
    <GridRowContainer stacked bgColor={bgColor} border={border} className="md:gap-x-xl">
      <GridColumnContainer colSpan={6} className={cn(imagePosition === "left" && "md:order-2")}>
        <TextSection tag={tag} heading={heading} paragraph={paragraph} button={button} py={py} />
      </GridColumnContainer>
      <GridColumnContainer
        colSpan={6}
        className={cn("flex items-center pb-2xl md:pb-0", imagePosition === "left" && "md:order-1")}
      >
        <Reveal step={1} className="w-full">
          <NextImage
            src={imageSrc}
            alt=""
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto rounded-sm"
          />
        </Reveal>
      </GridColumnContainer>
    </GridRowContainer>
  );
};

export default TextImageSection;
export type { TextImageSectionProps };
