import { GridColumnContainer, GridRowContainer } from "@repo/ui";
import type { MediaProp } from "@repo/ui";
import {
  heroContent,
  historyContent,
  craftsContent,
  portfolioContent,
  networkContent,
  reviewsContent,
} from "./data/page-content";
import HeroBannerSection from "./components/sections/hero-banner";
import TextSection from "./components/sections/text-section";
import CardListingSection from "./components/sections/card-listing-section";
import PortfolioSection from "./components/sections/portfolio-section";
import PeopleSection from "./components/sections/people-section";
import ReviewsSection from "./components/sections/reviews-section";

const heroMedia: MediaProp = { kind: "video", src: heroContent.bgVideo };

const craftsMedia: MediaProp = {
  kind: "image",
  imageRenderer: () => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={craftsContent.bgImage}
      alt=""
      className="w-full h-full object-cover grayscale opacity-30"
    />
  ),
};

const networkMedia: MediaProp = {
  kind: "image",
  imageRenderer: () => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={networkContent.bgImage}
      alt=""
      className="w-full h-full object-cover grayscale opacity-30"
    />
  ),
};

export default function Home() {
  const { bgVideo: _hv, ...heroProps } = heroContent;
  const { bgImage: _ci, ...craftsProps } = craftsContent;
  const { bgImage: _ni, ...networkProps } = networkContent;

  return (
    <>
      <GridRowContainer bgColor="background" media={heroMedia}>
        <GridColumnContainer colSpan={12}>
          <HeroBannerSection {...heroProps} />
        </GridColumnContainer>
      </GridRowContainer>

      <GridRowContainer bgColor="background-elevated">
        <GridColumnContainer colSpan={12}>
          <TextSection {...historyContent} />
        </GridColumnContainer>
      </GridRowContainer>

      <GridRowContainer bgColor="background" media={craftsMedia} border="top">
        <GridColumnContainer colSpan={12}>
          <CardListingSection {...craftsProps} />
        </GridColumnContainer>
      </GridRowContainer>

      <GridRowContainer bgColor="background-elevated" border="top">
        <GridColumnContainer colSpan={12}>
          <ReviewsSection {...reviewsContent} />
        </GridColumnContainer>
      </GridRowContainer>

      <GridRowContainer bgColor="background" media={networkMedia} border="top">
        <GridColumnContainer colSpan={12}>
          <PeopleSection {...networkProps} />
        </GridColumnContainer>
      </GridRowContainer>

      <GridRowContainer bgColor="background-elevated" border="top">
        <GridColumnContainer colSpan={12}>
          <PortfolioSection {...portfolioContent} />
        </GridColumnContainer>
      </GridRowContainer>
    </>
  );
}
