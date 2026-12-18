"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cva } from "class-variance-authority";
import { Menu, X } from "lucide-react";
import { cn } from "../../lib/utils";

const headerNavVariants = cva("", {
  variants: {
    // Below md the nav is a disclosure panel under the header; from md up it is always an inline row.
    open: {
      true: [
        "block absolute top-full inset-x-0 z-50 max-h-screen overflow-y-auto",
        "p-sm bg-surface-raised border-b border-border shadow-overlay",
        "md:static md:p-0 md:bg-transparent md:border-0 md:shadow-none md:overflow-visible",
      ],
      false: "hidden md:block",
    },
  },
  defaultVariants: {
    open: false,
  },
});

interface HeaderNavProps {
  /** HeaderNavItem elements; each renders an <li> of the nav list. */
  children: React.ReactNode;
  /** Always-visible controls next to the menu button, e.g. HeaderThemeToggle. */
  actions?: React.ReactNode;
  /** Accessible name of the nav landmark. */
  label?: string;
  className?: string;
}

const HeaderNav: React.FC<HeaderNavProps> = ({ children, actions, label = "Main", className }) => {
  const [open, setOpen] = useState(false);
  const navId = useId();
  const navRef = useRef<HTMLElement>(null);

  // While the mobile panel is open: Esc closes it, and following a link in it closes it.
  useEffect(() => {
    if (!open) return;
    const nav = navRef.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    nav?.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      nav?.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <div className={cn("flex items-center gap-xs", className)}>
      <nav ref={navRef} id={navId} aria-label={label} className={headerNavVariants({ open })}>
        {/* The items are a list: each child is a HeaderNavItem, which renders an <li>. */}
        <ul className="flex list-none flex-col items-stretch gap-2xs md:flex-row md:items-center md:gap-xs">{children}</ul>
      </nav>
      {actions}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={navId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="flex size-control-md shrink-0 items-center justify-center rounded-sm cursor-pointer text-foreground hover:bg-foreground/10 transition-colors md:hidden"
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>
    </div>
  );
};

export { HeaderNav, headerNavVariants };
export type { HeaderNavProps };
