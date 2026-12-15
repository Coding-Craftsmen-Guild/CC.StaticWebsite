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

const getServerIsDark = () => false;

const HeaderThemeToggle: React.FC<HeaderThemeToggleProps> = ({ className }) => {
  const isDark = useSyncExternalStore(subscribeToTheme, getIsDark, getServerIsDark);

  const toggle = () => {
    const next = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "flex items-center cursor-pointer justify-center p-xs rounded-md text-brand-primary hover:bg-brand-primary/10 transition-colors",
        className
      )}
    >
      {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
};

export { HeaderThemeToggle };
export type { HeaderThemeToggleProps };
