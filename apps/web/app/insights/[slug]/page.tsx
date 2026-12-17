import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { Avatar, Card, GridColumnContainer, GridRowContainer, Section, StatList, cn } from "@repo/ui";
import ArticleBody from "../../components/article-body";
import CardGrid from "../../components/card-grid";
import InsightCard from "../../components/cards/insight-card";
import CraftsmanContactSection from "../../components/sections/craftsman-contact-section";
import { imageMedia } from "../../components/row-stack";
import ListingSection from "../../components/sections/listing-section";
import StandardBannerSection from "../../components/sections/standard-banner";
import { formatDate, getCraft, getInsight, getMember, getRelatedInsights, insights } from "../../data/queries";
import { rowImages } from "../../data/imagery";

interface InsightPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const insight = getInsight((await params).slug);
  if (!insight) return {};
  return {
    title: insight.title,
    description: insight.excerpt,
    authors: [{ name: getMember(insight.author)?.name ?? "Guild" }],
    openGraph: { type: "article", publishedTime: insight.date },
  };
}

const linkClass = "hover:text-brand-primary transition-colors";

export default async function InsightPage({ params }: InsightPageProps) {
  const insight = getInsight((await params).slug);
  if (!insight) notFound();

  const author = getMember(insight.author);
  const craft = getCraft(insight.craft);
  const related = getRelatedInsights(insight);

  return (
    <>
      <StandardBannerSection
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: insight.title }]}
        tag={craft?.name ?? "Insight"}
        title={insight.title}
        subtitle={insight.excerpt}
        bgImage={insight.image ?? craft?.image ?? "/imagery/violin.webp"}
      >
        <p className="flex flex-wrap items-center gap-x-sm gap-y-xs text-sm text-foreground-light">
          {author && (
            <NextLink href={`/members/${author.slug}`} className={cn("inline-flex items-center gap-xs", linkClass)}>
              <Avatar name={author.name} className="size-8 text-xs" />
              {author.name}
            </NextLink>
          )}
          <time dateTime={insight.date}>{formatDate(insight.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{insight.readingMinutes} min read</span>
        </p>
      </StandardBannerSection>

      <GridRowContainer bgColor="background-elevated" border="top">
        <GridColumnContainer colSpan={12}>
          <Section py="2xl" className="gap-y-xl lg:gap-x-xl items-start">
            <GridColumnContainer colSpan={{ base: 12, lg: 8 }}>
              <article>
                <ArticleBody blocks={insight.body} />
              </article>
            </GridColumnContainer>
            {author && (
              <GridColumnContainer colSpan={{ base: 12, lg: 4 }} className="lg:sticky lg:top-header">
                <Card className="flex flex-col gap-md">
                  <p className="text-2xs uppercase tracking-label text-muted">Written by</p>
                  <div className="flex items-center gap-sm">
                    <Avatar name={author.name} className="size-12 text-base" />
                    <div className="flex flex-col">
                      <h2 className="text-xl">{author.name}</h2>
                      <span className="text-sm text-muted">{author.role}</span>
                    </div>
                  </div>
                  <p className="text-sm">{author.bio}</p>
                  <NextLink href={`/members/${author.slug}`} className={cn("text-sm text-foreground-light", linkClass)}>
                    View {author.name}’s profile
                  </NextLink>
                </Card>
              </GridColumnContainer>
            )}
          </Section>
        </GridColumnContainer>
      </GridRowContainer>

      {craft && (
        <GridRowContainer bgColor="background" border="top" media={imageMedia(rowImages[2] ?? "")}>
          <GridColumnContainer colSpan={12}>
            <ListingSection
              tag="From the craft"
              heading={`${craft.name} in figures`}
              text={craft.sections.numbers}
              link={{ label: `Explore ${craft.name}`, href: `/crafts/${craft.slug}` }}
            >
              <StatList items={craft.credentials} />
            </ListingSection>
          </GridColumnContainer>
        </GridRowContainer>
      )}

      {related.length > 0 && (
        <GridRowContainer bgColor="background-elevated" border="top">
          <GridColumnContainer colSpan={12}>
            <ListingSection tag="Keep reading" heading="More insights" link={{ label: "All insights", href: "/insights" }}>
              <CardGrid>
                {related.map((item) => (
                  <InsightCard key={item.slug} insight={item} />
                ))}
              </CardGrid>
            </ListingSection>
          </GridColumnContainer>
        </GridRowContainer>
      )}

      <CraftsmanContactSection member={author} />
    </>
  );
}
