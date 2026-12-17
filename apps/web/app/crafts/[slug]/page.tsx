import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { Card, GridColumnContainer, GridRowContainer, Reveal, Section, Tag } from "@repo/ui";
import CardGrid from "../../components/card-grid";
import InsightCard from "../../components/cards/insight-card";
import MemberCard from "../../components/cards/member-card";
import WorkCard from "../../components/cards/work-card";
import CraftsmanContactSection from "../../components/sections/craftsman-contact-section";
import ListingSection from "../../components/sections/listing-section";
import StandardBannerSection from "../../components/sections/standard-banner";
import {
  crafts,
  getCraft,
  getInsightsByCraft,
  getMembersByCraft,
  getWorksByCraft,
  isCraftSlug,
} from "../../data/queries";

interface CraftPageProps {
  params: Promise<{ slug: string }>;
}

const surfaces = ["background", "background-elevated"] as const;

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

export default async function CraftPage({ params }: CraftPageProps) {
  const { slug } = await params;
  const craft = isCraftSlug(slug) ? getCraft(slug) : undefined;
  if (!craft) notFound();

  const members = getMembersByCraft(craft.slug);
  const works = getWorksByCraft(craft.slug);
  const insights = getInsightsByCraft(craft.slug);

  // Rows after the description alternate surfaces; rows with nothing to show are left out.
  const rows = [
    members.length > 0 && (
      <ListingSection
        key="members"
        tag="Craftsmen"
        heading={`Who practises ${craft.name}`}
        link={{ label: "All members", href: `/members?craft=${craft.slug}` }}
      >
        <CardGrid>
          {members.map((member) => (
            <MemberCard key={member.slug} member={member} />
          ))}
        </CardGrid>
      </ListingSection>
    ),
    works.length > 0 && (
      <ListingSection
        key="works"
        tag="Works"
        heading={`${craft.name} in practice`}
        link={{ label: "All works", href: `/works?craft=${craft.slug}` }}
      >
        <CardGrid>
          {works.slice(0, 3).map((work) => (
            <WorkCard key={work.slug} work={work} />
          ))}
        </CardGrid>
      </ListingSection>
    ),
    insights.length > 0 && (
      <ListingSection
        key="insights"
        tag="Insights"
        heading={`Writing on ${craft.name}`}
        link={{ label: "All insights", href: `/insights?craft=${craft.slug}` }}
      >
        <CardGrid>
          {insights.slice(0, 3).map((insight) => (
            <InsightCard key={insight.slug} insight={insight} />
          ))}
        </CardGrid>
      </ListingSection>
    ),
  ].filter(Boolean);

  return (
    <>
      <StandardBannerSection
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Crafts", href: "/crafts" }, { label: craft.name }]}
        tag="Craft"
        title={craft.name}
        subtitle={craft.summary}
        bgImage={craft.image}
      />

      <GridRowContainer bgColor="background-elevated" border="top">
        <GridColumnContainer colSpan={12}>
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
        </GridColumnContainer>
      </GridRowContainer>

      {rows.map((row, index) => (
        <GridRowContainer key={index} bgColor={surfaces[index % 2]} border="top">
          <GridColumnContainer colSpan={12}>{row}</GridColumnContainer>
        </GridRowContainer>
      ))}

      <CraftsmanContactSection member={members.find((m) => m.availability !== "booked")} type="consultation" />
    </>
  );
}
