import NextImage from "next/image";
import NextLink from "next/link";
import {
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  GridColumnContainer,
  GridRowContainer,
  Section,
  TabNav,
  Tag,
  cn,
} from "@repo/ui";
import type { MediaProp, TabNavItem } from "@repo/ui";
import { availabilityLabel, contactHref, firstName, getCraft } from "../../../data/queries";
import type { Member, ProfileBackground } from "../../../data/types";
import { availabilityTone } from "../../cards/member-card";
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
        <GuildEmblem className="absolute inset-y-0 right-sm md:right-xl h-full opacity-10" />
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

interface ProfileHeaderProps {
  member: Member;
  background: ProfileBackground;
  tabs: TabNavItem[];
}

/** The top of a member's micro-site: their background, identity, availability and tab bar. */
const ProfileHeader: React.FC<ProfileHeaderProps> = ({ member, background, tabs }) => {
  const craft = getCraft(member.craft);

  return (
    <GridRowContainer bgColor="background" className="pt-header" media={mediaFor(background)}>
      <GridColumnContainer colSpan={12}>
        <Section className="pt-xl">
          <GridColumnContainer colSpan={12} className="flex flex-col gap-lg">
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "Members", href: "/members" }, { label: member.name }]}
              linkComponent={NextLink}
            />
            <div className="flex flex-col gap-y-md md:flex-row md:items-center md:gap-x-lg">
              <Avatar name={member.name} className="size-24 text-3xl" />
              <div className="flex flex-col gap-sm">
                {craft && <Tag label={craft.name} />}
                <h1 className="text-5xl">{member.name}</h1>
                <p className="text-foreground-light">
                  {member.role} · {member.location}
                </p>
                <Badge label={availabilityLabel[member.availability]} tone={availabilityTone[member.availability]} />
              </div>
            </div>
            <TabNav
              label={`${member.name}'s profile`}
              items={tabs}
              linkComponent={NextLink}
              actions={
                <Button asChild size="sm">
                  <NextLink href={contactHref(member)}>Talk to {firstName(member)}</NextLink>
                </Button>
              }
            />
          </GridColumnContainer>
        </Section>
      </GridColumnContainer>
    </GridRowContainer>
  );
};

export default ProfileHeader;
