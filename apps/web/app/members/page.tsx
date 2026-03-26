import StandardBannerSection from "../components/sections/standard-banner";
import content from "./content.json";

export default function MembersPage() {
  return <StandardBannerSection {...content.banner} />;
}
