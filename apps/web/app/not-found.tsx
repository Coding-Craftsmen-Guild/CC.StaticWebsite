import StandardBannerSection from "./components/sections/standard-banner";

export default function NotFound() {
  return (
    <StandardBannerSection
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Not found" }]}
      tag="404"
      title="This page is not in the guild"
      subtitle="The link may be old, or the page may have moved. Works and insights now live under their own names."
      bgImage="/imagery/swordsmith.webp"
      buttons={[
        { label: "Back to the homepage", href: "/", variant: "filled" },
        { label: "Browse the works", href: "/works" },
      ]}
    />
  );
}
