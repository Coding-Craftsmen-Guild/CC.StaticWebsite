import StandardBannerSection from "../components/sections/standard-banner";
import content from "./content.json";

export default function ContactPage() {
  return <StandardBannerSection {...content.banner} />;
}
