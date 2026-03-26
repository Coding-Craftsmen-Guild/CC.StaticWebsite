import StandardBannerSection from "../components/sections/standard-banner";
import content from "./content.json";

export default function ArticlesPage() {
  return <StandardBannerSection {...content.banner} />;
}
