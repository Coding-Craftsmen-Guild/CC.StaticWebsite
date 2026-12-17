import { notFound } from "next/navigation";
import { getProfile, tabHref, tabLabel } from "../../../data/profile";
import type { Member } from "../../../data/types";
import CraftsmanContactSection from "../../sections/craftsman-contact-section";
import ProfileHeader from "../profile-header";
import ProfileTabContent from "../profile-tab-content";

interface ProfilePageProps {
  member: Member;
  /** Index of the open tab in the member's profile. */
  tabIndex: number;
}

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

  return (
    <>
      <ProfileHeader member={member} background={profile.background} tabs={tabs} />
      <ProfileTabContent member={member} tab={tab} />
      <CraftsmanContactSection member={member} />
    </>
  );
};

export default ProfilePage;
