import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EmbedLinks from "../../../components/embed-links";
import ProfileTabContent from "../../../components/profile/profile-tab-content";
import { getProfile } from "../../../data/profile";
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
 * A member's profile home for the /members preview dock: the first tab's blocks alone, without
 * the banner, the tabs or the contact row. `data-embed` hides the site header and footer
 * (styles/globals.css), and links open in the top window.
 */
export default async function MemberPreviewPage({ params }: MemberPreviewPageProps) {
  const member = getMember((await params).slug);
  const tab = member && getProfile(member).tabs[0];
  if (!member || !tab) notFound();

  return (
    <div data-embed>
      <EmbedLinks />
      <ProfileTabContent member={member} tab={tab} border="none" py="md" aside="static" />
    </div>
  );
}
