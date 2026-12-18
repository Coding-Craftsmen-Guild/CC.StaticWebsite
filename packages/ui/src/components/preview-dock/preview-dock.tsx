"use client";

import { useEffect, useId, useRef, useState } from "react";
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

const previewDockTabVariants = cva("flex shrink-0 items-center border-b transition-colors", {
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
  "flex h-full min-w-0 max-w-listbox items-center pl-sm pr-2xs text-sm transition-colors",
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

/** Message a page in a pane posts to its parent to open a URL in the top window. */
const PREVIEW_DOCK_NAVIGATE = "preview-dock:navigate";

interface PreviewDockNavigateMessage {
  type: typeof PREVIEW_DOCK_NAVIGATE;
  /** Same-origin path, e.g. "/members/ada". */
  href: string;
}

// Resize limits for the open dock, in px: room for the tab bar, a pane header and some of the page,
// and at most the viewport below the site header.
const MIN_DOCK_HEIGHT = 200; // no theme token for this size
const RESIZE_STEP = 40; // no theme token for this size

// The site header's height (the theme's --spacing-header): the dock never covers it, so opening a
// page lines the pane up with where that page will sit under the header.
const headerHeight = () =>
  parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--spacing-header")) || 0;

const maxDockHeight = () => window.innerHeight - headerHeight();

const clampDockHeight = (height: number) => Math.round(Math.min(maxDockHeight(), Math.max(MIN_DOCK_HEIGHT, height)));

/**
 * Message the dock posts to a pane's page when it starts growing to open `href`, so the page can
 * show the parts the full page has above its content (e.g. a banner) while the dock grows.
 */
const PREVIEW_DOCK_EXPAND = "preview-dock:expand";

interface PreviewDockExpandMessage {
  type: typeof PREVIEW_DOCK_EXPAND;
  href: string;
}

const isNavigateMessage = (data: unknown): data is PreviewDockNavigateMessage =>
  typeof data === "object" &&
  data !== null &&
  (data as { type?: unknown }).type === PREVIEW_DOCK_NAVIGATE &&
  typeof (data as { href?: unknown }).href === "string";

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
  /**
   * Opens a page in the app without a reload (e.g. the router's push). When set, following the
   * full-page link, or a link inside a pane (a page that posts PREVIEW_DOCK_NAVIGATE), first grows
   * the dock up to the site header around that pane (posting PREVIEW_DOCK_EXPAND to the pane's
   * page, which may unfold its banner meanwhile), then calls this; the new page replaces it.
   * Without it the full-page link is an ordinary link.
   */
  onNavigate?: (href: string) => void;
  /** Extra actions in a pane's header, before the full-page link, e.g. a contact button. */
  itemActions?: (item: PreviewDockItem) => React.ReactNode;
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
  onNavigate,
  itemActions,
  className,
}) => {
  const id = useId();
  const reducedMotion = usePrefersReducedMotion();
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const frameRefs = useRef(new Map<string, HTMLIFrameElement>());
  const [compare, setCompare] = useState(false);
  const [minimized, setMinimized] = useState(false);
  // The page being opened: the dock grows over the screen around its pane, then navigates.
  const [opening, setOpening] = useState<string | undefined>();
  const expanded = opening !== undefined;
  const navigated = useRef<string | undefined>(undefined);
  // The height the person dragged the dock to; until then `h-dock` applies.
  const [height, setHeight] = useState<number | undefined>();
  const drag = useRef<{ startY: number; startHeight: number } | undefined>(undefined);

  // A dragged height overrides --spacing-dock on <html>, so the dock, its spacer and the page's
  // scroll padding (all sized from that variable) follow it together.
  useEffect(() => {
    if (height === undefined) return;
    const root = document.documentElement;
    root.style.setProperty("--spacing-dock", `${height}px`);
    return () => {
      root.style.removeProperty("--spacing-dock");
    };
  }, [height]);

  // A link clicked inside a pane asks, by message, to open its page in the app.
  useEffect(() => {
    if (!onNavigate) return;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || !isNavigateMessage(event.data)) return;
      const source = [...frameRefs.current].find(([, frame]) => frame.contentWindow === event.source);
      if (!source) return;
      onActivate(source[0]);
      setCompare(false);
      setMinimized(false);
      setOpening(event.data.href);
      source[1].contentWindow?.postMessage(
        { type: PREVIEW_DOCK_EXPAND, href: event.data.href } satisfies PreviewDockExpandMessage,
        window.location.origin,
      );
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onNavigate, onActivate]);

  if (items.length === 0) return null;

  const active = items.find((item) => item.key === activeKey) ?? items[0]!;
  const comparing = compare && items.length > 1 && !expanded;
  const tabId = (key: string) => `${id}-tab-${key}`;
  const paneId = (key: string) => `${id}-pane-${key}`;
  const panesId = `${id}-panes`;

  // Until dragged, the dock is `h-dock` tall: min(480px, 50dvh) in the app theme.
  const currentHeight = () => height ?? Math.min(480, window.innerHeight / 2);

  const onResizeKey = (event: React.KeyboardEvent) => {
    const next =
      event.key === "ArrowUp"
        ? currentHeight() + RESIZE_STEP
        : event.key === "ArrowDown"
          ? currentHeight() - RESIZE_STEP
          : event.key === "Home"
            ? MIN_DOCK_HEIGHT
            : event.key === "End"
              ? window.innerHeight
              : undefined;
    if (next === undefined) return;
    event.preventDefault();
    setHeight(clampDockHeight(next));
  };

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
        aria-busy={expanded || undefined}
        initial={{ y: "100%" }}
        // Opening a page: from its docked height up to the site header.
        animate={expanded ? { y: 0, height: maxDockHeight() } : { y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.5, ease: EASE_OUT }}
        onAnimationComplete={() => {
          if (opening === undefined || navigated.current === opening) return;
          navigated.current = opening;
          onNavigate?.(opening);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && !minimized) setMinimized(true);
        }}
        className={cn(previewDockVariants({ minimized }), className)}
      >
        {!minimized && !expanded && (
          // The top edge: drag it, or focus it and use the arrow keys, to make the dock taller or shorter.
          // A focusable separator with a value is a widget in ARIA (a window splitter); jsx-a11y
          // only knows the static separator.
          // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
          <div
            role="separator"
            aria-orientation="horizontal"
            aria-label="Resize previews"
            aria-controls={panesId}
            aria-valuemin={MIN_DOCK_HEIGHT}
            aria-valuemax={Math.round(maxDockHeight())}
            aria-valuenow={Math.round(currentHeight())}
            aria-valuetext={`${Math.round((currentHeight() / window.innerHeight) * 100)}% of the screen`}
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={0}
            onKeyDown={onResizeKey}
            onPointerDown={(event) => {
              if (event.button !== 0) return;
              event.preventDefault();
              event.currentTarget.setPointerCapture(event.pointerId);
              drag.current = { startY: event.clientY, startHeight: currentHeight() };
            }}
            onPointerMove={(event) => {
              if (!drag.current) return;
              setHeight(clampDockHeight(drag.current.startHeight + drag.current.startY - event.clientY));
            }}
            onPointerUp={() => {
              drag.current = undefined;
            }}
            onPointerCancel={() => {
              drag.current = undefined;
            }}
            onDoubleClick={() => setHeight(undefined)}
            className="group absolute inset-x-0 -top-xs z-10 flex h-sm cursor-row-resize touch-none select-none items-center justify-center"
          >
            <span
              aria-hidden="true"
              className="h-2xs w-xl rounded-sm bg-border-strong transition-colors group-hover:bg-brand-primary group-focus-visible:bg-brand-primary group-active:bg-brand-primary"
            />
          </div>
        )}
        <motion.div
          inert={expanded}
          animate={expanded ? { height: 0, opacity: 0 } : {}}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: EASE_OUT }}
          className="flex h-control-lg shrink-0 items-stretch gap-x-xs overflow-hidden border-b border-hairline px-xs md:px-sm"
        >
          <div role="tablist" aria-label={label} className="-mb-px flex min-w-0 flex-1 overflow-x-auto scrollbar-none">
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
              size="sm"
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
              size="sm"
              aria-label="Close all previews"
              onClick={onCloseAll}
            >
              <X size={16} aria-hidden="true" />
            </Button>
          </div>
        </motion.div>

        <div id={panesId} hidden={minimized} className="flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden md:overflow-visible">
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
              <motion.div
                inert={expanded}
                animate={expanded ? { height: 0, opacity: 0 } : {}}
                transition={{ duration: reducedMotion ? 0 : 0.5, ease: EASE_OUT }}
                className="flex shrink-0 items-center justify-between gap-x-sm overflow-hidden border-b border-hairline px-sm py-xs"
              >
                <div className="flex min-w-0 flex-col">
                  <p className="truncate text-base font-medium text-foreground">{item.title}</p>
                  {item.subtitle && <span className="truncate text-xs text-muted">{item.subtitle}</span>}
                </div>
                <div className="flex shrink-0 items-center gap-xs">
                  {itemActions?.(item)}
                <Button asChild variant="outlined" size="sm" className="shrink-0">
                  <Link
                    href={item.href}
                    onClick={(event) => {
                      // A plain click opens the page in place; modifier clicks keep the browser's behavior.
                      if (!onNavigate || event.button !== 0) return;
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      setOpening(item.href);
                      frameRefs.current.get(item.key)?.contentWindow?.postMessage(
                        { type: PREVIEW_DOCK_EXPAND, href: item.href } satisfies PreviewDockExpandMessage,
                        window.location.origin,
                      );
                    }}
                  >
                    {hrefLabel}
                    <span className="sr-only">: {item.title}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </Button>
                </div>
              </motion.div>
              <iframe
                ref={(node) => {
                  if (node) frameRefs.current.set(item.key, node);
                  else frameRefs.current.delete(item.key);
                }}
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
  PREVIEW_DOCK_EXPAND,
  PREVIEW_DOCK_NAVIGATE,
  PreviewDock,
  previewDockPaneVariants,
  previewDockSpacerVariants,
  previewDockTabLabelVariants,
  previewDockTabVariants,
  previewDockVariants,
};
export type { PreviewDockExpandMessage, PreviewDockItem, PreviewDockNavigateMessage, PreviewDockProps };
