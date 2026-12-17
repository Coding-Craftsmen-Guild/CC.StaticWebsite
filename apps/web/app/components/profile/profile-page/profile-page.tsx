import { notFound } from "next/navigation";
import { GridColumnContainer, GridRowContainer, Section } from "@repo/ui";
import { getProfile, tabHref, tabLabel } from "../../../data/profile";
import type { Member, ProfileTab } from "../../../data/types";
import CraftsmanContactSection from "../../sections/craftsman-contact-section";
import ProfileBlock from "../profile-block";
import type { BlockPlacement } from "../profile-block";
import ProfileHeader from "../profile-header";

interface ProfilePageProps {
  member: Member;
  /** Index of the open tab in the member's profile. */
  tabIndex: number;
}

const mainSpan: Record<ProfileTab["template"], { base: 12; lg: 8 | 12 }> = {
  "sidebar-main": { base: 12, lg: 8 },
  single: { base: 12, lg: 12 },
};

const mainPlacement: Record<ProfileTab["template"], BlockPlacement> = {
  "sidebar-main": "main",
  single: "full",
};

/** A member's micro-site: header with tabs, the open tab's blocks, then a contact row addressed to them. */
const ProfilePage: React.FC<ProfilePageProps> = ({ member, tabIndex }) => {
  const profile = getProfile(member);
  const tab = profile.tabs[tabIndex];
  if (!tab) notFound();

  const tabs = profile.tabs.map((item, index) => ({
    label: tabLabel(item),
    href: tabHref(member, item, index),
    current: index === tabIndex,
  }));
  const hasAside = tab.template === "sidebar-main" && tab.aside.length > 0;

  return (
    <>
      <ProfileHeader member={member} background={profile.background} tabs={tabs} />

      <GridRowContainer bgColor="background-elevated" border="top">
        <GridColumnContainer colSpan={12}>
          <Section py="xl" className="gap-y-md lg:gap-x-md items-start">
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

      <CraftsmanContactSection member={member} />
    </>
  );
};

export default ProfilePage;
