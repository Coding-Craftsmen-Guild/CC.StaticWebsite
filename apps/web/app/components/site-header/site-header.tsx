"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import {
  Header,
  HeaderLogo,
  HeaderNav,
  HeaderNavItem,
  HeaderThemeToggle,
} from "@repo/ui";
import nav from "../../data/navigation.json";
import GuildEmblem from "../guild-emblem";

// "page" on the item's own page, "section" on any page below it (/members/ada under /members).
const currentOf = (pathname: string, href: string): "page" | "section" | undefined => {
  if (pathname === href) return "page";
  if (href !== "/" && pathname.startsWith(`${href}/`)) return "section";
  return undefined;
};

const SiteHeader: React.FC = () => {
  const pathname = usePathname();
  return (
    <Header>
      <HeaderLogo
        component={GuildEmblem}
        label="Coding Craftsman Guild, home"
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
            current={currentOf(pathname, link.href)}
            linkComponent={NextLink}
          />
        ))}
      </HeaderNav>
    </Header>
  );
};

export { SiteHeader };
