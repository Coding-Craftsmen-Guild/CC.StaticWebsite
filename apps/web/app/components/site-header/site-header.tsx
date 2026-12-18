"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import {
  Button,
  Header,
  HeaderLogo,
  HeaderNav,
  HeaderNavItem,
  HeaderThemeToggle,
} from "@repo/ui";
import nav from "../../data/navigation.json";
import { firstName, getMember } from "../../data/queries";
import { ContactLink } from "../contact-dialog";
import GuildEmblem from "../guild-emblem";

// "page" on the item's own page, "section" on any page below it (/members/ada under /members).
const currentOf = (pathname: string, href: string): "page" | "section" | undefined => {
  if (pathname === href) return "page";
  if (href !== "/" && pathname.startsWith(`${href}/`)) return "section";
  return undefined;
};

/** The member whose profile (any tab) is open, if any. */
const profileMember = (pathname: string) => {
  const [section, slug] = pathname.split("/").filter(Boolean);
  return section === "members" && slug ? getMember(slug) : undefined;
};

// The header button is the way to get in touch, so the nav does not repeat it as a link.
const navLinks = nav.links.filter((link) => link.href !== "/contact");

const SiteHeader: React.FC = () => {
  const pathname = usePathname();
  const member = profileMember(pathname);
  // Always in reach, on phones too: the craftsman on a profile, a discovery call elsewhere.
  const contact = (
    <Button asChild size="sm" className="h-control-md whitespace-nowrap md:h-control-sm">
      {member ? (
        <ContactLink member={member.slug}>Talk to {firstName(member)}</ContactLink>
      ) : (
        <ContactLink inquiry="consultation">Book a call</ContactLink>
      )}
    </Button>
  );
  return (
    <Header>
      <HeaderLogo
        component={GuildEmblem}
        label="Coding Craftsman Guild, home"
        href="/"
        linkComponent={NextLink}
      />
      <HeaderNav
        actions={
          <>
            {contact}
            <HeaderThemeToggle />
          </>
        }
      >
        {navLinks.map((link) => (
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
