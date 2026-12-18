import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EmbedLinks from "../../../components/embed-links";
import PreviewExpand from "../../../components/preview-expand";
import ProfileHeader from "../../../components/profile/profile-header";
import ProfileTabBar from "../../../components/profile/profile-tab-bar";
import ProfileTabContent from "../../../components/profile/profile-tab-content";
import { getProfile, tabHref, tabLabel } from "../../../data/profile";
import { getMember, members } from "../../../data/queries";

interface MemberPreviewPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return members.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: MemberPreviewPageProps): Promise<Metadata> {
  const member = getMember((await params).slug);
  return member ? { title: `${member.name}: preview`, robots: { index: false, follow: true } } : {};
}

/**
 * A member's profile home for the /members preview dock: the first tab's blocks, without the
 * contact row. The banner and the tab bar are there but folded away (PreviewExpand): when the dock
 * grows to open the profile, they unfold, so the full page does not pop a banner in. `data-embed`
 * hides the site header and footer (styles/globals.css), and links open in the top window.
 */
export default async function MemberPreviewPage({ params }: MemberPreviewPageProps) {
  const member = getMember((await params).slug);
  const profile = member && getProfile(member);
  const tab = profile?.tabs[0];
  if (!member || !profile || !tab) notFound();
  const tabs = profile.tabs.map((item, index) => ({ label: tabLabel(item), href: tabHref(member, item, index) }));

  return (
    <div data-embed>
      <EmbedLinks />
      <PreviewExpand hrefs={tabs.map((item) => item.href)}>
        <ProfileHeader member={member} background={profile.background} offset="none" />
        <ProfileTabBar label={`${member.name}'s profile`} items={tabs} current={tabs[0]?.href ?? ""} />
      </PreviewExpand>
      <ProfileTabContent member={member} tab={tab} border="none" py="md" aside="static" />
    </div>
  );
}
