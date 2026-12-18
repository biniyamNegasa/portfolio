"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Copy, CornerDownLeft, Moon, Search, X } from "lucide-react";
import type { GraphView } from "@/components/GraphFieldCanvas";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  projects: readonly Project[];
  onNavigate: (view: GraphView) => void;
  onCopyEmail: () => void;
  onToggleTheme: () => void;
}

interface PaletteAction {
  id: string;
  group: "Navigate" | "Projects" | "Actions";
  label: string;
  detail: string;
  external?: boolean;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  projects,
  onNavigate,
  onCopyEmail,
  onToggleTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const navActions: PaletteAction[] = [
      {
        id: "nav-root",
        group: "Navigate",
        label: "Root graph",
        detail: "Overview & topology",
        run: () => onNavigate("root"),
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Experience & education",
        detail: "Revelo, Afridev, A2SV, Eskalate, ASTU",
        run: () => onNavigate("experience"),
      },
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Projects",
        detail: `All ${projects.length} full-stack, AI, and web builds`,
        run: () => onNavigate("projects"),
      },
      {
        id: "nav-algorithms",
        group: "Navigate",
        label: "Algorithms & contests",
        detail: "ICPC 4th, A2SVian #1, LeetCode, Codeforces, AtCoder",
        run: () => onNavigate("algorithms"),
      },
      {
        id: "nav-about",
        group: "Navigate",
        label: "About, stack & contact",
        detail: "Bio, technical matrix, and direct links",
        run: () => onNavigate("about"),
      },
    ];

    const projectActions: PaletteAction[] = projects.map((project) => ({
      id: `proj-${project.id}`,
      group: "Projects",
      label: project.title,
      detail: `${project.category} · ${project.year}`,
      external: true,
      run: () => {
        const href = project.demo ?? project.github;
        if (href) window.open(href, "_blank", "noopener,noreferrer");
      },
    }));

    const quickActions: PaletteAction[] = [
      {
        id: "act-email",
        group: "Actions",
        label: "Copy email address",
        detail: "biniyamnegasa17@gmail.com",
        run: onCopyEmail,
      },
      {
        id: "act-theme",
        group: "Actions",
        label: "Toggle dark / light theme",
        detail: "Obsidian Graph / Blueprint Paper",
        run: onToggleTheme,
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub profile",
        detail: "@biniyamNegasa",
        external: true,
        run: () =>
          window.open(
            "https://github.com/biniyamNegasa",
            "_blank",
            "noopener,noreferrer",
          ),
      },
    ];

    return [...navActions, ...quickActions, ...projectActions];
  }, [onCopyEmail, onNavigate, onToggleTheme, projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  if (!open) return null;

  const safeIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));

  const execute = (action: PaletteAction) => {
    setQuery("");
    setActiveIndex(0);
    onClose();
    action.run();
  };

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 px-4 pt-[12vh] backdrop-blur-xs"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            handleClose();
          } else if (event.key === "ArrowDown") {
            event.preventDefault();
            setActiveIndex((idx) =>
              filtered.length === 0 ? 0 : (idx + 1) % filtered.length,
            );
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setActiveIndex((idx) =>
              filtered.length === 0
                ? 0
                : (idx - 1 + filtered.length) % filtered.length,
            );
          } else if (event.key === "Enter" && filtered[safeIndex]) {
            event.preventDefault();
            execute(filtered[safeIndex]);
          }
        }}
        className="animate-view w-full max-w-lg overflow-hidden rounded-2xl border border-border-strong bg-card shadow-2xl"
      >
        <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
          <Search
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to experience, projects, algorithms..."
            aria-label="Search commands and projects"
            className="w-full bg-transparent text-base text-foreground placeholder:text-muted-foreground focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close command palette"
            className="inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <ul
          role="listbox"
          className="max-h-80 overflow-y-auto overscroll-contain p-2"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-muted-foreground">
              No matching command for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <li key={item.id} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => execute(item)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-start transition-colors duration-100",
                      isSelected
                        ? "bg-accent-soft text-foreground"
                        : "text-foreground hover:bg-surface",
                    )}
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium">
                        {item.label}
                      </div>
                      <div className="truncate font-mono text-xs text-muted-foreground">
                        {item.detail}
                      </div>
                    </div>
                    <span className="shrink-0 text-muted-foreground">
                      {item.id === "act-email" ? (
                        <Copy className="size-3.5" aria-hidden="true" />
                      ) : item.id === "act-theme" ? (
                        <Moon className="size-3.5" aria-hidden="true" />
                      ) : item.external ? (
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      ) : (
                        <CornerDownLeft
                          className="size-3.5"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
