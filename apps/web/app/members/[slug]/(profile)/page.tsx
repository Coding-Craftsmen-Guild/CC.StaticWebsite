import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProfileTabContent from "@me/app/components/profile/profile-tab-content";
import { getProfile } from "@me/app/data/profile";
import { getMember, members } from "@me/app/data/queries";

interface MemberPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return members.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: MemberPageProps): Promise<Metadata> {
  const member = getMember((await params).slug);
  return member ? { title: member.name, description: member.bio } : {};
}

/** A member's profile home: the first tab of their micro-site. */
export default async function MemberPage({ params }: MemberPageProps) {
  const member = getMember((await params).slug);
  const tab = member && getProfile(member).tabs[0];
  if (!member || !tab) notFound();
  return <ProfileTabContent member={member} tab={tab} />;
}
