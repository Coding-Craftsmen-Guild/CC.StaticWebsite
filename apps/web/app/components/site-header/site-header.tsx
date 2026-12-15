"use client";

import NextImage from "next/image";
import NextLink from "next/link";
import {
  Header,
  HeaderLogo,
  HeaderNav,
  HeaderNavItem,
  HeaderThemeToggle,
} from "@repo/ui";
import nav from "../../data/navigation.json";

const LogoImage = ({ className }: { className?: string }) => (
  <NextImage
    src="/imagery/logo.webp"
    alt="Coding Craftsman Guild"
    width={40}
    height={40}
    className={className}
  />
);

const SiteHeader: React.FC = () => {
  return (
    <Header>
      <HeaderLogo
        component={LogoImage}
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
