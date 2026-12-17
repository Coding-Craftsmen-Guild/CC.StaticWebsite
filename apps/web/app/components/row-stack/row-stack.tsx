import NextImage from "next/image";
import { GridColumnContainer, GridRowContainer, StackedSection } from "@repo/ui";
import type { MediaProp } from "@repo/ui";

interface RowStackRow {
  key: string;
  content: React.ReactNode;
}

interface RowStackProps {
  /** Page rows in order. Each one is placed in a GridRowContainer with a top rule. */
  rows: RowStackRow[];
  /** Background images for the media rows, used in turn. */
  images: string[];
  /** Whether the first row is plain (default) or has a background image. */
  start?: "plain" | "media";
  /** Each row stays in place while the next slides over it (StackedSection). Needs a row after the stack. */
  stacked?: boolean;
}

// One stable media object per image, so the Background component is not re-created on render.
const mediaCache = new Map<string, MediaProp>();

const imageMedia = (src: string): MediaProp => {
  const cached = mediaCache.get(src);
  if (cached) return cached;
  const media: MediaProp = {
    kind: "image",
    component: ({ className }) => <NextImage fill className={className} src={src} alt="" />,
  };
  mediaCache.set(src, media);
  return media;
};

/**
 * Rows that alternate between a plain elevated surface and a background image:
 * one with imagery, one without, down the page. Media rows are dark in both themes.
 */
const RowStack: React.FC<RowStackProps> = ({ rows, images, start = "plain", stacked }) => {
  const offset = start === "media" ? 0 : 1;
  return rows.map((row, index) => {
    const isMedia = images.length > 0 && (index + offset) % 2 === 0;
    const image = images[Math.floor(index / 2) % images.length];
    const section = (
      <GridRowContainer
        key={row.key}
        bgColor={isMedia ? "background" : "background-elevated"}
        border="top"
        media={isMedia && image ? imageMedia(image) : undefined}
      >
        <GridColumnContainer colSpan={12}>{row.content}</GridColumnContainer>
      </GridRowContainer>
    );
    return stacked ? <StackedSection key={row.key}>{section}</StackedSection> : section;
  });
};

export default RowStack;
export { imageMedia };
export type { RowStackRow };
