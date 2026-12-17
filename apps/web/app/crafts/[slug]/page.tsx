import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NextLink from "next/link";
import { BadgeCheck, Check, Handshake } from "lucide-react";
import {
  Button,
  Card,
  GridColumnContainer,
  LogoWall,
  MeterList,
  Reveal,
  Section,
  StatList,
  StepList,
  Tag,
  TechCloud,
} from "@repo/ui";
import CardGrid from "../../components/card-grid";
import InsightCard from "../../components/cards/insight-card";
import WorkCard from "../../components/cards/work-card";
import PeopleCarousel, { toPerson } from "../../components/people-carousel";
import RowStack, { type RowStackRow } from "../../components/row-stack";
import CraftsmanContactSection from "../../components/sections/craftsman-contact-section";
import ListingSection from "../../components/sections/listing-section";
import StandardBannerSection from "../../components/sections/standard-banner";
import TestimonialCarousel from "../../components/testimonial-carousel";
import {
  crafts,
  getCraft,
  getInsightsByCraft,
  getMembersByCraft,
  getTestimonialsByCraft,
  getWorksByCraft,
  isCraftSlug,
  yearsInPractice,
} from "../../data/queries";
import { rowImages } from "../../data/imagery";
import { industryWeightLabels } from "../../data/page-sections";
import type { Craft } from "../../data/types";

interface CraftPageProps {
  params: Promise<{ slug: string }>;
}

/** Up to two initials, as a stand-in for a client logo. */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export const dynamicParams = false;

export function generateStaticParams() {
  return crafts.map((craft) => ({ slug: craft.slug }));
}

export async function generateMetadata({ params }: CraftPageProps): Promise<Metadata> {
  const { slug } = await params;
  const craft = isCraftSlug(slug) ? getCraft(slug) : undefined;
  return craft ? { title: craft.name, description: craft.summary } : {};
}

interface CheckListProps {
  items: string[];
}

const CheckList: React.FC<CheckListProps> = ({ items }) => (
  <ul className="flex flex-col gap-xs">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-xs text-sm text-foreground-light">
        <Check size={16} className="mt-2xs text-brand-primary shrink-0" aria-hidden="true" />
        {item}
      </li>
    ))}
  </ul>
);

interface CraftCoversSectionProps {
  craft: Craft;
}

const CraftCoversSection: React.FC<CraftCoversSectionProps> = ({ craft }) => (
  <Section py="2xl" className="gap-y-xl lg:gap-x-xl items-start">
    <GridColumnContainer colSpan={{ base: 12, lg: 7 }} className="flex flex-col gap-md">
      <Reveal>
        <Tag label="The craft" />
      </Reveal>
      <Reveal as="h2" step={1}>
        What {craft.name} covers
      </Reveal>
      <Reveal step={2} className="flex flex-col gap-sm">
        {craft.description.map((paragraph, index) => (
          <p key={index} className="max-w-measure">
            {paragraph}
          </p>
        ))}
      </Reveal>
    </GridColumnContainer>
    <GridColumnContainer colSpan={{ base: 12, lg: 5 }}>
      <Reveal step={1}>
        <Card className="flex flex-col gap-lg">
          <div className="flex flex-col gap-sm">
            <h3 className="text-xl">What it includes</h3>
            <CheckList items={craft.includes} />
          </div>
          <div className="flex flex-col gap-sm border-t border-hairline pt-md">
            <h3 className="text-xl">What the craftsman owns</h3>
            <CheckList items={craft.responsibilities} />
          </div>
        </Card>
      </Reveal>
    </GridColumnContainer>
  </Section>
);

