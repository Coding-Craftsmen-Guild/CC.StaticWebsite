import NextLink from "next/link";
import { Button, ButtonsContainer, GridColumnContainer, Section, Tag } from "@repo/ui";
import type { ButtonData } from "../../../data/page-content";
import VideoPopup from "../../video-popup";
import type { LucideIcon } from "lucide-react";
import React from "react";

interface HeroBannerProps {
  tag: string;
  heading: string;
  paragraph: string;
  buttons: ButtonData[];
}

const HeroBannerSection: React.FC<HeroBannerProps> = ({
  tag,
  heading,
  paragraph,
  buttons,
}) => {
  const headingLines = heading.split("\n");

  return (
    <Section py="3xl" className="min-h-screen text-center">
      <GridColumnContainer colSpan={12} className="flex flex-col justify-center items-center gap-md">
        <Tag label={tag} />
        <h1>
          {headingLines.map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i < headingLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </h1>
        <p className="max-w-measure">{paragraph}</p>
        <ButtonsContainer className="flex-col sm:flex-row">
          {buttons?.map((button, index) => {
            const ButtonIcon = button.icon as LucideIcon | undefined;
            const content = (
              <>
                {ButtonIcon && <ButtonIcon className="size-4" aria-hidden="true" />}
                {button.label}
              </>
            );
            if (button.videoSrc) {
              return (
                <VideoPopup
                  key={index}
                  src={button.videoSrc}
                  label={button.label}
                  color={button.color}
                  variant={button.variant}
                >
                  {content}
                </VideoPopup>
              );
            }
            return button.href ? (
              <Button key={index} asChild color={button.color} variant={button.variant}>
                <NextLink href={button.href}>{content}</NextLink>
              </Button>
            ) : (
              <Button key={index} color={button.color} variant={button.variant}>
                {content}
              </Button>
            );
          })}
        </ButtonsContainer>
      </GridColumnContainer>
      <div
        aria-hidden="true"
        className="absolute bottom-lg left-1/2 -translate-x-1/2 flex flex-col items-center gap-xs"
      >
        <div className="w-px h-lg bg-linear-to-b from-brand-primary/80 to-transparent" />
        <span className="text-2xs text-foreground-light tracking-widest">SCROLL</span>
      </div>
    </Section>
  );
};

export default HeroBannerSection;
