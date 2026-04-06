import type { TextImageSectionProps } from "../../components/sections/text-image-section";
import type { TextBackgroundSectionProps } from "../../components/sections/text-background-section";
import philosophyData from "./philosophy-content.json";

const imageUrl = (query: string) => {
  const seed = query.replace(/\s+/g, "-").toLowerCase().slice(0, 40);
  return `https://picsum.photos/seed/${seed}/1200/800`;
};

const s = (id: string) => philosophyData.sections.find((section) => section.id === id)!;

type TextImageEntry = { style: "text_image" } & TextImageSectionProps;
type TextBackgroundEntry = { style: "full_background" } & TextBackgroundSectionProps;
export type PhilosophySectionEntry = TextImageEntry | TextBackgroundEntry;

export const philosophySections: PhilosophySectionEntry[] = [
  {
    style: "text_image",
    tag: s("origin").subtitle,
    heading: s("origin").title,
    paragraph: s("origin").content,
    imageSrc: imageUrl(s("origin").backgroundImage!.query),
    imagePosition: "right",
    bgColor: "background-elevated",
    border: "top",
  },
  {
    style: "full_background",
    tag: s("martin").subtitle,
    heading: s("martin").title,
    paragraph: s("martin").content,
    backgroundImageSrc: imageUrl(s("martin").image!.query),
    bgColor: "background",
    border: "top",
  },
  {
    style: "text_image",
    tag: s("principles").subtitle,
    heading: s("principles").title,
    paragraph: s("principles").content,
    imageSrc: imageUrl(s("principles").backgroundImage!.query),
    imagePosition: "left",
    bgColor: "background-elevated",
    border: "top",
  },
  {
    style: "full_background",
    tag: s("guild").subtitle,
    heading: s("guild").title,
    paragraph: s("guild").content,
    backgroundImageSrc: imageUrl(s("guild").image!.query),
    bgColor: "background",
    border: "top",
  },
  {
    style: "text_image",
    tag: s("modern").subtitle,
    heading: s("modern").title,
    paragraph: s("modern").content,
    imageSrc: imageUrl(s("modern").backgroundImage!.query),
    imagePosition: "right",
    bgColor: "background-elevated",
    border: "top",
  },
];