export default async function CraftPage({ params }: CraftPageProps) {
  const { slug } = await params;
  const craft = isCraftSlug(slug) ? getCraft(slug) : undefined;
  if (!craft) notFound();

  const members = getMembersByCraft(craft.slug);
  const works = getWorksByCraft(craft.slug);
  const insights = getInsightsByCraft(craft.slug);
  const copy = craft.sections;

  const testimonials = getTestimonialsByCraft(craft.slug);
  const clients = [...new Map(works.map((w) => [w.client, w])).values()];
  const tenure = members
    .map((m) => ({ member: m, years: yearsInPractice(m) }))
    .sort((a, b) => b.years - a.years);
  const longestTenure = Math.max(1, ...tenure.map((t) => t.years));
  const combinedYears = tenure.reduce((sum, t) => sum + t.years, 0);

  // Plain and image rows alternate down the page; rows with nothing to show are left out.
  const candidateRows: Array<RowStackRow | false> = [
    {
      key: "covers",
      content: <CraftCoversSection craft={craft} />,
    },
    {
      key: "numbers",
      content: (
        <ListingSection tag="By the numbers" heading={`${craft.name} in figures`} text={copy.numbers}>
          <div className="flex flex-col gap-y-lg lg:flex-row lg:items-center lg:gap-x-xl">
            <Reveal step={3} className="lg:flex-1">
              <StatList items={craft.credentials} columns={2} />
            </Reveal>
            <Reveal step={4} className="lg:w-5/12 lg:shrink-0">
              <Card className="flex flex-col gap-md">
                <h3 className="text-xl">{craft.benchmarks.heading}</h3>
                <MeterList items={craft.benchmarks.items} />
              </Card>
            </Reveal>
          </div>
        </ListingSection>
      ),
    },
    {
      key: "toolbox",
      content: (
        <ListingSection tag="Technologies and industries" heading={`The ${craft.name} toolbox`} text={copy.toolbox}>
          <ul className="grid grid-cols-12 gap-y-md lg:gap-x-md list-none">
            <Reveal as="li" step={3} className="col-span-12 lg:col-span-6 flex">
              <Card className="w-full gap-lg">
                <h3 className="text-xl">Technologies</h3>
                <TechCloud
                  items={craft.technologies}
                  label={`Technologies used in ${craft.name}`}
                  className="flex-1 content-center"
                />
              </Card>
            </Reveal>
            <Reveal as="li" step={4} className="col-span-12 lg:col-span-6 flex">
              <Card className="w-full gap-lg">
                <h3 className="text-xl">Industries served</h3>
                <TechCloud
                  items={craft.industries}
                  label={`Industries served by ${craft.name}`}
                  weightLabels={industryWeightLabels}
                  className="flex-1 content-center"
                />
              </Card>
            </Reveal>
          </ul>
        </ListingSection>
      ),
    },
    {
      key: "method",
      content: (
        <ListingSection tag="Method" heading={craft.method.heading} text={copy.method}>
          <div className="flex flex-col gap-lg">
            <Reveal step={3}>
              <StepList items={craft.method.steps} />
            </Reveal>
            {craft.method.cta && (
              <Reveal
                step={4}
                className="flex flex-col gap-y-sm border-t border-hairline pt-md md:flex-row md:items-center md:justify-between md:gap-x-xl"
              >
                <p className="max-w-measure">{craft.method.cta.text}</p>
                <Button asChild className="shrink-0">
                  <NextLink href={craft.method.cta.href}>{craft.method.cta.label}</NextLink>
                </Button>
              </Reveal>
            )}
          </div>
        </ListingSection>
      ),
    },
    {
      key: "credentials",
      content: (
        <ListingSection tag="Credentials" heading="Certified, partnered and trusted" text={copy.credentials}>
          <div className="flex flex-col gap-xl">
            <Reveal step={3} className="flex flex-col gap-md">
              <h3 className="text-xl">Certifications and partners</h3>
              <LogoWall
                label={`${craft.name} certifications and partnerships`}
                items={craft.certifications.map((c) => ({
                  name: c.name,
                  detail: c.issuer,
                  mark: c.issuer === "Partner" ? <Handshake size={24} /> : <BadgeCheck size={24} />,
                }))}
              />
            </Reveal>
            {clients.length > 0 && (
              <Reveal step={4} className="flex flex-col gap-md">
                <h3 className="text-xl">Clients</h3>
                <LogoWall
                  label={`${craft.name} clients`}
                  columns={4}
                  items={clients.map((w) => ({
                    name: w.client,
                    detail: w.industry,
                    mark: <span className="text-2xl font-light">{initials(w.client)}</span>,
                  }))}
                />
              </Reveal>
            )}
          </div>
        </ListingSection>
      ),
    },
    members.length > 0 && {
      key: "members",
      content: (
        <ListingSection
          tag="Craftsmen"
          heading={`Who practises ${craft.name}`}
          text={copy.craftsmen}
          link={{ label: "All members", href: `/members?craft=${craft.slug}` }}
        >
          <div className="flex flex-col gap-y-lg lg:flex-row lg:items-center lg:gap-x-xl">
            <Reveal step={3} className="min-w-0 lg:flex-1">
              <PeopleCarousel people={members.map(toPerson)} label={`${craft.name} craftsmen`} />
            </Reveal>
            <Reveal step={4} className="lg:w-4/12 lg:shrink-0">
              <Card className="flex flex-col gap-md">
                <div className="flex flex-col gap-2xs">
                  <h3 className="text-xl">Years in the craft</h3>
                  <p className="text-sm text-muted">{combinedYears} years between them</p>
                </div>
                <MeterList
                  items={tenure.map((t) => ({
                    label: t.member.name,
                    value: (t.years / longestTenure) * 100,
                    display: `${t.years} yrs`,
                  }))}
                />
              </Card>
            </Reveal>
          </div>
        </ListingSection>
      ),
    },
    testimonials.length > 0 && {
      key: "testimonials",
      content: (
        <ListingSection tag="Testimonials" heading={`What clients say about ${craft.name}`} text={copy.testimonials}>
          <Reveal step={3}>
            <TestimonialCarousel testimonials={testimonials} label={`${craft.name} client testimonials`} />
          </Reveal>
        </ListingSection>
      ),
    },
    works.length > 0 && {
      key: "works",
      content: (
        <ListingSection
          tag="Works"
          heading={`${craft.name} in practice`}
          text={copy.works}
          link={{ label: "All works", href: `/works?craft=${craft.slug}` }}
        >
          <CardGrid>
            {works.slice(0, 3).map((work) => (
              <WorkCard key={work.slug} work={work} />
            ))}
          </CardGrid>
        </ListingSection>
      ),
    },
    insights.length > 0 && {
      key: "insights",
      content: (
        <ListingSection
          tag="Insights"
          heading={`Writing on ${craft.name}`}
          text={copy.insights}
          link={{ label: "All insights", href: `/insights?craft=${craft.slug}` }}
        >
          <CardGrid>
            {insights.slice(0, 3).map((insight) => (
              <InsightCard key={insight.slug} insight={insight} />
            ))}
          </CardGrid>
        </ListingSection>
      ),
    },
  ];
  const rows = candidateRows.filter((row): row is RowStackRow => Boolean(row));

  return (
    <>
      <StandardBannerSection
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Crafts", href: "/crafts" }, { label: craft.name }]}
        tag="Craft"
        title={craft.name}
        subtitle={craft.summary}
        bgImage={craft.image}
      />

      <RowStack rows={rows} images={rowImages.filter((image) => image !== craft.image)} />

      <CraftsmanContactSection member={members.find((m) => m.availability !== "booked")} type="consultation" />
    </>
  );
}
