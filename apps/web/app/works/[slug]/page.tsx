import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import {
  Avatar,
  Card,
  CardGrid,
  CardSection,
  GridColumnContainer,
  GridRowContainer,
  KeyValueList,
  Reveal,
  Section,
  StatList,
  Tag,
} from "@repo/ui";
import WorkCard from "../../components/cards/work-card";
import CraftsmanContactSection from "../../components/sections/craftsman-contact-section";
import { imageMedia } from "../../components/row-stack";
import ListingSection from "../../components/sections/listing-section";
import StandardBannerSection from "../../components/sections/standard-banner";
import { getCraft, getMembers, getRelatedWorks, getWork, works } from "../../data/queries";
import { galleryImages, rowImages } from "../../data/imagery";
import WorkGallery from "../../components/work-gallery";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const work = getWork((await params).slug);
  return work ? { title: work.title, description: work.summary } : {};
}

const linkClass = "hover:text-brand-primary transition-colors";

interface StoryPartProps {
  tag: string;
  heading: string;
  paragraphs: string[];
}

const StoryPart: React.FC<StoryPartProps> = ({ tag, heading, paragraphs }) => (
  <div className="flex flex-col gap-md">
    <Reveal>
      <Tag label={tag} />
    </Reveal>
    <Reveal as="h2" step={1}>
      {heading}
    </Reveal>
    <Reveal step={2} className="flex flex-col gap-sm">
      {paragraphs.map((paragraph, index) => (
        <p key={index} className="max-w-measure">
          {paragraph}
        </p>
      ))}
    </Reveal>
  </div>
);

export default async function WorkPage({ params }: WorkPageProps) {
  const work = getWork((await params).slug);
  if (!work) notFound();

  const team = getMembers(work.team);
  const lead = team[0];
  const related = getRelatedWorks(work);
  const workCrafts = work.crafts.map(getCraft).filter((craft) => craft !== undefined);

  return (
    <>
      <StandardBannerSection
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Works", href: "/works" }, { label: work.title }]}
        tag={work.client}
        title={work.title}
        subtitle={work.summary}
        bgImage={work.image ?? workCrafts[0]?.image ?? "/imagery/swordsmith.webp"}
      />

      <GridRowContainer stacked bgColor="background-elevated" border="top">
        <GridColumnContainer colSpan={12}>
          <Section py="2xl" className="gap-y-xl lg:gap-x-xl items-start">
            <GridColumnContainer colSpan={{ base: 12, lg: 8 }} className="flex flex-col gap-xl">
              <StoryPart tag="Challenge" heading="What needed solving" paragraphs={work.challenge} />
              <StoryPart tag="Approach" heading="How the guild worked" paragraphs={work.approach} />
              <StoryPart tag="Outcome" heading="What changed" paragraphs={work.outcome} />
              <div className="flex flex-col gap-md">
                <Reveal>
                  <Tag label="Gallery" />
                </Reveal>
                <Reveal as="h2" step={1}>
                  From the workshop
                </Reveal>
                <Reveal step={2}>
                  <WorkGallery images={work.gallery ?? galleryImages} label={`${work.title}: gallery`} />
                </Reveal>
              </div>
            </GridColumnContainer>
            <GridColumnContainer colSpan={{ base: 12, lg: 4 }} className="lg:sticky lg:top-header">
              <Reveal step={1}>
                <Card className="flex flex-col gap-lg">
                  <CardSection title="The engagement">
                    <KeyValueList
                      items={[
                        { label: "Client", value: work.client },
                        { label: "Industry", value: work.industry },
                        { label: "Year", value: work.year },
                        { label: "Duration", value: work.duration },
                        {
                          label: "Crafts",
                          value: (
                            <span className="flex flex-wrap gap-x-xs">
                              {workCrafts.map((craft) => (
                                <NextLink key={craft.slug} href={`/crafts/${craft.slug}`} className={linkClass}>
                                  {craft.name}
                                </NextLink>
                              ))}
                            </span>
                          ),
                        },
                      ]}
                    />
                  </CardSection>
                  <CardSection title="The team">
                    <ul className="flex flex-col gap-2xs">
                      {team.map((member, index) => (
                        // The whole row is the link's target: the link stretches over it (after:inset-0).
                        <li
                          key={member.slug}
                          className="group relative -mx-xs flex items-center gap-sm rounded-sm px-xs py-2xs transition-colors hover:bg-foreground/5"
                        >
                          <Avatar name={member.name} size="md" />
                          <div className="flex flex-col">
                            <NextLink
                              href={`/members/${member.slug}`}
                              className="transition-colors group-hover:text-brand-primary after:absolute after:inset-0 after:rounded-sm"
                            >
                              {member.name}
                            </NextLink>
                            <span className="text-xs text-muted">
                              {index === 0 ? "Lead · " : ""}
                              {member.role}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardSection>
                </Card>
              </Reveal>
            </GridColumnContainer>
          </Section>
        </GridColumnContainer>
      </GridRowContainer>

      {work.results.length > 0 && (
        <GridRowContainer stacked bgColor="background" border="top" media={imageMedia(rowImages[0] ?? "")}>
          <GridColumnContainer colSpan={12}>
            <Section py="2xl" className="gap-y-lg">
              <GridColumnContainer colSpan={12} className="flex flex-col gap-md">
                <Reveal>
                  <Tag label="Results" />
                </Reveal>
                <Reveal as="h2" step={1}>
                  What the numbers say
                </Reveal>
              </GridColumnContainer>
              <GridColumnContainer colSpan={12}>
                <Reveal step={2}>
                  <StatList items={work.results} />
                </Reveal>
              </GridColumnContainer>
              {work.testimonial && (
                <GridColumnContainer colSpan={{ base: 12, lg: 8 }}>
                  <Reveal step={3}>
                    <figure className="flex flex-col gap-sm border-l border-brand-primary/30 pl-md">
                      <blockquote>
                        <p className="text-2xl font-light text-foreground">“{work.testimonial.text}”</p>
                      </blockquote>
                      <figcaption className="text-sm text-muted">
                        {work.testimonial.name}, {work.testimonial.title}
                      </figcaption>
                    </figure>
                  </Reveal>
                </GridColumnContainer>
              )}
            </Section>
          </GridColumnContainer>
        </GridRowContainer>
      )}

      {related.length > 0 && (
        <GridRowContainer stacked bgColor="background-elevated" border="top">
          <GridColumnContainer colSpan={12}>
            <ListingSection tag="More works" heading="Related engagements" link={{ label: "All works", href: "/works" }}>
              <CardGrid>
                {related.map((item) => (
                  <WorkCard key={item.slug} work={item} />
                ))}
              </CardGrid>
            </ListingSection>
          </GridColumnContainer>
        </GridRowContainer>
      )}

      <CraftsmanContactSection member={lead} />
    </>
  );
}
