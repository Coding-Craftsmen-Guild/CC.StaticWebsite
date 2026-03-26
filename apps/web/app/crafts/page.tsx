import StandardBannerSection from "../components/sections/standard-banner";
import content from "./content.json";

export default function CraftsPage() {
  return <StandardBannerSection {...content.banner} />;
}
