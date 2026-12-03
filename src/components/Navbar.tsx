"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ModeToggle } from "@/components/ModeToggle";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/#work", label: "Work" },
  { href: "/#competitive", label: "Competitive" },
  { href: "/projects", label: "Archive" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-[-0.02em] text-foreground transition-colors duration-150 hover:text-accent-text"
        >
          Biniyam Negasa
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-1 sm:gap-2">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/projects" && pathname === "/projects";
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-10 items-center rounded-md px-3 text-sm font-medium transition-[color,background-color] duration-150",
                        isActive
                          ? "bg-accent-soft text-accent-text"
                          : "text-muted-foreground hover:bg-surface hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ms-1 ps-2 border-s border-border">
            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
