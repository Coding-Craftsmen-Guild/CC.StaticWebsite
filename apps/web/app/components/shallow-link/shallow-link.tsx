"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { LinkComponentProps } from "@repo/ui";

/**
 * A link that only changes the query of the current page (filter chips, "Show all"). A plain click
 * on the same path pushes the new URL with `history.pushState`: no server request, and listings
 * that read `useListingParams` update at once. Other paths, and modified clicks, behave as NextLink.
 * Not prefetched: the target is the page already on screen.
 */
const ShallowLink: React.FC<LinkComponentProps> = ({ href, onClick, ...props }) => {
  const pathname = usePathname();

  return (
    <NextLink
      href={href}
      scroll={false}
      prefetch={false}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin || url.pathname !== pathname) return;
        event.preventDefault();
        window.history.pushState(null, "", url.pathname + url.search + url.hash);
      }}
      {...props}
    />
  );
};

export default ShallowLink;
