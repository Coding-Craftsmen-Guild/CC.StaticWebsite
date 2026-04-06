import type { TextImageSectionProps } from "../../components/sections/text-image-section";
import type { TextBackgroundSectionProps } from "../../components/sections/text-background-section";
import howItWorksData from "./how-it-works-content.json";

const imageUrl = (query: string) => {
  const seed = query.replace(/\s+/g, "-").toLowerCase().slice(0, 40);
  return `https://picsum.photos/seed/${seed}/1200/800`;
};

const s = (id: string) => howItWorksData.sections.find((section) => section.id === id)!;

type TextImageEntry = { style: "text_image" } & TextImageSectionProps;
type TextBackgroundEntry = { style: "full_background" } & TextBackgroundSectionProps;
export type HowItWorksSectionEntry = TextImageEntry | TextBackgroundEntry;

export const howItWorksSections: HowItWorksSectionEntry[] = [
  {
    style: "text_image",
    tag: s("network").subtitle,
    heading: s("network").title,
    paragraph: s("network").content,
    imageSrc: imageUrl(s("network").backgroundImage!.query),
    imagePosition: "right",
    bgColor: "background-elevated",
    border: "top",
  },
  {
    style: "full_background",
    tag: s("independence").subtitle,
    heading: s("independence").title,
    paragraph: s("independence").content,
    backgroundImageSrc: imageUrl(s("independence").image!.query),
    bgColor: "background",
    border: "top",
  },
  {
    style: "text_image",
    tag: s("flexibility").subtitle,
    heading: s("flexibility").title,
    paragraph: s("flexibility").content,
    imageSrc: imageUrl(s("flexibility").backgroundImage!.query),
    imagePosition: "left",
    bgColor: "background-elevated",
    border: "top",
  },
  {
    style: "full_background",
    tag: s("engagement").subtitle,
    heading: s("engagement").title,
    paragraph: s("engagement").content,
    backgroundImageSrc: imageUrl(s("engagement").image!.query),
    bgColor: "background",
    border: "top",
  },
  {
    style: "text_image",
    tag: s("consulting").subtitle,
    heading: s("consulting").title,
    paragraph: s("consulting").content,
    imageSrc: imageUrl(s("consulting").backgroundImage!.query),
    imagePosition: "right",
    bgColor: "background-elevated",
    border: "top",
  },
  {
    style: "full_background",
    tag: s("masterpiece").subtitle,
    heading: s("masterpiece").title,
    paragraph: s("masterpiece").content,
    backgroundImageSrc: imageUrl(s("masterpiece").image!.query),
    bgColor: "background",
    border: "top",
  },
];
