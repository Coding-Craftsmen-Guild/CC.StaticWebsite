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
const headerNavLinkVariants = cva(
  "flex items-center px-sm py-xs text-sm transition-colors rounded-sm hover:bg-foreground/10 hover:text-foreground",
  {
    variants: {
      current: {
        true: "text-foreground",
        false: "text-foreground-light",
      },
      hasMenu: {
        true: "pr-2xs",
        false: "",
      },
    },
    defaultVariants: {
      current: false,
      hasMenu: false,
    },
  }
);

const headerNavChevronVariants = cva("transition-transform duration-200", {
  variants: {
    open: {
      true: "rotate-180",
      false: "",
    },
  },
  defaultVariants: {
    open: false,
  },
});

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
      <div className="flex items-center">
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
            className="flex items-center justify-center p-2xs rounded-sm cursor-pointer text-foreground-light hover:text-foreground hover:bg-foreground/10 transition-colors"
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
                  className="flex flex-col px-sm py-xs rounded-sm hover:bg-foreground/10 transition-colors"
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
