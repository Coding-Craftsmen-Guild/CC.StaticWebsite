import type { Metadata } from "next";
import NextLink from "next/link";
import { Check, Compass } from "lucide-react";
import { Button, Card, CardContent, CardIcon, FaqList, LogoCarousel, Reveal, StatList, StepList } from "@repo/ui";
import CardGrid from "../components/card-grid";
import WorkCard from "../components/cards/work-card";
import PeopleCarousel, { toPerson } from "../components/people-carousel";
import RowStack, { type RowStackRow } from "../components/row-stack";
import CraftsmanContactSection from "../components/sections/craftsman-contact-section";
import ListingSection from "../components/sections/listing-section";
import StandardBannerSection from "../components/sections/standard-banner";
import TestimonialCarousel from "../components/testimonial-carousel";
import { discovery, type DiscoveryCard } from "../data/discovery";
import { rowImages } from "../data/imagery";
import { contactHref, getMembersByCraft, getTestimonialsByCraft, getWorksByCraft } from "../data/queries";
import { clientLogos } from "../data/logos";

export const metadata: Metadata = {
  title: "Discovery",
  description: discovery.banner.subtitle,
};

const bannerImage = "/imagery/musashi.png";

interface IconCardGridProps {
  cards: DiscoveryCard[];
}

const IconCardGrid: React.FC<IconCardGridProps> = ({ cards }) => (
  <CardGrid>
    {cards.map(({ icon: Icon, title, description }) => (
      <Card key={title}>
        {Icon && (
          <CardIcon>
            <Icon size={28} aria-hidden="true" />
          </CardIcon>
        )}
        <CardContent title={title} description={description} />
      </Card>
    ))}
  </CardGrid>
);

export default function DiscoveryPage() {
  const bookHref = contactHref(undefined, "consultation");
  const team = [...getMembersByCraft("delivery"), ...getMembersByCraft("digital-consultancy")].filter(
    (member) => member.availability !== "booked",
  );
  const testimonials = getTestimonialsByCraft("delivery");
  const cases = getWorksByCraft("delivery");
  const clients = [...new Map(cases.map((work) => [work.client, work])).values()];
  const { fit, figures, process, deliverables, options, faq } = discovery;

  const rows: RowStackRow[] = [
    {
      key: "fit",
      content: (
        <ListingSection tag={fit.tag} heading={fit.heading} text={fit.text}>
          <IconCardGrid cards={fit.cards} />
        </ListingSection>
      ),
    },
    {
      key: "figures",
      content: (
        <ListingSection tag={figures.tag} heading={figures.heading} text={figures.text}>
          <Reveal step={3}>
            <StatList items={figures.stats} />
          </Reveal>
        </ListingSection>
      ),
    },
    {
      key: "process",
      content: (
        <ListingSection tag={process.tag} heading={process.heading} text={process.text}>
          <Reveal step={3}>
            <StepList items={process.steps} />
          </Reveal>
        </ListingSection>
      ),
    },
    {
      key: "deliverables",
      content: (
        <ListingSection tag={deliverables.tag} heading={deliverables.heading} text={deliverables.text}>
          <IconCardGrid cards={deliverables.cards} />
        </ListingSection>
      ),
    },
    {
      key: "team",
      content: (
        <ListingSection
          tag={discovery.team.tag}
          heading={discovery.team.heading}
          text={discovery.team.text}
          link={{ label: "Delivery craft", href: "/crafts/delivery" }}
        >
          <Reveal step={3}>
            <PeopleCarousel people={team.map(toPerson)} label="Discovery team" />
          </Reveal>
        </ListingSection>
      ),
    },
    {
      key: "proof",
      content: (
        <ListingSection tag={discovery.proof.tag} heading={discovery.proof.heading} text={discovery.proof.text}>
          <div className="flex flex-col gap-xl">
            <Reveal step={3}>
              <TestimonialCarousel testimonials={testimonials} label="Discovery client testimonials" />
            </Reveal>
            <Reveal step={4}>
              <LogoCarousel
                bleed
                label="Clients who started with discovery"
                items={clientLogos(
                  clients.map((work) => ({
                    name: work.client,
                    detail: work.industry,
                  })),
                )}
              />
            </Reveal>
          </div>
        </ListingSection>
      ),
    },
    {
      key: "cases",
      content: (
        <ListingSection
          tag={discovery.cases.tag}
          heading={discovery.cases.heading}
          text={discovery.cases.text}
          link={{ label: "All works", href: "/works?craft=delivery" }}
        >
          <CardGrid>
            {cases.slice(0, 3).map((work) => (
              <WorkCard key={work.slug} work={work} />
            ))}
          </CardGrid>
        </ListingSection>
      ),
    },
    {
      key: "options",
      content: (
        <ListingSection tag={options.tag} heading={options.heading} text={options.text}>
          <div className="flex flex-col gap-lg">
            <CardGrid>
              {options.items.map((option) => (
                <Card key={option.name} className="gap-lg">
                  <div className="flex flex-col gap-xs">
                    <p className="text-xs uppercase tracking-label text-brand-primary">{option.duration}</p>
                    <CardContent title={option.name} description={option.description} />
                  </div>
                  <ul className="flex flex-col gap-xs border-t border-hairline pt-md">
                    {option.includes.map((item) => (
                      <li key={item} className="flex items-start gap-xs text-sm text-foreground-light">
                        <Check size={16} className="mt-2xs text-brand-primary shrink-0" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </CardGrid>
            <Reveal
              step={3}
              className="flex flex-col gap-y-sm md:flex-row md:items-center md:justify-between md:gap-x-xl"
            >
              <p className="max-w-measure">{options.note}</p>
              <Button asChild variant="filled" className="shrink-0">
                <NextLink href={bookHref}>Book a discovery call</NextLink>
              </Button>
            </Reveal>
          </div>
        </ListingSection>
      ),
    },
    {
      key: "faq",
      content: (
        <ListingSection tag={faq.tag} heading={faq.heading} text={faq.text}>
          <Reveal step={3} className="lg:w-9/12">
            <FaqList items={faq.items} />
          </Reveal>
        </ListingSection>
      ),
    },
  ];

  return (
    <>
      <StandardBannerSection
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Delivery", href: "/crafts/delivery" },
          { label: "Discovery" },
        ]}
        tag={discovery.banner.tag}
        title={discovery.banner.title}
        subtitle={discovery.banner.subtitle}
        buttons={[{ label: "Book a discovery call", href: bookHref, variant: "filled" }]}
        bgImage={bannerImage}
        icon={Compass}
      >
        <p className="text-sm text-muted">{discovery.banner.note}</p>
      </StandardBannerSection>

      <RowStack rows={rows} images={rowImages.filter((image) => image !== bannerImage)} />

      <CraftsmanContactSection member={team[0]} type="consultation" />
    </>
  );
}
