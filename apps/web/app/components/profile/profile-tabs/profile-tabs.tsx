"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { TabNav } from "@repo/ui";
import type { LinkComponent, TabNavItem } from "@repo/ui";

interface ProfileTabsProps {
  /** Accessible name of the tab bar. */
  label: string;
  items: Array<Omit<TabNavItem, "current">>;
}

// A tab swaps the content under the banner; the page keeps its scroll position.
const TabLink: LinkComponent = (props) => <NextLink scroll={false} {...props} />;

/**
 * The profile's tab bar. The banner around it belongs to the layout and stays mounted between
 * tabs, so the bar reads the open tab from the URL.
 */
const ProfileTabs: React.FC<ProfileTabsProps> = ({ label, items }) => {
  const pathname = usePathname();
  return (
    <TabNav
      label={label}
      linkComponent={TabLink}
      items={items.map((item) => ({ ...item, current: item.href === pathname }))}
    />
  );
};

export default ProfileTabs;
