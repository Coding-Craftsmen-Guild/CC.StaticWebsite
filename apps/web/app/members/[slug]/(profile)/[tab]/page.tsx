import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProfileTabContent from "@me/app/components/profile/profile-tab-content";
import { getProfile, tabLabel } from "@me/app/data/profile";
import { getMember, members } from "@me/app/data/queries";

interface MemberTabPageProps {
  params: Promise<{ slug: string; tab: string }>;
}

export const dynamicParams = false;

// Every tab except the first, which is served at /members/<slug>.
export function generateStaticParams() {
  return members.flatMap((member) =>
    getProfile(member)
      .tabs.slice(1)
      .map((tab) => ({ slug: member.slug, tab: tab.kind })),
  );
}

const findTab = async (params: MemberTabPageProps["params"]) => {
  const { slug, tab } = await params;
  const member = getMember(slug);
  const tabIndex = member ? getProfile(member).tabs.findIndex((item) => item.kind === tab) : -1;
  return { member, tabIndex };
};

export async function generateMetadata({ params }: MemberTabPageProps): Promise<Metadata> {
  const { member, tabIndex } = await findTab(params);
  if (!member || tabIndex < 0) return {};
  const tab = getProfile(member).tabs[tabIndex]!;
  return { title: `${tabLabel(tab)} · ${member.name}`, description: member.bio };
}

export default async function MemberTabPage({ params }: MemberTabPageProps) {
  const { member, tabIndex } = await findTab(params);
  // The first tab lives at /members/<slug>; its kind is not a static param here.
  if (!member || tabIndex < 1) notFound();
  return <ProfileTabContent member={member} tab={getProfile(member).tabs[tabIndex]!} />;
}
