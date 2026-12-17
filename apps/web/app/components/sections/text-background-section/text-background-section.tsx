import NextImage from "next/image";
import { GridRowContainer, GridColumnContainer, cn } from "@repo/ui";
import type { MediaProp, SectionProps, GridRowContainerProps } from "@repo/ui";
import type { ButtonData } from "../../../data/page-content";
import TextSection from "../text-section";

interface TextBackgroundSectionProps {
  tag: string;
  heading: string;
  paragraph: string;
  button?: ButtonData;
  py?: SectionProps["py"];
  backgroundImageSrc: string;
  bgColor?: GridRowContainerProps["bgColor"];
  border?: GridRowContainerProps["border"];
}

const TextBackgroundSection: React.FC<TextBackgroundSectionProps> = ({
  tag,
  heading,
  paragraph,
  button,
  py,
  backgroundImageSrc,
  bgColor = "background",
  border = "top",
}) => {
  const BgImage = ({ className }: { className?: string }) => (
    <NextImage src={backgroundImageSrc} alt="" fill className={cn("object-cover", className)} />
  );
  const media: MediaProp = { kind: "image", component: BgImage };

  return (
    <GridRowContainer stacked bgColor={bgColor} border={border} media={media}>
      <GridColumnContainer colSpan={{ base: 12, lg: 8 }} className="lg:col-start-3">
        <TextSection
          tag={tag}
          heading={heading}
          paragraph={paragraph}
          button={button}
          py={py}
          textAlign="center"
        />
      </GridColumnContainer>
    </GridRowContainer>
  );
};

export default TextBackgroundSection;
export type { TextBackgroundSectionProps };
