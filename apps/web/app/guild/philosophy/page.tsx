import StandardBannerSection from "../../components/sections/standard-banner";
import content from "./content.json";

export default function PhilosophyPage() {
  return <StandardBannerSection {...content.banner} />;
}
