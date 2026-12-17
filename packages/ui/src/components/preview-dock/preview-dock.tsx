"use client";

import { useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cva } from "class-variance-authority";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronDown, ChevronUp, Columns2, X } from "lucide-react";
import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";
import { EASE_OUT } from "../../lib/motion";
import { usePrefersReducedMotion } from "../../lib/use-reduced-motion";
import { Button } from "../button";

const previewDockVariants = cva(
  "fixed inset-x-0 bottom-0 z-50 flex flex-col border-t border-hairline bg-surface-raised shadow-overlay",
  {
    variants: {
      minimized: {
        true: "h-control-lg",
        false: "h-dock",
      },
    },
    defaultVariants: {
      minimized: false,
    },
  },
);

// The same height as the dock, at the end of the body.
const previewDockSpacerVariants = cva("", {
  variants: {
    minimized: {
      true: "h-control-lg",
      false: "h-dock",
    },
  },
  defaultVariants: {
    minimized: false,
  },
});

const previewDockTabVariants = cva("flex shrink-0 items-center border-b -mb-px transition-colors", {
  variants: {
    active: {
      true: "border-brand-primary",
      false: "border-transparent",
    },
  },
  defaultVariants: {
    active: false,
  },
});

const previewDockTabLabelVariants = cva(
  "flex h-control-lg min-w-0 max-w-listbox items-center pl-sm pr-2xs text-sm transition-colors",
  {
    variants: {
      active: {
        true: "text-foreground",
        false: "text-foreground-light hover:text-foreground",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

const previewDockPaneVariants = cva("min-h-0 min-w-0 flex-col", {
  variants: {
    // Compare: every pane side by side, one screen wide and snapping on small screens.
    compare: {
      true: "flex w-full shrink-0 snap-start border-l border-hairline first:border-l-0 md:w-auto md:flex-1 md:shrink",
      false: "flex flex-1",
    },
  },
  defaultVariants: {
    compare: false,
  },
});

interface PreviewDockItem {
  key: string;
  title: string;
  subtitle?: string;
  /** Page shown in the pane's iframe. */
  src: string;
  /** The full page, linked from the pane header. */
  href: string;
}

interface PreviewDockProps {
  items: PreviewDockItem[];
  activeKey?: string;
  onActivate: (key: string) => void;
  onClose: (key: string) => void;
  onCloseAll: () => void;
  /** Accessible name of the dock and its tab list, e.g. "Profile previews". */
  label: string;
  /** Label of each pane's link to the full page. */
  hrefLabel?: string;
  linkComponent?: LinkComponent;
  className?: string;
}

/**
 * A panel docked to the bottom of the viewport that previews pages in iframes, one tab per page.
 * Compare shows every open page side by side. It sits on top of the page; an empty block of the
 * same height at the end of the body keeps the page's own end reachable. Renders nothing without
 * items.
 */
const PreviewDock: React.FC<PreviewDockProps> = ({
  items,
  activeKey,
  onActivate,
  onClose,
  onCloseAll,
  label,
  hrefLabel = "Full page",
  linkComponent: Link = DefaultLink,
  className,
}) => {
  const id = useId();
  const reducedMotion = usePrefersReducedMotion();
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const [compare, setCompare] = useState(false);
  const [minimized, setMinimized] = useState(false);

  if (items.length === 0) return null;

  const active = items.find((item) => item.key === activeKey) ?? items[0]!;
  const comparing = compare && items.length > 1;
  const tabId = (key: string) => `${id}-tab-${key}`;
  const paneId = (key: string) => `${id}-pane-${key}`;
  const panesId = `${id}-panes`;

  const activate = (key: string) => {
    onActivate(key);
    setMinimized(false);
  };

  // Arrow keys, Home and End move between tabs (roving tabindex).
  const onTabKey = (event: React.KeyboardEvent, index: number) => {
    const last = items.length - 1;
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % items.length
        : event.key === "ArrowLeft"
          ? (index - 1 + items.length) % items.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : undefined;
    if (next === undefined) return;
    event.preventDefault();
    const key = items[next]!.key;
    activate(key);
    tabRefs.current.get(key)?.focus();
  };

  const dock = (
    <>
      {/* Room at the end of the page for the dock, so the footer can scroll above it. */}
      <div aria-hidden="true" className={previewDockSpacerVariants({ minimized })} />
      <motion.div
        role="region"
        aria-label={label}
        // Lets the page keep focused content clear of the dock (scroll-padding in the app CSS).
        data-preview-dock={minimized ? "minimized" : "open"}
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, ease: EASE_OUT }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && !minimized) setMinimized(true);
        }}
        className={cn(previewDockVariants({ minimized }), className)}
      >
        <div className="flex h-control-lg shrink-0 items-stretch gap-x-xs border-b border-hairline px-xs md:px-sm">
          <div role="tablist" aria-label={label} className="flex min-w-0 flex-1 overflow-x-auto">
            {items.map((item, index) => {
              const selected = item.key === active.key;
              return (
                <div key={item.key} className={previewDockTabVariants({ active: selected })}>
                  <button
                    ref={(node) => {
                      if (node) tabRefs.current.set(item.key, node);
                      else tabRefs.current.delete(item.key);
                    }}
                    type="button"
                    role="tab"
                    id={tabId(item.key)}
                    aria-selected={selected}
                    aria-controls={paneId(item.key)}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => activate(item.key)}
                    onKeyDown={(event) => onTabKey(event, index)}
                    className={previewDockTabLabelVariants({ active: selected })}
                  >
                    <span className="truncate text-inherit">{item.title}</span>
                  </button>
                  <button
                    type="button"
                    aria-label={`Close ${item.title}`}
                    onClick={() => onClose(item.key)}
                    className="flex size-control-sm items-center justify-center rounded-sm text-muted transition-colors hover:text-foreground"
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
          <div className="flex shrink-0 items-center gap-2xs">
            {items.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                color="neutral"
                size="xs"
                aria-pressed={comparing}
                onClick={() => {
                  setCompare(!comparing);
                  setMinimized(false);
                }}
              >
                <Columns2 size={14} aria-hidden="true" />
                <span className="hidden text-xs sm:inline">Compare</span>
              </Button>
            )}
            <Button
              type="button"
              variant="ghost"
              color="neutral"
              size="xs"
              aria-label={minimized ? "Expand previews" : "Minimize previews"}
              aria-expanded={!minimized}
              aria-controls={panesId}
              onClick={() => setMinimized(!minimized)}
            >
              {minimized ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
            </Button>
            <Button
              type="button"
              variant="ghost"
              color="neutral"
              size="xs"
              aria-label="Close all previews"
              onClick={onCloseAll}
            >
              <X size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div id={panesId} hidden={minimized} className="flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto md:overflow-x-visible">
          {items.map((item) => (
            <section
              key={item.key}
              role="tabpanel"
              id={paneId(item.key)}
              aria-labelledby={tabId(item.key)}
              // Tabs: every pane stays mounted, so switching back does not reload its page.
              hidden={!comparing && item.key !== active.key}
              className={previewDockPaneVariants({ compare: comparing })}
            >
              <div className="flex shrink-0 items-center justify-between gap-x-sm border-b border-hairline px-sm py-xs">
                <div className="flex min-w-0 flex-col">
                  <p className="truncate text-base font-medium text-foreground">{item.title}</p>
                  {item.subtitle && <span className="truncate text-xs text-muted">{item.subtitle}</span>}
                </div>
                <Button asChild variant="outlined" size="sm" className="shrink-0">
                  <Link href={item.href}>
                    {hrefLabel}
                    <span className="sr-only">: {item.title}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </Button>
              </div>
              <iframe
                src={item.src}
                title={`${item.title}: preview`}
                loading="lazy"
                className="min-h-0 w-full flex-1 border-0 bg-background"
              />
            </section>
          ))}
        </div>
        <p role="status" className="sr-only">
          {comparing ? `Comparing ${items.length} previews` : `Showing ${active.title}`}
        </p>
      </motion.div>
    </>
  );

  return createPortal(dock, document.body);
};

export {
  PreviewDock,
  previewDockPaneVariants,
  previewDockSpacerVariants,
  previewDockTabLabelVariants,
  previewDockTabVariants,
  previewDockVariants,
};
export type { PreviewDockItem, PreviewDockProps };
