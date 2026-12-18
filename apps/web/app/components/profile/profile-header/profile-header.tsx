import NextImage from "next/image";
import NextLink from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight, AtSign, Briefcase, Code, Globe, Link2, MapPin, type LucideIcon } from "lucide-react";
import {
  Badge,
  Breadcrumbs,
  Button,
  GridColumnContainer,
  GridRowContainer,
  RadarChart,
  Section,
  Tag,
  cn,
} from "@repo/ui";
import type { MediaProp } from "@repo/ui";
import { ladderChart } from "../../../data/profile";
import { availabilityText, firstName, getCraft } from "../../../data/queries";
import type { Member, ProfileBackground } from "../../../data/types";
import { availabilityTone } from "../../cards/member-card";
import { ContactLink } from "../../contact-dialog";
import GuildEmblem from "../../guild-emblem";

type Preset = Extract<ProfileBackground, { kind: "preset" }>["preset"];

// Drawn backgrounds (theme.css). `data-pattern` turns off the media filter and scrim.
const presetMedia: Record<Preset, MediaProp> = {
  aubergine: {
    kind: "image",
    component: ({ className }) => <div data-pattern className={cn("profile-aubergine", className)} />,
  },
  "foil-grain": {
    kind: "image",
    component: ({ className }) => <div data-pattern className={cn("profile-foil-grain", className)} />,
  },
  blueprint: {
    kind: "image",
    component: ({ className }) => <div data-pattern className={cn("profile-blueprint", className)} />,
  },
  "emblem-pattern": {
    kind: "image",
    component: ({ className }) => (
      <div data-pattern className={cn("profile-aubergine relative", className)}>
        <GuildEmblem className="absolute inset-y-0 right-sm md:right-xl h-full opacity-5" />
      </div>
    ),
  },
};

const mediaFor = (background: ProfileBackground): MediaProp => {
  if (background.kind === "preset") return presetMedia[background.preset];
  const src = background.src;
  return {
    kind: "image",
    component: ({ className }) => <NextImage src={src} alt="" fill className={cn("object-cover", className)} />,
  };
};

// `header`: the banner starts behind the sticky site header. `none`: no site header above it
// (the dock preview, where it unfolds under the dock's own top edge).
const profileHeaderVariants = cva("", {
  variants: {
    offset: {
      header: "pt-header",
      none: "",
    },
  },
  defaultVariants: { offset: "header" },
});

interface ProfileHeaderProps extends VariantProps<typeof profileHeaderVariants> {
  member: Member;
  background: ProfileBackground;
}

// lucide has no brand marks: a generic icon per kind of link, with the name always written out.
const socialIcons: Array<[RegExp, LucideIcon]> = [
  [/github|gitlab|code/i, Code],
  [/linkedin/i, Briefcase],
  [/^x$|twitter|mastodon|bluesky/i, AtSign],
  [/web|site|blog/i, Globe],
];

const socialIcon = (label: string): LucideIcon => socialIcons.find(([pattern]) => pattern.test(label))?.[1] ?? Link2;

const initials = (name: string) => {
  const words = name.trim().split(/\s+/);
  return ((words[0]?.[0] ?? "") + (words.length > 1 ? (words[words.length - 1]?.[0] ?? "") : "")).toUpperCase();
};

interface PortraitProps {
  member: Member;
}

/**
 * The member's portrait: a tall rectangular frame that fills the banner's height from `lg`.
 * Without a photo it shows the initials on the drawn aubergine ground.
 */
const Portrait: React.FC<PortraitProps> = ({ member }) => (
  <div className="relative aspect-4/3 w-full overflow-hidden rounded-sm border border-hairline sm:aspect-video lg:aspect-auto lg:h-full lg:min-h-80">
    {member.photo ? (
      <NextImage
        src={member.photo}
        alt={`Portrait of ${member.name}`}
        fill
        priority
        sizes="(min-width: 1024px) 25vw, 100vw"
        className="object-cover object-left"
      />
    ) : (
      <div role="img" aria-label={member.name} className="profile-aubergine flex size-full items-center justify-center">
        <span aria-hidden="true" className="text-7xl font-light text-foreground-light">
          {initials(member.name)}
        </span>
      </div>
    )}
  </div>
);

/**
 * The top of a member's micro-site, the same three parts for every member: the portrait, the
 * identity (craft, name, role, location, bio, main action, availability) and the Engineering
 * Ladders chart. The tab bar is a row of its own under it (ProfileTabs), so it can stick.
 */
const ProfileHeader: React.FC<ProfileHeaderProps> = ({ member, background, offset }) => {
  const craft = getCraft(member.craft);

  return (
    <GridRowContainer bgColor="background" className={profileHeaderVariants({ offset })} media={mediaFor(background)}>
      <GridColumnContainer colSpan={12}>
        <Section className="py-xl gap-y-lg lg:gap-x-lg">
          <GridColumnContainer colSpan={12}>
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "Members", href: "/members" }, { label: member.name }]}
              linkComponent={NextLink}
            />
          </GridColumnContainer>
          <GridColumnContainer colSpan={{ base: 12, lg: 3 }}>
            <Portrait member={member} />
          </GridColumnContainer>
          <GridColumnContainer colSpan={{ base: 12, lg: 5 }} className="flex flex-col justify-center gap-md">
            <div className="flex flex-col gap-xs">
              {craft && <Tag label={craft.name} />}
              <h1 className="text-5xl md:text-6xl">{member.name}</h1>
            </div>
            <p className="flex flex-wrap items-center gap-x-sm gap-y-2xs text-lg text-foreground">
              {member.role}
              <span className="inline-flex items-center gap-2xs text-base text-muted">
                <MapPin size={16} aria-hidden="true" />
                {member.location}
              </span>
            </p>
            <p className="text-lg max-w-measure">{member.bio}</p>
            <div className="flex flex-wrap items-center gap-md pt-xs">
              <Button asChild variant="filled" size="lg">
                <ContactLink member={member.slug}>Talk to {firstName(member)}</ContactLink>
              </Button>
              <Badge label={availabilityText(member)} tone={availabilityTone[member.availability]} />
            </div>
            {member.links.length > 0 && (
              <ul aria-label={`${member.name} elsewhere`} className="flex flex-wrap gap-x-md gap-y-xs list-none">
                {member.links.map((link) => {
                  const Icon = socialIcon(link.label);
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="inline-flex min-h-control-xs items-center gap-xs text-sm text-foreground-light hover:text-brand-primary transition-colors"
                      >
                        <Icon size={16} aria-hidden="true" />
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </GridColumnContainer>
          <GridColumnContainer colSpan={{ base: 12, lg: 4 }} className="flex flex-col justify-center gap-xs">
            <div className="flex items-baseline justify-between gap-sm">
              <h2 className="text-2xs uppercase tracking-label text-muted">Engineering ladder</h2>
              <a
                href="https://www.engineeringladders.com"
                className="inline-flex items-center gap-2xs text-xs text-muted hover:text-brand-primary transition-colors"
              >
                About the framework
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
            <RadarChart axes={ladderChart(member)} label={`${member.name}'s engineering ladder`} />
          </GridColumnContainer>
        </Section>
      </GridColumnContainer>
    </GridRowContainer>
  );
};

export default ProfileHeader;
