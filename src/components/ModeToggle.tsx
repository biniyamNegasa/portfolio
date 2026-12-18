"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  const handleToggle = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="relative inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/85 text-foreground backdrop-blur-sm transition-[background-color,border-color,transform] duration-150 ease-out hover:border-border-strong hover:bg-surface active:scale-[0.96]"
    >
      <Sun
        aria-hidden="true"
        className="size-[1.05rem] scale-100 opacity-100 motion-safe:transition-[transform,opacity] motion-safe:duration-300 motion-safe:ease-out dark:scale-50 dark:opacity-0"
      />
      <Moon
        aria-hidden="true"
        className="absolute size-[1.05rem] scale-50 opacity-0 motion-safe:transition-[transform,opacity] motion-safe:duration-300 motion-safe:ease-out dark:scale-100 dark:opacity-100"
      />
      <span className="sr-only dark:hidden">Switch to night dunes theme</span>
      <span className="sr-only hidden dark:inline">
        Switch to highland parchment theme
      </span>
    </button>
  );
}
