import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { PhotoTranslateDiagram } from "@/components/PhotoTranslateDiagram";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  variant?: "lead" | "default";
}

export function ProjectCard({
  project,
  variant = "default",
}: ProjectCardProps) {
  const isLead = variant === "lead";

  return (
    <article
      className={cn(
        "group relative flex overflow-hidden rounded-xl border border-border bg-card transition-colors duration-200 hover:border-border-strong",
        isLead ? "flex-col lg:grid lg:grid-cols-12" : "flex-col h-full",
      )}
    >
      {/* Visual preview */}
      <div
        className={cn(
          "relative overflow-hidden bg-surface",
          isLead
            ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[320px] lg:border-e lg:border-border border-b lg:border-b-0 border-border"
            : "aspect-[16/10] w-full border-b border-border",
        )}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} interface preview`}
            fill
            priority={isLead}
            className="object-cover object-top outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out group-hover:motion-safe:scale-[1.02]"
            sizes={
              isLead
                ? "(max-width: 1024px) 100vw, 58vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
          />
        ) : project.id === "photo-translate" ? (
          <PhotoTranslateDiagram />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface text-sm font-mono text-muted-foreground">
            {project.title}
          </div>
        )}
      </div>

      {/* Content */}
      <div
        className={cn(
          "flex flex-1 flex-col justify-between gap-5",
          isLead ? "p-6 sm:p-8 lg:col-span-5" : "p-5 sm:p-6",
        )}
      >
        <div className="space-y-3">
          <div className="flex items-baseline justify-between gap-3">
            <h3
              className={cn(
                "font-display font-semibold tracking-[-0.02em] text-foreground text-balance",
                isLead ? "text-2xl sm:text-[1.75rem] leading-[1.2]" : "text-xl leading-[1.25]",
              )}
            >
              {project.title}
              {project.subtitle && (
                <span
                  lang="am"
                  className="ms-2 font-sans text-base font-normal text-muted-foreground"
                >
                  {project.subtitle}
                </span>
              )}
            </h3>
            <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
              {project.year}
            </span>
          </div>

          <p className="text-[0.9375rem] leading-[1.6] text-muted-foreground text-pretty">
            {project.description}
          </p>
        </div>

        <div className="space-y-5">
          <ul
            aria-label={`${project.title} technologies`}
            className="flex flex-wrap gap-1.5"
          >
            {project.tech.map((item) => (
              <li
                key={item}
                className="rounded-md bg-surface px-2.5 py-1 font-mono text-xs text-secondary-foreground whitespace-nowrap"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.96]"
              >
                <span>Live demo</span>
                <span className="sr-only"> for {project.title}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-150 ease-out hover:border-border-strong hover:bg-surface active:scale-[0.96]",
                  !project.demo && "bg-primary text-primary-foreground border-transparent hover:bg-primary hover:opacity-90",
                )}
              >
                <FaGithub className="size-4" aria-hidden="true" />
                <span>Source code</span>
                <span className="sr-only"> for {project.title}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
