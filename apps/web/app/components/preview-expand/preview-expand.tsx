"use client";

import { useEffect, useState } from "react";
import { cva } from "class-variance-authority";
import { PREVIEW_DOCK_EXPAND, type PreviewDockExpandMessage } from "@repo/ui";

interface PreviewExpandProps {
  /** Pages this preview stands for: the reveal runs only when the dock opens one of them. */
  hrefs: string[];
  /** What the full page shows above the preview's content (its banner), folded away until then. */
  children: React.ReactNode;
}

// Rows from 0fr to 1fr: the height animates to the content's own, whatever it is.
const previewExpandVariants = cva(
  "grid transition-[grid-template-rows] duration-500 motion-reduce:transition-none",
  {
    variants: {
      expanded: {
        true: "grid-rows-[1fr]",
        false: "grid-rows-[0fr]",
      },
    },
    defaultVariants: { expanded: false },
  },
);

const isExpandMessage = (data: unknown): data is PreviewDockExpandMessage =>
  typeof data === "object" &&
  data !== null &&
  (data as { type?: unknown }).type === PREVIEW_DOCK_EXPAND &&
  typeof (data as { href?: unknown }).href === "string";

/**
 * For a preview page in the PreviewDock: holds the parts of the full page that sit above the
 * preview's content, folded to no height. When the dock starts growing to open one of `hrefs`
 * (PREVIEW_DOCK_EXPAND), they unfold over the same half second and the frame returns to its top,
 * so the pane already looks like the page that replaces it. Folded, they are inert.
 */
const PreviewExpand: React.FC<PreviewExpandProps> = ({ hrefs, children }) => {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      if (!isExpandMessage(event.data)) return;
      const path = new URL(event.data.href, window.location.href).pathname;
      if (!hrefs.includes(path)) return;
      setExpanded(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [hrefs]);

  return (
    <div className={previewExpandVariants({ expanded })}>
      <div className="min-h-0 overflow-hidden" inert={!expanded}>
        {children}
      </div>
    </div>
  );
};

export default PreviewExpand;
