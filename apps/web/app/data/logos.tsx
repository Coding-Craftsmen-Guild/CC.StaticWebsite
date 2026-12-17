import { BadgeCheck, Handshake } from "lucide-react";
import type { LogoWallItem } from "@repo/ui";
import type { CraftCertification } from "./types";

/** Up to two initials, as a stand-in for a client logo until the guild has the real artwork. */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/** Certifications and partnerships for a LogoCarousel: a badge or a handshake above each name. */
const certificationLogos = (list: CraftCertification[]): LogoWallItem[] =>
  list.map((c) => ({
    name: c.name,
    detail: c.issuer,
    mark: c.issuer === "Partner" ? <Handshake size={28} /> : <BadgeCheck size={28} />,
  }));

/** Clients for a LogoCarousel. `mark` takes the client's logo; initials stand in for now. */
const clientLogos = (list: Array<{ name: string; detail?: string }>): LogoWallItem[] =>
  list.map((client) => ({
    ...client,
    mark: <span className="text-3xl font-light">{initials(client.name)}</span>,
  }));

export { certificationLogos, clientLogos };
