"use client";

import { useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { Avatar, Badge, Button, DataTable, PreviewDock } from "@repo/ui";
import type { DataTableColumn, PreviewDockItem } from "@repo/ui";
import { ContactLink } from "../contact-dialog";

interface MemberRow {
  slug: string;
  name: string;
  role: string;
  craft: string;
  location: string;
  availability: string;
  /** Hours a week open for work; sorts the availability column. */
  hours: number;
  tone: "positive" | "accent" | "neutral";
  years: number;
  /** The first few skills, shown as chips. */
  skills: string[];
  works: number;
  insights: number;
}

interface MembersDirectoryProps {
  members: MemberRow[];
}

/** The md breakpoint: from here a row opens the preview dock; below it, the profile page. */
const DOCK_QUERY = "(min-width: 768px)";

/** Previews open at once; opening another closes the oldest. */
const MAX_OPEN = 4;

/**
 * The members table. Clicking a row opens the member's profile home in the preview dock at the
 * bottom of the screen; several open previews are tabs, and can sit side by side to compare.
 */
const MembersDirectory: React.FC<MembersDirectoryProps> = ({ members }) => {
  const [open, setOpen] = useState<string[]>([]);
  const [active, setActive] = useState<string | undefined>();
  const router = useRouter();

  const preview = (slug: string) => {
    // On a phone the dock would leave a small window over the list, so the profile opens instead.
    if (!window.matchMedia(DOCK_QUERY).matches) {
      router.push(`/members/${slug}`);
      return;
    }
    setOpen((keys) => (keys.includes(slug) ? keys : [...keys, slug].slice(-MAX_OPEN)));
    setActive(slug);
  };

  const close = (slug: string) => {
    const rest = open.filter((key) => key !== slug);
    setOpen(rest);
    if (active === slug) setActive(rest.at(-1));
  };

  const closeAll = () => {
    setOpen([]);
    setActive(undefined);
  };

  const columns: DataTableColumn<MemberRow>[] = [
    {
      key: "name",
      header: "Member",
      rowHeader: true,
      sortValue: (row) => row.name,
      cell: (row) => (
        <div className="flex items-center gap-sm">
          <Avatar name={row.name} size="sm" />
          <div className="flex min-w-0 flex-col">
            {/* Stretched over the whole row, so the row is the click target. */}
            <button
              type="button"
              onClick={() => preview(row.slug)}
              aria-pressed={open.includes(row.slug)}
              className="w-fit text-left text-sm font-medium text-foreground after:absolute after:inset-0 hover:text-brand-primary"
            >
              {row.name}
              <span className="sr-only">: open the profile</span>
            </button>
            <span className="text-xs text-muted">{row.role}</span>
            {/* The Craft and Availability columns are hidden on narrow screens; show them here. */}
            <span className="pt-2xs text-xs text-foreground-light md:hidden">{row.craft}</span>
            <Badge label={row.availability} tone={row.tone} className="mt-xs w-fit whitespace-nowrap sm:hidden" />
          </div>
        </div>
      ),
    },
    { key: "craft", header: "Craft", hideBelow: "md", sortValue: (row) => row.craft, cell: (row) => row.craft },
    {
      key: "years",
      header: "Years",
      align: "end",
      sortValue: (row) => row.years,
      cell: (row) => row.years,
    },
    {
      key: "location",
      header: "Location",
      hideBelow: "lg",
      sortValue: (row) => row.location,
      cell: (row) => row.location,
    },
    {
      key: "availability",
      header: "Availability",
      hideBelow: "sm",
      sortValue: (row) => row.hours,
      cell: (row) => <Badge label={row.availability} tone={row.tone} className="whitespace-nowrap" />,
    },
    {
      key: "skills",
      header: "Top skills",
      hideBelow: "xl",
      cell: (row) => <span className="line-clamp-2 text-sm">{row.skills.join(" · ")}</span>,
    },
    {
      key: "works",
      header: "Projects",
      align: "end",
      hideBelow: "md",
      sortValue: (row) => row.works,
      cell: (row) => row.works,
    },
    {
      key: "insights",
      header: "Insights",
      align: "end",
      hideBelow: "lg",
      sortValue: (row) => row.insights,
      cell: (row) => row.insights,
    },
  ];

  const items: PreviewDockItem[] = open.flatMap((slug) => {
    const row = members.find((member) => member.slug === slug);
    return row
      ? [
          {
            key: row.slug,
            title: row.name,
            subtitle: `${row.role} · ${row.craft}`,
            src: `/members/${row.slug}/preview`,
            href: `/members/${row.slug}`,
          },
        ]
      : [];
  });

  return (
    <>
      <DataTable
        caption="Guild members. Select a member to open the profile."
        columns={columns}
        rows={members}
        getRowKey={(row) => row.slug}
        isRowSelected={(row) => open.includes(row.slug)}
        defaultSort={{ key: "years", direction: "descending" }}
        // Solid, so the rows read over the image of the media row it sits in.
        className="bg-background"
      />
      <PreviewDock
        label="Profile previews"
        items={items}
        activeKey={active}
        onActivate={setActive}
        onClose={close}
        onCloseAll={closeAll}
        hrefLabel="Full profile"
        linkComponent={NextLink}
        // The dock grows over the screen first, so the profile replaces the preview in place. The
        // list under it returns to the top first: the router keeps the offset while the new
        // page's top is still in view, which would open the profile part way down.
        onNavigate={(href) => {
          window.scrollTo({ top: 0, behavior: "instant" });
          router.push(href);
        }}
        itemActions={(item) => (
          <Button asChild variant="ghost" size="sm">
            <ContactLink member={item.key}>
              Talk to {item.title.split(" ")[0]}
              <span className="sr-only">: open the contact form</span>
            </ContactLink>
          </Button>
        )}
      />
    </>
  );
};

export default MembersDirectory;
export type { MemberRow, MembersDirectoryProps };
