import { Button, ButtonsContainer, Section, Tag } from "@repo/ui";
import type { MediaProp } from "@repo/ui";
import type { ButtonData } from "../../../data/page-content";
import { LucideIcon } from "@menode_modules/lucide-react/dist/lucide-react";

interface HeroBannerProps {
  tag: string;
  heading: string;
  paragraph: string;
  buttons: ButtonData[];
  bgVideo: string;
}

const HeroBannerSection: React.FC<HeroBannerProps> = ({
  tag,
  heading,
  paragraph,
  buttons,
  bgVideo,
}) => {
  const headingLines = heading.split("\n");

  const media: MediaProp = { kind: "video", src: bgVideo };

  return (
    <Section
      bgColor="background"
      media={media}
      py="3xl"
      className="min-h-screen flex flex-col justify-center items-center gap-md text-center"
    >
      <Tag label={tag} />
      <h1>
        {headingLines.map((line, i) => (
          <span key={i}>
            {line}
            {i < headingLines.length - 1 && <br />}
          </span>
        ))}
      </h1>
      <p>{paragraph}</p>
      <ButtonsContainer>
        {buttons?.map((button, index) => {
          const ButtonIcon = button.icon as LucideIcon | undefined;
          return (
            <Button key={index} color={button.color} variant={button.variant}>
              {ButtonIcon && <ButtonIcon className="w-4 h-4" />}
              {button.label}
            </Button>
          );
        })}
      </ButtonsContainer>
      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
          <div className="w-px h-10 bg-linear-to-b from-brand-primary/80 to-transparent" />
          <span className="font-sans text-[10px] text-foreground-light tracking-[0.12em]">
            SCROLL
          </span>
        </div>
    </Section>
  );
};

export default HeroBannerSection;
