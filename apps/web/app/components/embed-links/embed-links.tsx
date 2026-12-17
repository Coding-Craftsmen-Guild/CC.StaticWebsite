"use client";

import { useEffect } from "react";
import { PREVIEW_DOCK_NAVIGATE, type PreviewDockNavigateMessage } from "@repo/ui";
import { CONTACT_DIALOG_OPEN, type ContactDialogMessage, type ContactInquiry } from "../contact-dialog";

/**
 * For a page shown in an iframe: a click on a link opens it in the top window, not in the frame.
 * Inside the PreviewDock it asks the dock to open the page in the app (no reload), and a contact
 * link (`ContactLink`) asks the page around the frame for the contact popup; a same-origin
 * link anywhere else loads in the top window.
 * It listens on `window` in the capture phase, ahead of Next's own link handling, which would
 * otherwise navigate inside the frame.
 */
/** Whether the parent page shows a PreviewDock (same origin, so its document is readable). */
const hasPreviewDock = (): boolean => {
  try {
    return Boolean(window.parent.document.querySelector("[data-preview-dock]"));
  } catch {
    return false;
  }
};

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
      // A contact link opens the contact popup of the page around the frame.
      if (link.dataset.contactInquiry && window.parent !== window.self) {
        const contact: ContactDialogMessage = {
          type: CONTACT_DIALOG_OPEN,
          member: link.dataset.contactMember,
          inquiry: link.dataset.contactInquiry as ContactInquiry,
        };
        window.parent.postMessage(contact, window.location.origin);
        return;
      }
      if (url.origin === window.location.origin && window.parent !== window.self) {
        const message: PreviewDockNavigateMessage = {
          type: PREVIEW_DOCK_NAVIGATE,
          href: `${url.pathname}${url.search}${url.hash}`,
        };
        if (hasPreviewDock()) {
          window.parent.postMessage(message, window.location.origin);
          return;
        }
      }
      window.top?.location.assign(url.href);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  return null;
};

export default EmbedLinks;
