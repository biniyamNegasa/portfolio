import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectsArchive } from "@/components/ProjectsArchive";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Complete archive of web applications, WebGL experiments, AI tools, games, and Ruby CLI projects built by Biniyam Negasa.",
};

export default function ProjectsPage() {
  return (
    <main
      id="main-content"
      className="mx-auto max-w-5xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20"
    >
      <Link
        href="/"
        className="mb-8 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>Back to home</span>
      </Link>

      <div className="mb-10 max-w-[65ch] space-y-3">
        <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
          Project Archive
        </h1>
        <p className="text-base leading-[1.6] text-muted-foreground text-pretty">
          All {projects.length} projects across WebGL graphics, ML tooling,
          full-stack web apps, interactive games, and Ruby CLI software.
        </p>
      </div>

      <ProjectsArchive />
    </main>
  );
}
