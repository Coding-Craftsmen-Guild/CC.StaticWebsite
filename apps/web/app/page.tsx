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
export default function Home() {
  return (
    <div className="grid grid-cols-12">
      <HeroBannerSection {...heroContent} />
      <TextSection {...historyContent} />
      <CardListingSection {...craftsContent} />
      <PortfolioSection {...portfolioContent} />
      <PeopleSection {...networkContent} />
      <ReviewsSection {...reviewsContent} />
    </div>
  );
}
