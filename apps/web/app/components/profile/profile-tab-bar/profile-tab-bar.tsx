"use client";

import NextLink from "next/link";
import { GridColumnContainer, GridRowContainer, Section, TabNav } from "@repo/ui";
import type { LinkComponent, TabNavItem } from "@repo/ui";

interface ProfileTabBarProps {
  /** Accessible name of the tab bar. */
  label: string;
  items: Array<Omit<TabNavItem, "current">>;
  /** Href of the open tab. */
  current: string;
}

// A tab swaps the content under the bar; ProfileTabs handles the scroll position.
const TabLink: LinkComponent = (props) => <NextLink scroll={false} {...props} />;

/** The row of a member's profile tabs, under the banner. ProfileTabs makes it stick. */
const ProfileTabBar: React.FC<ProfileTabBarProps> = ({ label, items, current }) => (
  <GridRowContainer bgColor="background-elevated" border="top" texture={false}>
    <GridColumnContainer colSpan={12}>
      <Section className="pt-xs">
        <GridColumnContainer colSpan={12}>
          <TabNav
            label={label}
            linkComponent={TabLink}
            items={items.map((item) => ({ ...item, current: item.href === current }))}
          />
        </GridColumnContainer>
      </Section>
    </GridColumnContainer>
  </GridRowContainer>
);

export default ProfileTabBar;
