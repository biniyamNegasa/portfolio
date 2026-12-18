import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DuneFieldCanvas } from "@/components/DuneFieldCanvas";
import { ModeToggle } from "@/components/ModeToggle";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectsArchive } from "@/components/ProjectsArchive";
import { StudioSoundPill } from "@/components/StudioSoundPill";
import { projects } from "@/lib/projects";
import { SITE_NAME, SITE_TITLE } from "@/lib/site";

const archiveDescription =
  "Complete archive of web applications, WebGL experiments, AI tools, games, and Ruby CLI projects built by Biniyam Negasa.";

export const metadata: Metadata = {
  title: "Projects",
  description: archiveDescription,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: "/projects",
    siteName: SITE_NAME,
    title: `Projects — ${SITE_NAME}`,
    description: archiveDescription,
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: SITE_TITLE },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects — ${SITE_NAME}`,
    description: archiveDescription,
    images: ["/opengraph-image"],
  },
};

function ArchiveFallback() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <div className="relative min-h-dvh p-2 sm:p-3.5">
      <div className="relative z-10 flex min-h-[calc(100dvh-1rem)] flex-col overflow-hidden rounded-2xl border border-border-strong/70 bg-background shadow-xl sm:min-h-[calc(100dvh-1.75rem)]">
        <DuneFieldCanvas chamber="archive" />
        <header className="relative z-10 flex shrink-0 items-center justify-between gap-2 border-b border-border/70 bg-background/70 px-4 py-3 backdrop-blur-xs sm:px-7">
          <Link
            href="/"
            className="inline-flex min-h-10 items-baseline gap-2 whitespace-nowrap font-display text-base font-semibold tracking-[-0.02em] text-foreground transition-colors hover:text-accent-text sm:text-lg"
          >
            <span>Biniyam Negasa</span>
            <span
              lang="am"
              className="font-ethiopic hidden text-sm font-normal text-muted-foreground sm:inline"
            >
              ቢኒያም ነጋሳ
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-card/85 px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Atlas</span>
            </Link>
            <ModeToggle />
          </div>
        </header>

        <main
          id="main-content"
          className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-4 pt-8 pb-24 sm:px-8 sm:pt-12"
        >
          <div className="mb-8 max-w-[65ch] space-y-3">
            <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
              Project Archive
            </h1>
            <p className="text-base leading-[1.6] text-muted-foreground text-pretty">
              All {projects.length} projects across WebGL graphics, ML tooling,
              full-stack web apps, interactive games, and Ruby CLI software.
            </p>
          </div>

          <Suspense fallback={<ArchiveFallback />}>
            <ProjectsArchive projects={projects} />
          </Suspense>
        </main>

        <div className="pointer-events-none fixed right-4 bottom-4 z-30 sm:right-8 sm:bottom-7">
          <div className="pointer-events-auto">
            <StudioSoundPill />
          </div>
        </div>
      </div>
    </div>
  );
}
