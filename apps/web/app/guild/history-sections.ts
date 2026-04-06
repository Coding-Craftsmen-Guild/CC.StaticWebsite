import type { TextImageSectionProps } from "../components/sections/text-image-section";
import type { TextBackgroundSectionProps } from "../components/sections/text-background-section";
import historyData from "./history-content.json";

const imageUrl = (query: string) => {
  const seed = query.replace(/\s+/g, "-").toLowerCase().slice(0, 40);
  return `https://picsum.photos/seed/${seed}/1200/800`;
};

const s = (id: string) => historyData.sections.find((section) => section.id === id)!;

type TextImageEntry = { style: "text_image" } & TextImageSectionProps;
type TextBackgroundEntry = { style: "full_background" } & TextBackgroundSectionProps;
export type HistorySectionEntry = TextImageEntry | TextBackgroundEntry;

export const historySections: HistorySectionEntry[] = [
  {
    style: "text_image",
    tag: s("prehistoric").subtitle,
    heading: s("prehistoric").title,
    paragraph: s("prehistoric").content,
    imageSrc: imageUrl(s("prehistoric").image!.query),
    imagePosition: "right",
    bgColor: "background-elevated",
    border: "top",
    button: { label: "Enter the Philosophy", href: "/craftsmanship-philosophy" },
  },
  {
    style: "full_background",
    tag: s("ancient").subtitle,
    heading: s("ancient").title,
    paragraph: s("ancient").content,
    backgroundImageSrc: imageUrl(s("ancient").backgroundImage!.query),
    bgColor: "background",
    border: "top",
    button: { label: "Discover the Crafts", href: "/crafts" },
  },
  {
    style: "text_image",
    tag: s("guilds").subtitle,
    heading: s("guilds").title,
    paragraph: s("guilds").content,
    imageSrc: imageUrl(s("guilds").image!.query),
    imagePosition: "left",
    bgColor: "background-elevated",
    border: "top",
    button: { label: "Meet the Guild", href: "/guild/members" },
  },
  {
    style: "full_background",
    tag: s("renaissance").subtitle,
    heading: s("renaissance").title,
    paragraph: s("renaissance").content,
    backgroundImageSrc: imageUrl(s("renaissance").backgroundImage!.query),
    bgColor: "background",
    border: "top",
    button: { label: "Witness the Work", href: "/portfolio" },
  },
  {
    style: "text_image",
    tag: s("industrial").subtitle,
    heading: s("industrial").title,
    paragraph: s("industrial").content,
    imageSrc: imageUrl(s("industrial").image!.query),
    imagePosition: "right",
    bgColor: "background-elevated",
    border: "top",
  },
  {
    style: "full_background",
    tag: s("cultural").subtitle,
    heading: s("cultural").title,
    paragraph: s("cultural").content,
    backgroundImageSrc: imageUrl(s("cultural").backgroundImage!.query),
    bgColor: "background",
    border: "top",
  },
  {
    style: "text_image",
    tag: s("modern").subtitle,
    heading: s("modern").title,
    paragraph: s("modern").content,
    imageSrc: imageUrl(s("modern").image!.query),
    imagePosition: "left",
    bgColor: "background-elevated",
    border: "top",
  },
];
