import { Button, Card, GridColumnContainer, GridRowContainer, Section, type SectionProps } from "@repo/ui";
import { tabLabel } from "../../../data/profile";
import { firstName } from "../../../data/queries";
import { ContactLink } from "../../contact-dialog";
import type { Member, ProfileTab } from "../../../data/types";
import ProfileBlock from "../profile-block";
import type { BlockPlacement } from "../profile-block";

interface ProfileTabContentProps {
  member: Member;
  tab: ProfileTab;
  /** A foil rule above the row. Off by default: on the profile page the tab bar carries it. */
  border?: "none" | "top";
  py?: SectionProps["py"];
  /** "sticky" (default) keeps the fact sheet below the site header while the main column scrolls. */
  aside?: "sticky" | "static";
}

// Sticky: below the site header and the sticky tab bar.
const asidePosition = { sticky: "lg:sticky lg:top-below-tabs", static: "" };

const mainSpan: Record<ProfileTab["template"], { base: 12; lg: 8 | 12 }> = {
  "sidebar-main": { base: 12, lg: 8 },
  single: { base: 12, lg: 12 },
};

const mainPlacement: Record<ProfileTab["template"], BlockPlacement> = {
  "sidebar-main": "main",
  single: "full",
};

/**
 * The blocks of one profile tab, laid out by its template: an open main column, plus in
 * "sidebar-main" one fact-sheet card that holds every aside block and stays in view from `lg`.
 */
const ProfileTabContent: React.FC<ProfileTabContentProps> = ({ member, tab, border = "none", py = "xl", aside = "sticky" }) => {
  const hasAside = tab.template === "sidebar-main" && tab.aside.length > 0;

  return (
    <GridRowContainer bgColor="background-elevated" border={border}>
      <GridColumnContainer colSpan={12}>
        <Section py={py} className="gap-y-xl lg:gap-x-xl items-start">
          <h2 className="sr-only">{tabLabel(tab)}</h2>
          <GridColumnContainer colSpan={mainSpan[tab.template]} className="flex flex-col gap-xl">
            {tab.main.map((block, index) => (
              <ProfileBlock key={index} block={block} member={member} placement={mainPlacement[tab.template]} />
            ))}
          </GridColumnContainer>
          {hasAside && (
            <GridColumnContainer colSpan={{ base: 12, lg: 4 }} className={asidePosition[aside]}>
              <Card className="gap-0 divide-y divide-hairline">
                {tab.aside.map((block, index) => (
                  <ProfileBlock key={index} block={block} member={member} placement="aside" />
                ))}
                {/* Contact is always one step away, in the profile and in its preview. */}
                <div className="flex flex-col pt-md">
                  <Button asChild>
                    <ContactLink member={member.slug}>Talk to {firstName(member)}</ContactLink>
                  </Button>
                </div>
              </Card>
            </GridColumnContainer>
          )}
        </Section>
      </GridColumnContainer>
    </GridRowContainer>
  );
};

export default ProfileTabContent;
