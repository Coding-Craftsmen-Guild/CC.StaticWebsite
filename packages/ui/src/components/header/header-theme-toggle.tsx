"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "../../lib/utils";

interface HeaderThemeToggleProps {
  className?: string;
}

// The theme lives on <html data-theme>; read it as an external store so the
// button stays in sync without setting state inside an effect.
const subscribeToTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
};

const getIsDark = () =>
  document.documentElement.getAttribute("data-theme") === "dark";

// Dark is the default theme, so the server render assumes it.
const getServerIsDark = () => true;

/** localStorage key read by the inline script in the app layout before first paint. */
const THEME_STORAGE_KEY = "theme";

const HeaderThemeToggle: React.FC<HeaderThemeToggleProps> = ({ className }) => {
  const isDark = useSyncExternalStore(subscribeToTheme, getIsDark, getServerIsDark);

  const toggle = () => {
    const next = isDark ? "light" : "dark";
    const root = document.documentElement;
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Storage can be blocked; the choice then lasts for this page only.
    }
    // Keep the browser chrome on the page background of the new theme.
    const background = getComputedStyle(root).getPropertyValue("--color-background").trim();
    if (background) {
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", background);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "flex size-control-md shrink-0 items-center cursor-pointer justify-center rounded-sm text-foreground-light hover:text-foreground hover:bg-foreground/10 transition-colors",
        className
      )}
    >
      {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
};

export { HeaderThemeToggle };
export type { HeaderThemeToggleProps };
