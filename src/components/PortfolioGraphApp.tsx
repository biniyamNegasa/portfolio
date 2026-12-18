"use client";

import { useCallback, useEffect, useState } from "react";
import { useTheme } from "next-themes";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Command,
  Copy,
  GraduationCap,
  Terminal,
  User,
} from "lucide-react";
import { CommandPalette } from "@/components/CommandPalette";
import {
  GraphFieldCanvas,
  type GraphView,
} from "@/components/GraphFieldCanvas";
import { ModeToggle } from "@/components/ModeToggle";
import { ProjectCard } from "@/components/ProjectCard";
import {
  capstone,
  education,
  experience,
  honors,
  skillGroups,
} from "@/lib/profile";
import {
  isProjectCategory,
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";
import { achievements, socialLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

interface PortfolioGraphAppProps {
  projects: readonly Project[];
  initialView?: GraphView;
  initialCategory?: string;
}

interface TopologyNode {
  id: Exclude<GraphView, "root">;
  keyHint: string;
  label: string;
  meta: string;
  preview: string;
  icon: typeof Briefcase;
}

const TOPOLOGY_NODES: readonly TopologyNode[] = [
  {
    id: "experience",
    keyHint: "1",
    label: "experience",
    meta: "Revelo · Afridev · A2SV · Eskalate",
    preview: "Full-stack SWE, AI evaluation, team lead & ASTU CS (3.88)",
    icon: Briefcase,
  },
  {
    id: "projects",
    keyHint: "2",
    label: "projects",
    meta: "10 full-stack, AI & web builds",
    preview: "Photo Translate, Seleda, Werewere, Bereha, Qusaqus & more",
    icon: Code2,
  },
  {
    id: "algorithms",
    keyHint: "3",
    label: "algorithms",
    meta: "ICPC 4th · A2SV #1 · 1,300+ DSA",
    preview: "LeetCode 1851 · Codeforces 1554 · AtCoder 1116 · 2x ACPC",
    icon: Award,
  },
  {
    id: "about",
    keyHint: "4",
    label: "about & stack",
    meta: "Adama, ET · stack & contact",
    preview: "TypeScript, React, Next.js, Python, FastAPI, Rails, Postgres",
    icon: User,
  },
];

const RATING_CEILINGS: Record<string, number> = {
  LeetCode: 2400,
  Codeforces: 2400,
  AtCoder: 2000,
};

function parseHashView(hash: string): GraphView | null {
  const clean = hash.replace(/^#/, "");
  if (
    clean === "experience" ||
    clean === "projects" ||
    clean === "algorithms" ||
    clean === "about"
  ) {
    return clean;
  }
  return null;
}

export function PortfolioGraphApp({
  projects,
  initialView = "root",
  initialCategory,
}: PortfolioGraphAppProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const [view, setView] = useState<GraphView>(initialView);
  const [hoveredNode, setHoveredNode] =
    useState<Exclude<GraphView, "root"> | null>(null);
  const [selectedExpId, setSelectedExpId] = useState(experience[0].id);
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >(
    initialCategory && isProjectCategory(initialCategory)
      ? initialCategory
      : "All",
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [bfsStatus, setBfsStatus] = useState("BFS · click canvas");

  const navigate = useCallback((next: GraphView) => {
    setView(next);
    setHoveredNode(null);
    if (typeof window !== "undefined") {
      const targetUrl = next === "root" ? "/" : `/#${next}`;
      window.history.pushState({ view: next }, "", targetUrl);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  useEffect(() => {
    if (initialView === "root") {
      const fromHash = parseHashView(window.location.hash);
      if (fromHash) {
        const frame = window.requestAnimationFrame(() => setView(fromHash));
        return () => window.cancelAnimationFrame(frame);
      }
    }
    const onPop = () => {
      const fromHash = parseHashView(window.location.hash);
      setView(fromHash ?? (window.location.pathname === "/projects" ? "projects" : "root"));
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, [initialView]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }

      const tag = (event.target as HTMLElement | null)?.tagName;
      if (
        paletteOpen ||
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }

      if (event.key === "/") {
        event.preventDefault();
        setPaletteOpen(true);
      } else if (event.key === "Escape" && view !== "root") {
        navigate("root");
      } else if (event.key === "1") {
        navigate("experience");
      } else if (event.key === "2") {
        navigate("projects");
      } else if (event.key === "3") {
        navigate("algorithms");
      } else if (event.key === "4") {
        navigate("about");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate, paletteOpen, view]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText("biniyamnegasa17@gmail.com");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = "mailto:biniyamnegasa17@gmail.com";
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  const handleTraversal = useCallback((visited: number, hops: number) => {
    setBfsStatus(`BFS · ${visited} nodes · ${hops} hops`);
  }, []);

  const activeExperience =
    experience.find((item) => item.id === selectedExpId) ?? experience[0];

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="relative min-h-dvh p-2 sm:p-3.5">
      <div className="relative flex min-h-[calc(100dvh-1rem)] flex-col overflow-hidden rounded-2xl border border-border-strong/70 bg-background shadow-xl sm:min-h-[calc(100dvh-1.75rem)]">
        <GraphFieldCanvas view={view} onTraversal={handleTraversal} />

        {/* Minimal Unified Header */}
        <header className="relative z-20 flex shrink-0 items-center justify-between gap-2 border-b border-border/75 bg-background/75 px-4 py-3 backdrop-blur-xs sm:px-7">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate("root")}
              className="inline-flex min-h-10 items-baseline gap-2 whitespace-nowrap text-start font-display text-base font-semibold tracking-[-0.02em] text-foreground transition-colors hover:text-accent-text sm:text-lg"
            >
              <span>Biniyam Negasa</span>
              <span
                lang="am"
                className="font-ethiopic hidden text-sm font-normal text-muted-foreground sm:inline"
              >
                ቢኒያም ነጋሳ
              </span>
            </button>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-border md:block"
            />
            <span className="hidden font-mono text-xs text-muted-foreground md:inline">
              {view === "root" ? "~ /" : `~ / ${view}`}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {view !== "root" && (
              <nav aria-label="Primary sections" className="hidden lg:block">
                <ul className="flex items-center gap-1">
                  {TOPOLOGY_NODES.map((node) => {
                    const isCurrent = view === node.id;
                    return (
                      <li key={node.id}>
                        <button
                          type="button"
                          onClick={() => navigate(node.id)}
                          aria-current={isCurrent ? "page" : undefined}
                          className={cn(
                            "inline-flex min-h-10 items-center rounded-full px-3 text-xs font-medium transition-colors duration-150",
                            isCurrent
                              ? "bg-accent-soft text-accent-text"
                              : "text-muted-foreground hover:bg-surface hover:text-foreground",
                          )}
                        >
                          {node.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-card/85 px-3 font-mono text-xs text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground active:scale-[0.96]"
            >
              <Command className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">K</span>
            </button>

            <ModeToggle />
          </div>
        </header>

        {/* Main Active View */}
        <main
          id="main-content"
          className="relative z-10 flex flex-1 flex-col justify-center px-4 pt-6 pb-20 sm:px-8 sm:pt-8 sm:pb-24"
        >
          {view === "root" && (
            <section
              key="root"
              aria-label="Interactive software engineer topology"
              className="animate-view mx-auto flex w-full max-w-5xl flex-col items-center justify-center"
            >
              {/* Desktop Directed Graph Stage */}
              <div className="relative hidden min-h-[520px] w-full items-center justify-center lg:grid lg:grid-cols-12">
                {/* Pure integer SVG Bezier edges connecting root to the 4 branch nodes */}
                <svg
                  viewBox="0 0 1000 520"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 500 260 C 410 260 390 120 315 120"
                    fill="none"
                    className={cn(
                      "transition-colors duration-200",
                      hoveredNode === "experience"
                        ? "stroke-accent-text animate-edge-flow"
                        : "stroke-border-strong",
                    )}
                    strokeWidth={hoveredNode === "experience" ? 2 : 1.1}
                    strokeDasharray={
                      hoveredNode === "experience" ? "6 6" : undefined
                    }
                  />
                  <path
                    d="M 500 260 C 590 260 610 120 685 120"
                    fill="none"
                    className={cn(
                      "transition-colors duration-200",
                      hoveredNode === "projects"
                        ? "stroke-accent-text animate-edge-flow"
                        : "stroke-border-strong",
                    )}
                    strokeWidth={hoveredNode === "projects" ? 2 : 1.1}
                    strokeDasharray={
                      hoveredNode === "projects" ? "6 6" : undefined
                    }
                  />
                  <path
                    d="M 500 260 C 410 260 390 400 315 400"
                    fill="none"
                    className={cn(
                      "transition-colors duration-200",
                      hoveredNode === "algorithms"
                        ? "stroke-accent-text animate-edge-flow"
                        : "stroke-border-strong",
                    )}
                    strokeWidth={hoveredNode === "algorithms" ? 2 : 1.1}
                    strokeDasharray={
                      hoveredNode === "algorithms" ? "6 6" : undefined
                    }
                  />
                  <path
                    d="M 500 260 C 590 260 610 400 685 400"
                    fill="none"
                    className={cn(
                      "transition-colors duration-200",
                      hoveredNode === "about"
                        ? "stroke-accent-text animate-edge-flow"
                        : "stroke-border-strong",
                    )}
                    strokeWidth={hoveredNode === "about" ? 2 : 1.1}
                    strokeDasharray={
                      hoveredNode === "about" ? "6 6" : undefined
                    }
                  />
                  <circle
                    cx="315"
                    cy="120"
                    r="4"
                    className={
                      hoveredNode === "experience"
                        ? "fill-accent-text"
                        : "fill-border-strong"
                    }
                  />
                  <circle
                    cx="685"
                    cy="120"
                    r="4"
                    className={
                      hoveredNode === "projects"
                        ? "fill-accent-text"
                        : "fill-border-strong"
                    }
                  />
                  <circle
                    cx="315"
                    cy="400"
                    r="4"
                    className={
                      hoveredNode === "algorithms"
                        ? "fill-accent-text"
                        : "fill-border-strong"
                    }
                  />
                  <circle
                    cx="685"
                    cy="400"
                    r="4"
                    className={
                      hoveredNode === "about"
                        ? "fill-accent-text"
                        : "fill-border-strong"
                    }
                  />
                </svg>

                {/* Left column nodes */}
                <div className="relative z-10 col-span-4 flex h-[430px] flex-col justify-between pe-8">
                  {[TOPOLOGY_NODES[0], TOPOLOGY_NODES[2]].map((node) => {
                    const Icon = node.icon;
                    return (
                      <div key={node.id} className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => navigate(node.id)}
                          onMouseEnter={() => setHoveredNode(node.id)}
                          onMouseLeave={() => setHoveredNode(null)}
                          onFocus={() => setHoveredNode(node.id)}
                          onBlur={() => setHoveredNode(null)}
                          className="group w-full max-w-[292px] rounded-2xl border border-border bg-card/92 p-4 text-end backdrop-blur-xs transition-colors duration-150 hover:border-primary hover:bg-surface/90 active:scale-[0.98]"
                        >
                          <div className="flex items-center justify-end gap-2">
                            <span className="font-mono text-xs text-muted-foreground">
                              [{node.keyHint}]
                            </span>
                            <span className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground group-hover:text-accent-text">
                              {node.label}
                            </span>
                            <Icon
                              className="size-4 text-accent-text"
                              aria-hidden="true"
                            />
                          </div>
                          <div className="mt-1.5 font-mono text-xs text-muted-foreground">
                            {node.meta}
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Center Root Identity Node */}
                <div className="relative z-10 col-span-4 flex flex-col items-center text-center">
                  <div className="w-full rounded-2xl border border-border-strong bg-card/95 p-6 shadow-lg backdrop-blur-md">
                    <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground">
                      Biniyam Negasa
                    </h1>
                    <p className="mt-3 text-sm leading-[1.6] text-muted-foreground text-pretty">
                      Software engineer, web developer, and computer scientist
                      building full-stack systems, AI tooling, and interactive
                      web applications.
                    </p>
                    <p className="mt-3 font-mono text-xs text-accent-text">
                      BSc CS (3.88) · 2x ICPC · 1,300+ DSA
                    </p>
                    <div className="mt-5 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigate("experience")}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.96]"
                      >
                        <span>Experience</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate("projects")}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface-hover active:scale-[0.96]"
                      >
                        <span>Projects</span>
                      </button>
                    </div>
                  </div>

                  <p className="mt-5 h-6 whitespace-nowrap font-mono text-xs text-muted-foreground">
                    {hoveredNode
                      ? TOPOLOGY_NODES.find((n) => n.id === hoveredNode)
                          ?.preview
                      : "click canvas to run BFS · press 1–4 or ⌘K"}
                  </p>
                </div>

                {/* Right column nodes */}
                <div className="relative z-10 col-span-4 flex h-[430px] flex-col justify-between ps-8">
                  {[TOPOLOGY_NODES[1], TOPOLOGY_NODES[3]].map((node) => {
                    const Icon = node.icon;
                    return (
                      <div key={node.id} className="flex justify-start">
                        <button
                          type="button"
                          onClick={() => navigate(node.id)}
                          onMouseEnter={() => setHoveredNode(node.id)}
                          onMouseLeave={() => setHoveredNode(null)}
                          onFocus={() => setHoveredNode(node.id)}
                          onBlur={() => setHoveredNode(null)}
                          className="group w-full max-w-[292px] rounded-2xl border border-border bg-card/92 p-4 text-start backdrop-blur-xs transition-colors duration-150 hover:border-primary hover:bg-surface/90 active:scale-[0.98]"
                        >
                          <div className="flex items-center gap-2">
                            <Icon
                              className="size-4 text-accent-text"
                              aria-hidden="true"
                            />
                            <span className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground group-hover:text-accent-text">
                              {node.label}
                            </span>
                            <span className="font-mono text-xs text-muted-foreground">
                              [{node.keyHint}]
                            </span>
                          </div>
                          <div className="mt-1.5 font-mono text-xs text-muted-foreground">
                            {node.meta}
                          </div>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mobile & Tablet Compact Root Graph */}
              <div className="w-full max-w-lg space-y-5 lg:hidden">
                <div className="rounded-2xl border border-border-strong bg-card/95 p-5 shadow-md backdrop-blur-sm">
                  <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground">
                    Biniyam Negasa
                    <span
                      lang="am"
                      className="font-ethiopic ms-2 text-lg font-normal text-muted-foreground"
                    >
                      ቢኒያም ነጋሳ
                    </span>
                  </h1>
                  <p className="mt-3 text-[0.9375rem] leading-[1.6] text-muted-foreground text-pretty">
                    Software engineer, web developer, and computer scientist
                    building full-stack systems, AI tooling, and interactive web
                    applications.
                  </p>
                  <p className="mt-3 font-mono text-xs text-accent-text">
                    BSc CS (3.88) · 2x ICPC · 1,300+ DSA
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {TOPOLOGY_NODES.map((node) => {
                    const Icon = node.icon;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => navigate(node.id)}
                        className="group flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card/92 px-4 py-3.5 text-start transition-colors hover:border-primary hover:bg-surface active:scale-[0.98]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 font-display text-base font-semibold text-foreground group-hover:text-accent-text">
                            <Icon
                              className="size-4 shrink-0 text-accent-text"
                              aria-hidden="true"
                            />
                            <span>{node.label}</span>
                          </div>
                          <div className="mt-0.5 truncate font-mono text-xs text-muted-foreground">
                            {node.meta}
                          </div>
                        </div>
                        <ArrowRight
                          className="size-4 shrink-0 text-muted-foreground group-hover:text-accent-text"
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {view === "experience" && (
            <section
              key="experience"
              aria-label="Engineering experience and education"
              className="animate-view mx-auto w-full max-w-5xl space-y-8"
            >
              <div className="max-w-[65ch] space-y-2">
                <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
                  Experience &amp; Education
                </h1>
                <p className="text-[0.9375rem] leading-[1.6] text-muted-foreground">
                  Production full-stack engineering, AI agent code evaluation,
                  web team leadership, and Computer Science foundations.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                {/* Role selector rail */}
                <div
                  role="tablist"
                  aria-label="Work experience roles"
                  className="flex gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
                >
                  {experience.map((item) => {
                    const selected = item.id === activeExperience.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setSelectedExpId(item.id)}
                        className={cn(
                          "flex min-h-12 shrink-0 flex-col justify-center rounded-xl border px-4 py-3 text-start transition-colors duration-150 lg:w-full",
                          selected
                            ? "border-primary bg-accent-soft/80 text-foreground"
                            : "border-border bg-card/90 text-muted-foreground hover:border-border-strong hover:text-foreground",
                        )}
                      >
                        <span className="font-display text-base font-semibold text-foreground">
                          {item.company}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {item.period}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected role detail */}
                <article
                  key={activeExperience.id}
                  className="animate-view rounded-2xl border border-border-strong bg-card/95 p-5 sm:p-7 lg:col-span-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                      {activeExperience.role}
                    </h2>
                    <span className="font-mono text-xs tabular-nums text-accent-text">
                      {activeExperience.period}
                    </span>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                    {activeExperience.companyUrl ? (
                      <a
                        href={activeExperience.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="graph-link inline-flex items-center gap-1 text-foreground"
                      >
                        <span>{activeExperience.company}</span>
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-foreground">
                        {activeExperience.company}
                      </span>
                    )}
                    <span aria-hidden="true">·</span>
                    <span>{activeExperience.location}</span>
                  </div>

                  <p className="mt-4 text-[0.9375rem] leading-[1.65] text-muted-foreground">
                    {activeExperience.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {activeExperience.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-[1.6] text-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul
                    aria-label={`${activeExperience.company} stack`}
                    className="mt-5 flex flex-wrap gap-1.5"
                  >
                    {activeExperience.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-surface px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>

              {/* Education & Capstone */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-2xl border border-border bg-card/90 p-5"
                  >
                    <div className="flex items-center gap-2 font-mono text-xs text-accent-text">
                      <GraduationCap className="size-4" aria-hidden="true" />
                      <span>{edu.period}</span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <a
                      href={edu.institutionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="graph-link mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground"
                    >
                      <span>{edu.institution}</span>
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                    <p className="mt-3 text-xs leading-[1.6] text-muted-foreground">
                      {edu.detail}
                    </p>
                  </div>
                ))}

                <div className="rounded-2xl border border-border bg-card/90 p-5">
                  <div className="flex items-center gap-2 font-mono text-xs text-accent-text">
                    <Terminal className="size-4" aria-hidden="true" />
                    <span>Senior Capstone</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold text-foreground">
                    {capstone.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {capstone.subtitle}
                  </p>
                  <p className="mt-3 text-xs leading-[1.6] text-muted-foreground">
                    {capstone.summary}
                  </p>
                </div>
              </div>
            </section>
          )}

          {view === "projects" && (
            <section
              key="projects"
              aria-label="Software engineering projects"
              className="animate-view mx-auto w-full max-w-5xl space-y-6"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-2">
                  <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
                    Projects
                  </h1>
                  <p className="max-w-[62ch] text-[0.9375rem] leading-[1.6] text-muted-foreground">
                    Full-stack web apps, AI and image pipelines, local-first
                    tools, interactive graphics, and Ruby CLI software.
                  </p>
                </div>
                <p
                  role="status"
                  aria-live="polite"
                  className="font-mono text-xs tabular-nums text-muted-foreground"
                >
                  Showing {filteredProjects.length} of {projects.length} projects
                </p>
              </div>

              <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-2"
              >
                {projectCategories.map((category) => {
                  const isSelected = selectedCategory === category;
                  const count =
                    category === "All"
                      ? projects.length
                      : projects.filter((p) => p.category === category).length;

                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedCategory(category)}
                      className={cn(
                        "inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-150 active:scale-[0.96] sm:text-sm",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-foreground hover:border-border-strong hover:bg-surface",
                      )}
                    >
                      <span>{category}</span>
                      <span
                        className={cn(
                          "font-mono text-xs tabular-nums",
                          isSelected
                            ? "text-primary-foreground/80"
                            : "text-muted-foreground",
                        )}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    eager={index < 2}
                  />
                ))}
              </div>
            </section>
          )}

          {view === "algorithms" && (
            <section
              key="algorithms"
              aria-label="Computer science honors and competitive programming"
              className="animate-view mx-auto w-full max-w-4xl space-y-8"
            >
              <div className="max-w-[62ch] space-y-2">
                <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
                  Algorithms &amp; Contests
                </h1>
                <p className="text-[0.9375rem] leading-[1.6] text-muted-foreground">
                  National ICPC placements, A2SV recognition, and 1,300+
                  algorithmic problems solved across competitive judges.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {honors.map((honor) => (
                  <div
                    key={honor.title}
                    className="rounded-2xl border border-border-strong bg-card/95 p-5"
                  >
                    <div className="font-mono text-xs text-accent-text">
                      {honor.period}
                    </div>
                    <h2 className="mt-1.5 font-display text-lg font-semibold text-foreground">
                      {honor.title}
                    </h2>
                    <div className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {honor.subtitle}
                    </div>
                    <p className="mt-3 text-sm leading-[1.6] text-muted-foreground">
                      {honor.detail}
                    </p>
                  </div>
                ))}
              </div>

              <ul className="space-y-3.5">
                {achievements.map((item) => {
                  const numeric = Number.parseInt(item.stats, 10) || 1200;
                  const ceiling = RATING_CEILINGS[item.platform] ?? 2400;
                  const pct = Math.min(100, Math.round((numeric / ceiling) * 100));

                  return (
                    <li key={item.platform}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block rounded-2xl border border-border bg-card/90 p-5 transition-colors duration-150 hover:border-primary hover:bg-surface/65"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <item.icon
                              className="size-5 shrink-0 text-foreground"
                              aria-hidden="true"
                            />
                            <div>
                              <div className="font-display text-lg font-semibold text-foreground">
                                {item.platform}
                              </div>
                              <div className="font-mono text-xs text-muted-foreground">
                                {item.rank} · @{item.handle}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-baseline gap-3">
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono text-3xl font-semibold tabular-nums tracking-[-0.02em] text-foreground">
                                {item.stats}
                              </span>
                              <span className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
                                Rating
                              </span>
                            </div>
                            <ArrowUpRight
                              className="size-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
                              aria-hidden="true"
                            />
                          </div>
                        </div>

                        <div
                          aria-hidden="true"
                          className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-surface"
                        >
                          <div
                            style={{ width: `${pct}%` }}
                            className="h-full rounded-full bg-primary"
                          />
                        </div>

                        <span className="sr-only"> (opens in new tab)</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {view === "about" && (
            <section
              key="about"
              aria-label="About Biniyam Negasa and technical stack"
              className="animate-view mx-auto w-full max-w-5xl"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="space-y-6 lg:col-span-6">
                  <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
                    About &amp; Stack
                  </h1>

                  <div className="max-w-[58ch] space-y-4 text-[0.9375rem] leading-[1.7] text-muted-foreground sm:text-base">
                    <p>
                      I&apos;m Biniyam Negasa, a software engineer, web
                      developer, and Computer Science &amp; Engineering graduate
                      from Adama Science and Technology University (3.88 CGPA).
                    </p>
                    <p>
                      I ship full-stack web software end to end: React, Next.js,
                      and TypeScript interfaces backed by Python/FastAPI, Ruby
                      on Rails, and PostgreSQL. My recent work spans production
                      legal-AI document pipelines at{" "}
                      <a
                        href="https://www.linkedin.com/company/afrideve/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="graph-link text-foreground"
                      >
                        Afridev
                      </a>
                      , auditing AI coding agents across 20+ open-source Python
                      repositories at Revelo and AfterQuery, and leading web
                      engineering at{" "}
                      <a
                        href="https://a2sv.org/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="graph-link text-foreground"
                      >
                        A2SV
                      </a>
                      .
                    </p>
                    <p>
                      Outside product delivery, I build open-source tools and
                      interactive web experiments, and train for algorithmic
                      contests across LeetCode, Codeforces, and AtCoder.
                    </p>
                  </div>

                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.96]"
                    >
                      {copiedEmail ? (
                        <Check className="size-4" aria-hidden="true" />
                      ) : (
                        <Copy className="size-4" aria-hidden="true" />
                      )}
                      <span className="font-mono text-xs sm:text-sm">
                        {copiedEmail
                          ? "Copied email"
                          : "biniyamnegasa17@gmail.com"}
                      </span>
                    </button>

                    <ul
                      aria-label="Social links"
                      className="flex flex-wrap items-center gap-2"
                    >
                      {socialLinks
                        .filter((link) => !link.href.startsWith("mailto:"))
                        .map((link) => (
                          <li key={link.label}>
                            <a
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface active:scale-[0.96]"
                            >
                              <link.icon
                                className="size-4 text-muted-foreground"
                                aria-hidden="true"
                              />
                              <span>{link.label}</span>
                            </a>
                          </li>
                        ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
                  {skillGroups.map((group) => (
                    <div
                      key={group.label}
                      className="rounded-2xl border border-border bg-card/90 p-5"
                    >
                      <h2 className="font-display text-base font-semibold text-foreground">
                        {group.label}
                      </h2>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-md bg-surface px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>

        {/* Bottom Bar (in-flow on mobile so it never covers cards, floating on sm+) */}
        <div className="relative z-30 flex items-center justify-between gap-3 border-t border-border/60 bg-background/80 px-4 py-3 backdrop-blur-xs sm:pointer-events-none sm:fixed sm:inset-x-8 sm:bottom-7 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
          <div className="pointer-events-auto">
            {view !== "root" ? (
              <button
                type="button"
                onClick={() => navigate("root")}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border-strong bg-card/92 px-4 font-mono text-xs font-medium text-foreground shadow-sm backdrop-blur-md transition-colors hover:bg-surface active:scale-[0.96]"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>root</span>
              </button>
            ) : (
              <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                {bfsStatus}
              </span>
            )}
          </div>

          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-border-strong bg-card/92 px-3.5 font-mono text-xs text-foreground shadow-sm backdrop-blur-md transition-colors hover:border-primary hover:bg-surface active:scale-[0.96]"
            >
              {copiedEmail ? (
                <Check className="size-3.5 text-accent-text" aria-hidden="true" />
              ) : (
                <Copy className="size-3.5 text-muted-foreground" aria-hidden="true" />
              )}
              <span>{copiedEmail ? "copied" : "email"}</span>
            </button>
          </div>
        </div>

        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          projects={projects}
          onNavigate={navigate}
          onCopyEmail={handleCopyEmail}
          onToggleTheme={handleToggleTheme}
        />
      </div>
    </div>
  );
}
