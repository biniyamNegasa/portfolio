"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { resolvedTheme, systemTheme, setTheme } = useTheme();

  const handleToggle = () => {
    const target = resolvedTheme === "dark" ? "light" : "dark";
    // Follow modern-web-guidance: revert to system when target matches OS preference
    if (systemTheme && target === systemTheme) {
      setTheme("system");
    } else {
      setTheme(target);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="relative inline-flex size-10 items-center justify-center rounded-md border border-border bg-card text-foreground transition-[background-color,border-color,transform] duration-150 ease-out hover:border-border-strong hover:bg-surface active:scale-[0.96]"
    >
      <Sun
        aria-hidden="true"
        className="size-[1.125rem] scale-100 opacity-100 motion-safe:transition-[transform,opacity] motion-safe:duration-300 motion-safe:ease-out dark:scale-50 dark:opacity-0"
      />
      <Moon
        aria-hidden="true"
        className="absolute size-[1.125rem] scale-50 opacity-0 motion-safe:transition-[transform,opacity] motion-safe:duration-300 motion-safe:ease-out dark:scale-100 dark:opacity-100"
      />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  );
}
