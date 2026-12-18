"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Grid2x2,
} from "lucide-react";
import {
  DuneFieldCanvas,
  type StudioChamber,
} from "@/components/DuneFieldCanvas";
import { ModeToggle } from "@/components/ModeToggle";
import { PhotoTranslateDiagram } from "@/components/PhotoTranslateDiagram";
import { PinnedDesk } from "@/components/PinnedDesk";
import { ProjectCard } from "@/components/ProjectCard";
import { StudioSoundPill } from "@/components/StudioSoundPill";
import {
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";
import { achievements, socialLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

interface StudioExperienceProps {
  projects: readonly Project[];
}

interface PortalNode {
  id: Exclude<StudioChamber, "atlas">;
  keyHint: string;
  label: string;
  meta: string;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  angleDeg: number;
}

const PORTALS: readonly PortalNode[] = [
  {
    id: "work",
    keyHint: "1",
    label: "selected work",
    meta: "4 flagship builds",
    position: "top-left",
    angleDeg: -145,
  },
  {
    id: "archive",
    keyHint: "2",
    label: "all projects",
    meta: "10 archived works",
    position: "top-right",
    angleDeg: -35,
  },
  {
    id: "contests",
    keyHint: "3",
    label: "contests & ranks",
    meta: "1851 · 1554 · 1116",
    position: "bottom-left",
    angleDeg: 145,
  },
  {
    id: "about",
    keyHint: "4",
    label: "about & desk",
    meta: "bio, links & prints",
    position: "bottom-right",
    angleDeg: 35,
  },
];

const RATING_CEILINGS: Record<string, number> = {
  LeetCode: 2400,
  Codeforces: 2400,
  AtCoder: 2000,
};

function parseHashChamber(hash: string): StudioChamber {
  const clean = hash.replace(/^#/, "");
  if (
    clean === "work" ||
    clean === "archive" ||
    clean === "contests" ||
    clean === "about"
  ) {
    return clean;
  }
  return "atlas";
}

export function StudioExperience({ projects }: StudioExperienceProps) {
  const featured = projects.filter((project) => project.featured);
  const [chamber, setChamber] = useState<StudioChamber>("atlas");
  const [activeWorkIndex, setActiveWorkIndex] = useState(0);
  const [hoveredPortal, setHoveredPortal] =
    useState<Exclude<StudioChamber, "atlas"> | null>(null);
  const [archiveCategory, setArchiveCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const [wind, setWind] = useState({ knots: 14, bearing: 248 });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [plateTilt, setPlateTilt] = useState({ rx: 0, ry: 0 });

  const navigateChamber = useCallback((next: StudioChamber) => {
    setChamber(next);
    setHoveredPortal(null);
    if (typeof window !== "undefined") {
      const nextUrl = next === "atlas" ? window.location.pathname : `#${next}`;
      window.history.pushState({ chamber: next }, "", nextUrl);
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      setChamber(parseHashChamber(window.location.hash));
    };
    syncFromHash();
    window.addEventListener("popstate", syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("popstate", syncFromHash);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      if (event.key === "Escape" && chamber !== "atlas") {
        navigateChamber("atlas");
      } else if (event.key === "1") {
        navigateChamber("work");
      } else if (event.key === "2") {
        navigateChamber("archive");
      } else if (event.key === "3") {
        navigateChamber("contests");
      } else if (event.key === "4") {
        navigateChamber("about");
      } else if (chamber === "work") {
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
          event.preventDefault();
          setActiveWorkIndex((idx) => (idx + 1) % featured.length);
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
          event.preventDefault();
          setActiveWorkIndex(
            (idx) => (idx - 1 + featured.length) % featured.length,
          );
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [chamber, featured.length, navigateChamber]);

  const handleWindTelemetry = useCallback((knots: number, bearing: number) => {
    setWind({ knots, bearing });
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("biniyamnegasa17@gmail.com");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = "mailto:biniyamnegasa17@gmail.com";
    }
  };

  const activeFeatured = featured[activeWorkIndex] ?? featured[0];
  const filteredArchive =
    archiveCategory === "All"
      ? projects
      : projects.filter((project) => project.category === archiveCategory);

  const activeCompassAngle = hoveredPortal
    ? (PORTALS.find((p) => p.id === hoveredPortal)?.angleDeg ?? -42)
    : -42 + (wind.bearing - 248) * 0.25;

  return (
    <div className="relative min-h-dvh p-2 sm:p-3.5">
      <div className="relative z-10 flex min-h-[calc(100dvh-1rem)] flex-col overflow-hidden rounded-2xl border border-border-strong/70 bg-background shadow-xl sm:min-h-[calc(100dvh-1.75rem)]">
        <DuneFieldCanvas chamber={chamber} onWindTelemetry={handleWindTelemetry} />
        {/* Minimal Studio Chrome */}
        <header className="relative z-10 flex shrink-0 items-center justify-between gap-2 border-b border-border/70 bg-background/70 px-4 py-3 backdrop-blur-xs sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => navigateChamber("atlas")}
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
            <span className="hidden font-mono text-xs tabular-nums text-muted-foreground md:inline">
              {wind.knots} kt · {wind.bearing}°
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {chamber !== "atlas" && (
              <nav aria-label="Studio chambers" className="hidden md:block">
                <ul className="flex items-center gap-1">
                  {PORTALS.map((portal) => {
                    const isCurrent = chamber === portal.id;
                    return (
                      <li key={portal.id}>
                        <button
                          type="button"
                          onClick={() => navigateChamber(portal.id)}
                          aria-current={isCurrent ? "page" : undefined}
                          className={cn(
                            "inline-flex min-h-10 items-center rounded-full px-3 text-xs font-medium transition-colors duration-150",
                            isCurrent
                              ? "bg-accent-soft text-accent-text"
                              : "text-muted-foreground hover:bg-surface hover:text-foreground",
                          )}
                        >
                          {portal.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}

            <Link
              href="/projects"
              aria-label="Open standalone project archive"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-card/85 px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
            >
              <Grid2x2 className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Index</span>
            </Link>

            <ModeToggle />
          </div>
        </header>

        {/* Active Spatial Chamber */}
        <main
          id="main-content"
          className="relative z-10 flex flex-1 flex-col justify-center px-4 pt-6 pb-20 sm:px-8 sm:pt-8 sm:pb-24"
        >
          {chamber === "atlas" && (
            <section
              key="atlas"
              aria-label="Portfolio spatial atlas"
              className="animate-chamber mx-auto flex w-full max-w-5xl flex-col items-center justify-center"
            >
              {/* Desktop Spatial Compass + Four Branching Portals */}
              <div className="relative hidden min-h-[500px] w-full items-center justify-center lg:grid lg:grid-cols-12">
                {/* Left two branches */}
                <div className="col-span-4 flex h-full flex-col justify-between py-10 pe-4">
                  {PORTALS.filter((p) => p.position.endsWith("left")).map(
                    (portal) => (
                      <div key={portal.id} className="flex flex-col items-end">
                        <button
                          type="button"
                          onClick={() => navigateChamber(portal.id)}
                          onMouseEnter={() => setHoveredPortal(portal.id)}
                          onMouseLeave={() => setHoveredPortal(null)}
                          onFocus={() => setHoveredPortal(portal.id)}
                          onBlur={() => setHoveredPortal(null)}
                          className="group inline-flex flex-col items-end text-end"
                        >
                          <span className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent-text">
                            <span className="font-mono text-xs font-normal text-muted-foreground">
                              [{portal.keyHint}]
                            </span>
                            <span className="studio-link">{portal.label}</span>
                          </span>
                          <span className="mt-1 font-mono text-xs text-muted-foreground">
                            {portal.meta}
                          </span>
                        </button>
                      </div>
                    ),
                  )}
                </div>

                {/* Central Precision Geometric Compass & Identity */}
                <div className="relative col-span-4 flex flex-col items-center justify-center text-center">
                  <div className="relative flex size-[310px] items-center justify-center">
                    <svg
                      viewBox="0 0 320 320"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 size-full text-border-strong"
                    >
                      <circle
                        cx="160"
                        cy="160"
                        r="146"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.9"
                        strokeDasharray="2 5"
                      />
                      <circle
                        cx="160"
                        cy="160"
                        r="118"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="0.75"
                        opacity="0.55"
                      />
                      {/* Degree ticks */}
                      {Array.from({ length: 24 }, (_, idx) => {
                        const deg = idx * 15;
                        const rad = (deg * Math.PI) / 180;
                        const inner = idx % 6 === 0 ? 136 : 142;
                        const x1 = 160 + Math.cos(rad) * inner;
                        const y1 = 160 + Math.sin(rad) * inner;
                        const x2 = 160 + Math.cos(rad) * 149;
                        const y2 = 160 + Math.sin(rad) * 149;
                        return (
                          <line
                            key={deg}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="currentColor"
                            strokeWidth={idx % 6 === 0 ? "1.3" : "0.75"}
                          />
                        );
                      })}
                      {/* Four portal branch leader needles */}
                      <line
                        x1="46"
                        y1="82"
                        x2="16"
                        y2="60"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <line
                        x1="274"
                        y1="82"
                        x2="304"
                        y2="60"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <line
                        x1="46"
                        y1="238"
                        x2="16"
                        y2="260"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <line
                        x1="274"
                        y1="238"
                        x2="304"
                        y2="260"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      {/* Azimuth pointer tracking hovered portal or wind */}
                      <g
                        style={{
                          transform: `rotate(${activeCompassAngle}deg)`,
                          transformOrigin: "160px 160px",
                          transition:
                            "transform 420ms cubic-bezier(0.2, 0, 0, 1)",
                        }}
                      >
                        <line
                          x1="160"
                          y1="160"
                          x2="274"
                          y2="160"
                          className="stroke-accent-text"
                          strokeWidth="1.25"
                          opacity="0.7"
                        />
                        <circle
                          cx="274"
                          cy="160"
                          r="3.2"
                          className="fill-accent-text"
                        />
                      </g>
                    </svg>

                    <div className="relative z-10 max-w-[22ch] space-y-3 rounded-full bg-background/75 px-5 py-6 backdrop-blur-xs">
                      <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-foreground">
                        Biniyam Negasa
                      </h1>
                      <p className="text-sm leading-[1.55] text-muted-foreground text-pretty">
                        Interactive web systems, WebGL2 physics, ML tooling, and
                        full-stack software.
                      </p>
                      <button
                        type="button"
                        onClick={() => navigateChamber("work")}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.96]"
                      >
                        <span>Enter selected work</span>
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Subtle hover peek strip beneath compass */}
                  <div className="mt-5 h-7 whitespace-nowrap font-mono text-xs text-muted-foreground">
                    {hoveredPortal === "work" &&
                      "Bereha · Seleda · Qusaqus · Photo Translate"}
                    {hoveredPortal === "archive" &&
                      "Filter all 10 projects by discipline"}
                    {hoveredPortal === "contests" &&
                      "LeetCode Knight · Codeforces Specialist · AtCoder Green"}
                    {hoveredPortal === "about" &&
                      "Bio, copyable email & draggable studio prints"}
                    {!hoveredPortal && "drag to stir the wind · keys 1–4"}
                  </div>
                </div>

                {/* Right two branches */}
                <div className="col-span-4 flex h-full flex-col justify-between py-10 ps-4">
                  {PORTALS.filter((p) => p.position.endsWith("right")).map(
                    (portal) => (
                      <div key={portal.id} className="flex flex-col items-start">
                        <button
                          type="button"
                          onClick={() => navigateChamber(portal.id)}
                          onMouseEnter={() => setHoveredPortal(portal.id)}
                          onMouseLeave={() => setHoveredPortal(null)}
                          onFocus={() => setHoveredPortal(portal.id)}
                          onBlur={() => setHoveredPortal(null)}
                          className="group inline-flex flex-col items-start text-start"
                        >
                          <span className="inline-flex items-center gap-2 font-display text-2xl font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent-text">
                            <span className="studio-link">{portal.label}</span>
                            <span className="font-mono text-xs font-normal text-muted-foreground">
                              [{portal.keyHint}]
                            </span>
                          </span>
                          <span className="mt-1 font-mono text-xs text-muted-foreground">
                            {portal.meta}
                          </span>
                        </button>
                      </div>
                    ),
                  )}
                </div>
              </div>

              {/* Mobile & Tablet Compact Atlas */}
              <div className="w-full max-w-lg space-y-6 lg:hidden">
                <div className="space-y-3">
                  <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl">
                    Biniyam Negasa
                    <span
                      lang="am"
                      className="font-ethiopic ms-2.5 text-xl font-normal text-muted-foreground"
                    >
                      ቢኒያም ነጋሳ
                    </span>
                  </h1>
                  <p className="text-[0.9375rem] leading-[1.6] text-muted-foreground text-pretty">
                    Software engineer building interactive web systems, WebGL2
                    physics, ML tooling, and full-stack applications.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {PORTALS.map((portal) => (
                    <button
                      key={portal.id}
                      type="button"
                      onClick={() => navigateChamber(portal.id)}
                      className="group flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-card/90 px-4 py-3.5 text-start transition-colors hover:border-border-strong hover:bg-surface active:scale-[0.98]"
                    >
                      <div>
                        <div className="font-display text-base font-semibold text-foreground group-hover:text-accent-text">
                          {portal.label}
                        </div>
                        <div className="font-mono text-xs text-muted-foreground">
                          {portal.meta}
                        </div>
                      </div>
                      <ArrowRight
                        className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-accent-text"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </section>
          )}

          {chamber === "work" && activeFeatured && (
            <section
              key="work"
              aria-label="Selected flagship work"
              className="animate-chamber mx-auto w-full max-w-5xl"
            >
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
                <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
                  Selected Work
                </h1>
                <button
                  type="button"
                  onClick={() => navigateChamber("archive")}
                  className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent-text underline-offset-4 hover:underline"
                >
                  <span>Browse all {projects.length} projects</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                {/* Flagship selector list */}
                <div
                  role="tablist"
                  aria-label="Flagship projects"
                  className="flex gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
                >
                  {featured.map((project, index) => {
                    const selected = index === activeWorkIndex;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => {
                          setActiveWorkIndex(index);
                          setPlateTilt({ rx: 0, ry: 0 });
                        }}
                        className={cn(
                          "flex min-h-12 shrink-0 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start transition-colors duration-150 lg:w-full",
                          selected
                            ? "border-primary bg-accent-soft/80 text-foreground"
                            : "border-border bg-card/85 text-muted-foreground hover:border-border-strong hover:text-foreground",
                        )}
                      >
                        <div className="min-w-0">
                          <div className="font-display text-base font-semibold text-foreground">
                            {project.title}
                            {project.subtitle && (
                              <span
                                lang="am"
                                className="font-ethiopic ms-2 text-sm font-normal text-muted-foreground"
                              >
                                {project.subtitle}
                              </span>
                            )}
                          </div>
                          <div className="font-mono text-xs text-muted-foreground">
                            {project.category} · {project.year}
                          </div>
                        </div>
                        <span
                          className={cn(
                            "hidden font-mono text-xs tabular-nums lg:inline",
                            selected
                              ? "text-accent-text"
                              : "text-muted-foreground",
                          )}
                        >
                          0{index + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Large uncropped 16:10 specimen plate */}
                <article
                  key={activeFeatured.id}
                  className="animate-chamber overflow-hidden rounded-2xl border border-border-strong bg-card lg:col-span-8"
                >
                  <div
                    onPointerMove={(event) => {
                      const rect = event.currentTarget.getBoundingClientRect();
                      const px = (event.clientX - rect.left) / rect.width - 0.5;
                      const py = (event.clientY - rect.top) / rect.height - 0.5;
                      setPlateTilt({ rx: -py * 4, ry: px * 4 });
                    }}
                    onPointerLeave={() => setPlateTilt({ rx: 0, ry: 0 })}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface"
                  >
                    <a
                      href={activeFeatured.demo ?? activeFeatured.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        activeFeatured.demo
                          ? `Open ${activeFeatured.title} live demo`
                          : `View ${activeFeatured.title} source code`
                      }
                      style={{
                        transform: `perspective(900px) rotateX(${plateTilt.rx}deg) rotateY(${plateTilt.ry}deg)`,
                      }}
                      className="relative block h-full w-full motion-safe:transition-transform motion-safe:duration-200 focus-visible:outline-none focus-visible:after:pointer-events-none focus-visible:after:absolute focus-visible:after:inset-0 focus-visible:after:z-10 focus-visible:after:outline-2 focus-visible:after:outline-ring focus-visible:after:-outline-offset-2"
                    >
                      {activeFeatured.preview.kind === "image" ? (
                        <Image
                          src={activeFeatured.preview.src}
                          alt={activeFeatured.preview.alt}
                          fill
                          preload
                          sizes="(max-width: 1024px) calc(100vw - 2.5rem), 640px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <PhotoTranslateDiagram
                          alt={activeFeatured.preview.alt}
                        />
                      )}
                    </a>
                  </div>

                  <div className="space-y-4 p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground">
                        {activeFeatured.title}
                        {activeFeatured.subtitle && (
                          <span
                            lang="am"
                            className="font-ethiopic ms-2 text-lg font-normal text-muted-foreground"
                          >
                            {activeFeatured.subtitle}
                          </span>
                        )}
                      </h2>
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">
                        {activeFeatured.category} · {activeFeatured.year}
                      </span>
                    </div>

                    <p className="max-w-[65ch] text-[0.9375rem] leading-[1.65] text-muted-foreground text-pretty">
                      {activeFeatured.description}
                    </p>

                    <ul
                      aria-label={`${activeFeatured.title} technologies`}
                      className="flex flex-wrap gap-1.5"
                    >
                      {activeFeatured.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md bg-surface px-2.5 py-1 font-mono text-xs text-secondary-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      {activeFeatured.demo && (
                        <a
                          href={activeFeatured.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.96]"
                        >
                          <span>Live demo</span>
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </a>
                      )}
                      {activeFeatured.github && (
                        <a
                          href={activeFeatured.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            "inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-[background-color,border-color,opacity,transform] duration-150 active:scale-[0.96]",
                            activeFeatured.demo
                              ? "border border-border bg-card text-foreground hover:border-border-strong hover:bg-surface"
                              : "bg-primary text-primary-foreground hover:opacity-90",
                          )}
                        >
                          <FaGithub className="size-4" aria-hidden="true" />
                          <span>Source code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            </section>
          )}

          {chamber === "archive" && (
            <section
              key="archive"
              aria-label="Full project archive"
              className="animate-chamber mx-auto w-full max-w-5xl space-y-6"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-2">
                  <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
                    Project Archive
                  </h1>
                  <p className="max-w-[60ch] text-[0.9375rem] leading-[1.6] text-muted-foreground">
                    All {projects.length} projects across WebGL graphics, ML
                    tooling, full-stack web apps, games, and Ruby CLI software.
                  </p>
                </div>
                <p
                  role="status"
                  aria-live="polite"
                  className="font-mono text-xs tabular-nums text-muted-foreground"
                >
                  Showing {filteredArchive.length} of {projects.length} projects
                </p>
              </div>

              <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-2"
              >
                {projectCategories.map((category) => {
                  const isSelected = archiveCategory === category;
                  const count =
                    category === "All"
                      ? projects.length
                      : projects.filter((p) => p.category === category).length;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setArchiveCategory(category)}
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
                {filteredArchive.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </section>
          )}

          {chamber === "contests" && (
            <section
              key="contests"
              aria-label="Competitive programming ratings"
              className="animate-chamber mx-auto w-full max-w-4xl space-y-8"
            >
              <div className="max-w-[60ch] space-y-2">
                <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
                  Competitive Programming
                </h1>
                <p className="text-[0.9375rem] leading-[1.6] text-muted-foreground">
                  Timed contests in algorithms, graph theory, dynamic
                  programming, and data structures across three judges.
                </p>
              </div>

              <ul className="space-y-4">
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
                        className="group block rounded-2xl border border-border bg-card/90 p-5 transition-colors duration-150 hover:border-border-strong hover:bg-surface/65 sm:p-6"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <item.icon
                              className="size-5 shrink-0 text-foreground"
                              aria-hidden="true"
                            />
                            <div>
                              <div className="font-display text-xl font-semibold text-foreground">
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
                          className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-surface"
                        >
                          <div
                            style={{ width: `${pct}%` }}
                            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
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

          {chamber === "about" && (
            <section
              key="about"
              aria-label="About Biniyam Negasa and studio desk"
              className="animate-chamber mx-auto w-full max-w-5xl"
            >
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
                <div className="space-y-6 lg:col-span-6">
                  <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
                    About &amp; Studio Desk
                  </h1>

                  <div className="max-w-[58ch] space-y-4 text-[0.9375rem] leading-[1.7] text-muted-foreground sm:text-base">
                    <p>
                      I&apos;m Biniyam Negasa. I build fast, tactile web
                      software across TypeScript, React, Next.js, Ruby on Rails,
                      and Python.
                    </p>
                    <p>
                      Lately I&apos;ve been drawn to interfaces that behave like
                      real physical material: mass-conserving WebGL2 sand in{" "}
                      <a
                        href="https://bereha.biniyamnegasa.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-link text-foreground"
                      >
                        Bereha
                      </a>
                      , paper-in-air notes in{" "}
                      <a
                        href="https://seleda.biniyamnegasa.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-link text-foreground"
                      >
                        Seleda
                      </a>
                      , Ethiopian craft diagrams in{" "}
                      <a
                        href="https://qusaqus.biniyamnegasa.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-link text-foreground"
                      >
                        Qusaqus
                      </a>
                      , and pixel-intact ONNX image translation in{" "}
                      <a
                        href="https://github.com/biniyamNegasa/photo-translate"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-link text-foreground"
                      >
                        Photo Translate
                      </a>
                      .
                    </p>
                    <p>
                      Outside product engineering, I compete regularly on{" "}
                      <a
                        href="https://leetcode.com/u/biniyamnegasa/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-link text-foreground"
                      >
                        LeetCode
                      </a>
                      ,{" "}
                      <a
                        href="https://codeforces.com/profile/biniyamnegasa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-link text-foreground"
                      >
                        Codeforces
                      </a>
                      , and{" "}
                      <a
                        href="https://atcoder.jp/users/biniyam"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="studio-link text-foreground"
                      >
                        AtCoder
                      </a>
                      .
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap items-center gap-2">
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
                    </div>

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

                <div className="lg:col-span-6">
                  <PinnedDesk />
                </div>
              </div>
            </section>
          )}
        </main>

        {/* Floating Bottom Controls (Back Pill + Web Audio Soundscape) */}
        <div className="pointer-events-none fixed inset-x-4 bottom-4 z-30 flex items-end justify-between gap-3 sm:inset-x-8 sm:bottom-7">
          <div className="pointer-events-auto">
            {chamber !== "atlas" ? (
              <button
                type="button"
                onClick={() => navigateChamber("atlas")}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-border-strong bg-card/90 px-4 font-mono text-xs font-medium text-foreground shadow-sm backdrop-blur-md transition-colors hover:bg-surface active:scale-[0.96]"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                <span>atlas</span>
              </button>
            ) : (
              <span className="hidden font-mono text-xs text-muted-foreground sm:inline">
                © {new Date().getFullYear()} Biniyam Negasa
              </span>
            )}
          </div>

          <div className="pointer-events-auto">
            <StudioSoundPill />
          </div>
        </div>
      </div>
    </div>
  );
}
