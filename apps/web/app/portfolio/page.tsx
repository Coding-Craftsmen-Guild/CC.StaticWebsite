import StandardBannerSection from "../components/sections/standard-banner";
import content from "./content.json";

export default function PortfolioPage() {
  return <StandardBannerSection {...content.banner} />;
}
