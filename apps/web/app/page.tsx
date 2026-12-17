import { CardGrid, cn, GridColumnContainer, GridRowContainer, LogoCarousel, Reveal, StackedSection } from "@repo/ui";
import type { MediaProp } from "@repo/ui";
import NextImage from "next/image";
import {
  heroContent,
  historyContent,
  craftsContent,
  portfolioContent,
  networkContent,
  reviewsContent,
  contactContent,
} from "./data/page-content";
import HeroBannerSection from "./components/sections/hero-banner";
import TextSection from "./components/sections/text-section";
import CardListingSection from "./components/sections/card-listing-section";
import PortfolioSection from "./components/sections/portfolio-section";
import PeopleSection from "./components/sections/people-section";
import ReviewsSection from "./components/sections/reviews-section";
import ContactSection from "./components/sections/contact-section";
import ListingSection from "./components/sections/listing-section";
import InsightCard from "./components/cards/insight-card";
import RowStack, { statsRow, type RowStackRow } from "./components/row-stack";
import { pageSections } from "./data/page-sections";
import { getClients, getGuildFigures, insights } from "./data/queries";
import { clientLogos } from "./data/logos";

const heroMedia: MediaProp = { kind: "video", src: heroContent.bgVideo };

const craftsMedia: MediaProp = {
  kind: "image",
  component: ({ className }) => (
    <NextImage fill className={cn("object-cover", className)} src={craftsContent.bgImage} alt="" />
  ),
};

const networkMedia: MediaProp = {
  kind: "image",
  component: ({ className }) => (
    <NextImage fill className={cn("object-cover", className)} src={networkContent.bgImage} alt="" />
  ),
};

const contactMedia: MediaProp = {
  kind: "image",
  component: ({ className }) => (
    <NextImage fill className={cn("object-cover", className)} src={contactContent.bgImage} alt="" />
  ),
};

const latestInsights = [...insights].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

export default function Home() {
  const copy = pageSections.home;
  const proofRows: RowStackRow[] = [
    statsRow(
      "figures",
      copy.figures,
      getGuildFigures(),
      <Reveal step={4}>
        <LogoCarousel
          bleed
          label={copy.clients}
          items={clientLogos(
            getClients().map((client) => ({
              name: client.name,
              detail: client.industry,
            })),
          )}
        />
      </Reveal>,
    ),
    {
      key: "insights",
      content: (
        <ListingSection {...copy.insights} link={{ label: "All insights", href: "/insights" }}>
          <CardGrid>
            {latestInsights.map((insight) => (
              <InsightCard key={insight.slug} insight={insight} />
            ))}
          </CardGrid>
        </ListingSection>
      ),
    },
  ];

  const { bgVideo: _hv, ...heroProps } = heroContent;
  const { image: historyImage, ...historyProps } = historyContent;
  const { bgImage: _ci, ...craftsProps } = craftsContent;
  const { bgImage: _ni, ...networkProps } = networkContent;
  const { bgImage: _co, ...contactProps } = contactContent;

  return (
    <>
      <StackedSection>
        <GridRowContainer bgColor="background" media={heroMedia}>
          <GridColumnContainer colSpan={12}>
            <HeroBannerSection {...heroProps} />
          </GridColumnContainer>
        </GridRowContainer>
      </StackedSection>

      <StackedSection>
        <GridRowContainer bgColor="background-elevated" className="md:gap-x-md">
          <GridColumnContainer colSpan={6}>
            <TextSection {...historyProps} />
          </GridColumnContainer>
          <GridColumnContainer colSpan={6} className="flex items-center pb-2xl md:pb-0">
            <Reveal step={1} className="w-full">
              <NextImage
                src={historyImage}
                alt=""
                width={0}
                height={0}
                sizes="100vw"
                className="w-full h-auto rounded-sm"
              />
            </Reveal>
          </GridColumnContainer>
        </GridRowContainer>
      </StackedSection>

      <StackedSection>
        <GridRowContainer bgColor="background" media={craftsMedia} border="top">
          <GridColumnContainer colSpan={12}>
            <CardListingSection {...craftsProps} />
          </GridColumnContainer>
        </GridRowContainer>
      </StackedSection>

      <StackedSection>
        <GridRowContainer bgColor="background-elevated" border="top">
          <GridColumnContainer colSpan={12}>
            <ReviewsSection {...reviewsContent} />
          </GridColumnContainer>
        </GridRowContainer>
      </StackedSection>

      <StackedSection>
        <GridRowContainer bgColor="background" media={networkMedia} border="top">
          <GridColumnContainer colSpan={12}>
            <PeopleSection {...networkProps} />
          </GridColumnContainer>
        </GridRowContainer>
      </StackedSection>

      <StackedSection>
        <GridRowContainer bgColor="background-elevated" border="top">
          <GridColumnContainer colSpan={12}>
            <PortfolioSection {...portfolioContent} />
          </GridColumnContainer>
        </GridRowContainer>
      </StackedSection>

      <RowStack rows={proofRows} images={["/imagery/watchmaking.webp"]} start="media" stacked />

      <GridRowContainer bgColor="background" border="top" media={contactMedia}>
        <GridColumnContainer colSpan={12}>
          <ContactSection {...contactProps} />
        </GridColumnContainer>
      </GridRowContainer>
    </>
  );
}
