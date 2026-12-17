"use client";

import { useEffect } from "react";

/**
 * For a page shown in an iframe: a click on a link opens it in the top window, not in the frame.
 * It listens on `window` in the capture phase, ahead of Next's own link handling, which would
 * otherwise navigate inside the frame.
 */
const EmbedLinks: React.FC = () => {
  useEffect(() => {
    if (window.top === window.self) return;
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download")) return;
      if (link.target && link.target !== "_self") return;
      const url = new URL(link.href, window.location.href);
      // A jump within the preview stays in the frame.
      if (url.pathname === window.location.pathname && url.hash) return;
      event.preventDefault();
      event.stopPropagation();
      window.top?.location.assign(url.href);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  return null;
};

export default EmbedLinks;
