import NextLink from "next/link";
import { GridColumnContainer, Reveal, Section, Tag } from "@repo/ui";

interface ListingSectionProps {
  tag: string;
  heading: string;
  text?: string;
  /** A quiet link beside the heading, e.g. "All works". */
  link?: { label: string; href: string };
  /** Filters and view switches above the content. */
  toolbar?: React.ReactNode;
  children: React.ReactNode;
}

/** A section heading (Tag + h2) over a list of cards. Place it in a GridRowContainer. */
const ListingSection: React.FC<ListingSectionProps> = ({ tag, heading, text, link, toolbar, children }) => (
  <Section py="2xl" className="gap-y-lg">
    <GridColumnContainer
      colSpan={12}
      className="flex flex-col gap-y-md md:flex-row md:items-end md:justify-between md:gap-x-xl"
    >
      <div className="flex flex-col gap-md">
        <Reveal>
          <Tag label={tag} />
        </Reveal>
        <Reveal as="h2" step={1}>
          {heading}
        </Reveal>
        {text && (
          <Reveal step={2}>
            <p className="max-w-measure">{text}</p>
          </Reveal>
        )}
      </div>
      {link && (
        <NextLink
          href={link.href}
          className="shrink-0 text-sm text-foreground-light hover:text-brand-primary transition-colors"
        >
          {link.label}
        </NextLink>
      )}
    </GridColumnContainer>
    {toolbar && <GridColumnContainer colSpan={12}>{toolbar}</GridColumnContainer>}
    <GridColumnContainer colSpan={12}>{children}</GridColumnContainer>
  </Section>
);

export default ListingSection;
