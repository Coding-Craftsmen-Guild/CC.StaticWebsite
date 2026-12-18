import { notFound } from "next/navigation";
import ProfileHeader from "@me/app/components/profile/profile-header";
import ProfileTabs from "@me/app/components/profile/profile-tabs";
import CraftsmanContactSection from "@me/app/components/sections/craftsman-contact-section";
import { getProfile, tabHref, tabLabel } from "@me/app/data/profile";
import { getMember } from "@me/app/data/queries";

interface MemberProfileLayoutProps {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}

/**
 * A member's micro-site: the banner, the sticky tab bar over the open tab (the page), then a
 * contact row addressed to them. The banner, the bar and the contact row belong to the layout, so
 * they stay mounted while the visitor moves between tabs; only the tab's blocks change (and slide in). The preview route sits
 * outside this group and shows the blocks alone.
 */
export default async function MemberProfileLayout({ params, children }: MemberProfileLayoutProps) {
  const member = getMember((await params).slug);
  if (!member) notFound();
  const profile = getProfile(member);
  const tabs = profile.tabs.map((tab, index) => ({ label: tabLabel(tab), href: tabHref(member, tab, index) }));

  return (
    <>
      <ProfileHeader member={member} background={profile.background} />
      <ProfileTabs label={`${member.name}'s profile`} items={tabs}>
        {children}
      </ProfileTabs>
      <CraftsmanContactSection member={member} />
    </>
  );
}
