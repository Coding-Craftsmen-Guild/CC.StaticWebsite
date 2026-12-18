"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/utils";
import { DefaultLink, type LinkComponent } from "../../lib/link";

const headerNavMenuVariants = cva("z-50 md:absolute md:top-full md:left-0 md:pt-xs", {
  variants: {
    // Opens on click / Enter / Space via the chevron button. Pointer hover also shows it from md up.
    open: {
      true: "block",
      false: "hidden md:group-hover:block",
    },
  },
  defaultVariants: {
    open: false,
  },
});

// The link of the section the visitor is in reads as selected (aria-current="page" on the exact page).
// With a menu, the link and its chevron button are one control to the eye: the highlight
// is on the wrapper around both (headerNavControlVariants), not on the link.
// Below md the link fills its row and is a 44px touch target.
const headerNavLinkVariants = cva(
  "flex flex-1 items-center min-h-control-md py-xs text-sm transition-colors rounded-sm md:flex-none md:min-h-0",
  {
  variants: {
    current: {
      true: "text-foreground",
      false: "text-foreground-light",
    },
    hasMenu: {
      true: "pl-sm pr-2xs group-hover:text-foreground",
      false: "px-sm hover:bg-foreground/10 hover:text-foreground",
    },
  },
  defaultVariants: {
    current: false,
    hasMenu: false,
  },
  },
);

const headerNavControlVariants = cva("flex items-center rounded-sm transition-colors", {
  variants: {
    hasMenu: {
      // Highlighted while the pointer is anywhere on the item, its menu included.
      true: "group-hover:bg-foreground/10",
      false: "",
    },
    open: {
      true: "bg-foreground/10",
      false: "",
    },
  },
  defaultVariants: {
    hasMenu: false,
    open: false,
  },
});

const headerNavChevronVariants = cva("transition-transform duration-200", {
  variants: {
    // Points up while the menu shows: opened by the button, or by pointer hover from md up.
    open: {
      true: "rotate-180",
      false: "md:group-hover:rotate-180",
    },
  },
  defaultVariants: {
    open: false,
  },
});

/** The md breakpoint: from here the nav is a row and its menus float. */
const FLOATING_MENU_QUERY = "(min-width: 768px)";

interface HeaderNavDropdownItem {
  label: string;
  href: string;
  description?: string;
}

interface HeaderNavItemProps {
  label: string;
  href?: string;
  items?: HeaderNavDropdownItem[];
  linkComponent?: LinkComponent;
  /** "page" when this is the page shown; "section" when the page is inside this item's section. */
  current?: "page" | "section";
  className?: string;
}

const HeaderNavItem: React.FC<HeaderNavItemProps> = ({
  label,
  href = "#",
  items,
  linkComponent: Link = DefaultLink,
  current,
  className,
}) => {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const hasMenu = Boolean(items?.length);
  const itemRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // While the menu is open: Esc closes it and returns focus to the chevron button;
  // focus leaving this item (Tab past the last link, or a click elsewhere) closes it.
  useEffect(() => {
    const item = itemRef.current;
    if (!open || !item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onFocusOut = (event: FocusEvent) => {
      // Only where the menu floats (from md up). In the phone panel a closing menu moves the rows
      // under the finger, so the tap that took focus away would miss its target.
      if (!window.matchMedia(FLOATING_MENU_QUERY).matches) return;
      if (!item.contains(event.relatedTarget as Node | null)) setOpen(false);
    };
    item.addEventListener("keydown", onKeyDown);
    item.addEventListener("focusout", onFocusOut);
    return () => {
      item.removeEventListener("keydown", onKeyDown);
      item.removeEventListener("focusout", onFocusOut);
    };
  }, [open]);

  return (
    <li ref={itemRef} className={cn("relative group", className)}>
      <div className={headerNavControlVariants({ hasMenu, open })}>
        <Link
          href={href}
          aria-current={current === "page" ? "page" : undefined}
          className={headerNavLinkVariants({ current: Boolean(current), hasMenu })}
        >
          {label}
        </Link>
        {hasMenu && (
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={`${label} menu`}
            onClick={() => setOpen((value) => !value)}
            className="flex items-center justify-center self-stretch w-control-md rounded-sm cursor-pointer text-foreground-light group-hover:text-foreground transition-colors md:w-auto md:pl-2xs md:pr-xs"
          >
            <ChevronDown size={14} aria-hidden="true" className={headerNavChevronVariants({ open })} />
          </button>
        )}
      </div>

      {hasMenu && (
        <div id={menuId} className={headerNavMenuVariants({ open })}>
          <ul className="flex flex-col gap-2xs list-none pl-sm md:p-xs md:min-w-menu md:bg-surface-raised md:border md:border-border md:rounded-sm md:shadow-overlay">
            {items!.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex flex-col justify-center min-h-control-md px-sm py-xs rounded-sm hover:bg-foreground/10 transition-colors"
                >
                  <span className="text-sm text-foreground">{item.label}</span>
                  {item.description && <span className="text-xs text-muted">{item.description}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
};

export { HeaderNavItem, headerNavLinkVariants };
export type { HeaderNavItemProps, HeaderNavDropdownItem };
