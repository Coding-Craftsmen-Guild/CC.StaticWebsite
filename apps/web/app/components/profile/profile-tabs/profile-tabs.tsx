"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { EASE_OUT, usePrefersReducedMotion } from "@repo/ui";
import type { TabNavItem } from "@repo/ui";
import ProfileTabBar from "../profile-tab-bar";

interface ProfileTabsProps {
  /** Accessible name of the tab bar. */
  label: string;
  items: Array<Omit<TabNavItem, "current">>;
  /** The open tab (the page). */
  children: React.ReactNode;
}

/**
 * The profile's tab bar and the open tab under it. The bar sticks below the site header while the
 * tab scrolls past. A new tab slides in from the side of the tab that was clicked (from the right
 * for a tab further along), like panels; if the bar was stuck, the page first returns to the top
 * of the tab. The layout keeps this mounted between tabs, so it reads the open tab from the URL.
 */
const ProfileTabs: React.FC<ProfileTabsProps> = ({ label, items, children }) => {
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const indexOf = (path: string) => items.findIndex((item) => item.href === path);

  // The direction of the last change: 1 when the new tab is to the right of the old one.
  const [shown, setShown] = useState(pathname);
  const [direction, setDirection] = useState(1);
  if (shown !== pathname) {
    setDirection(indexOf(pathname) >= indexOf(shown) ? 1 : -1);
    setShown(pathname);
  }

  // When the bar is stuck, bring the start of the new tab up under it. Only on a tab change:
  // on arrival the page starts at its top (the banner), wherever the previous page was scrolled.
  const arrived = useRef(pathname);
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || arrived.current === pathname) return;
    arrived.current = "";
    const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--spacing-header")) || 0;
    const top = frame.getBoundingClientRect().top;
    if (top < header) window.scrollTo({ top: window.scrollY + top - header });
  }, [pathname]);

  return (
    <div ref={frameRef}>
      <div className="sticky top-header z-40">
        <ProfileTabBar label={label} items={items} current={pathname} />
      </div>
      {/* clip: the sliding panel must not widen the page. */}
      <div className="overflow-x-clip">
        <motion.div
          key={pathname}
          initial={reducedMotion ? false : { x: direction * 64, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default ProfileTabs;
