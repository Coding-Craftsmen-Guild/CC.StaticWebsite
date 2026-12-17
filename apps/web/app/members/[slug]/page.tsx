import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProfilePage from "../../components/profile/profile-page";
import { getMember, members } from "../../data/queries";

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
  if (!member) notFound();
  return <ProfilePage member={member} tabIndex={0} />;
}
