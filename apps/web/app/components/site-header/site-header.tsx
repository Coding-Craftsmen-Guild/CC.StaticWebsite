"use client";

import NextLink from "next/link";
import {
  Header,
  HeaderLogo,
  HeaderNav,
  HeaderNavItem,
  HeaderThemeToggle,
} from "@repo/ui";
import nav from "../../data/navigation.json";
import GuildEmblem from "../guild-emblem";

const SiteHeader: React.FC = () => {
  return (
    <Header>
      <HeaderLogo
        component={GuildEmblem}
        title="Coding Craftsman"
        subtitle="Guild"
        href="/"
        linkComponent={NextLink}
      />
      <HeaderNav actions={<HeaderThemeToggle />}>
        {nav.links.map((link) => (
          <HeaderNavItem
            key={link.href}
            label={link.label}
            href={link.href}
            items={link.items}
            linkComponent={NextLink}
          />
        ))}
      </HeaderNav>
    </Header>
  );
};

export { SiteHeader };
