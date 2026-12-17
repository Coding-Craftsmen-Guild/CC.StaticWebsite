import { GridColumnContainer, GridRowContainer, Section, type SectionProps } from "@repo/ui";
import { tabLabel } from "../../../data/profile";
import type { Member, ProfileTab } from "../../../data/types";
import ProfileBlock from "../profile-block";
import type { BlockPlacement } from "../profile-block";

interface ProfileTabContentProps {
  member: Member;
  tab: ProfileTab;
  /** A foil rule above the row: on the profile page it follows the header. */
  border?: "none" | "top";
  py?: SectionProps["py"];
}

const mainSpan: Record<ProfileTab["template"], { base: 12; lg: 8 | 12 }> = {
  "sidebar-main": { base: 12, lg: 8 },
  single: { base: 12, lg: 12 },
};

const mainPlacement: Record<ProfileTab["template"], BlockPlacement> = {
  "sidebar-main": "main",
  single: "full",
};

/** The blocks of one profile tab, laid out by its template: main column, plus an aside in "sidebar-main". */
const ProfileTabContent: React.FC<ProfileTabContentProps> = ({ member, tab, border = "top", py = "xl" }) => {
  const hasAside = tab.template === "sidebar-main" && tab.aside.length > 0;

  return (
    <GridRowContainer bgColor="background-elevated" border={border}>
      <GridColumnContainer colSpan={12}>
        <Section py={py} className="gap-y-md lg:gap-x-md items-start">
          <h2 className="sr-only">{tabLabel(tab)}</h2>
          <GridColumnContainer colSpan={mainSpan[tab.template]} className="flex flex-col gap-md">
            {tab.main.map((block, index) => (
              <ProfileBlock key={index} block={block} member={member} placement={mainPlacement[tab.template]} />
            ))}
          </GridColumnContainer>
          {hasAside && (
            <GridColumnContainer colSpan={{ base: 12, lg: 4 }} className="flex flex-col gap-md">
              {tab.aside.map((block, index) => (
                <ProfileBlock key={index} block={block} member={member} placement="aside" />
              ))}
            </GridColumnContainer>
          )}
        </Section>
      </GridColumnContainer>
    </GridRowContainer>
  );
};

export default ProfileTabContent;
