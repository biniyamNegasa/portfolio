import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectPreview } from "@/lib/projects";
import { PhotoTranslateDiagram } from "@/components/PhotoTranslateDiagram";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  variant?: "lead" | "grid-3" | "default";
  eager?: boolean;
  className?: string;
}

const primaryActionClass =
  "inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.96]";

const secondaryActionClass =
  "inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-150 ease-out hover:border-border-strong hover:bg-surface active:scale-[0.96]";

const compactActionModifier = "px-3 text-[0.8125rem] whitespace-nowrap";

function getImageSizes(variant: "lead" | "grid-3" | "default"): string {
  switch (variant) {
    case "lead":
      return "(max-width: 1024px) calc(100vw - 2.5rem), 580px";
    case "grid-3":
      return "(max-width: 768px) calc(100vw - 2.5rem), (max-width: 1024px) 46vw, 310px";
    case "default":
      return "(max-width: 768px) calc(100vw - 2.5rem), 480px";
  }
}

function renderPreview(
  preview: ProjectPreview,
  variant: "lead" | "grid-3" | "default",
  eager: boolean,
) {
  switch (preview.kind) {
    case "image":
      return (
        <Image
          src={preview.src}
          alt={preview.alt}
          fill
          preload={variant === "lead" || eager}
          loading={variant === "lead" || eager ? "eager" : "lazy"}
          className="object-cover object-top outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out group-hover:motion-safe:scale-[1.02]"
          sizes={getImageSizes(variant)}
        />
      );
    case "diagram":
      switch (preview.id) {
        case "photo-translate":
          return <PhotoTranslateDiagram alt={preview.alt} />;
      }
  }
}

export function ProjectCard({
  project,
  variant = "default",
  eager = false,
  className,
}: ProjectCardProps) {
  const isLead = variant === "lead";
  const isCompact = variant === "grid-3";
  const primaryHref = project.demo ?? project.github;
  const primaryLabel = project.demo
    ? `Open ${project.title} live demo`
    : `View ${project.title} source code`;

  return (
    <article
      className={cn(
        "group relative flex overflow-hidden rounded-xl border border-border bg-card transition-colors duration-200 hover:border-border-strong",
        isLead
          ? "flex-col lg:grid lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"
          : "flex-col h-full",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-surface",
          isLead
            ? "aspect-[16/10] border-b border-border lg:aspect-auto lg:min-h-[340px] lg:border-e lg:border-b-0"
            : "aspect-[16/10] w-full border-b border-border",
        )}
      >
        {primaryHref ? (
          <a
            href={primaryHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={primaryLabel}
            className="relative block h-full w-full focus-visible:outline-none focus-visible:after:pointer-events-none focus-visible:after:absolute focus-visible:after:inset-0 focus-visible:after:z-10 focus-visible:after:outline-2 focus-visible:after:outline-ring focus-visible:after:-outline-offset-2"
          >
            {renderPreview(project.preview, variant, eager)}
          </a>
        ) : (
          renderPreview(project.preview, variant, eager)
        )}
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col justify-between",
          isLead
            ? "gap-4 p-6"
            : isCompact
              ? "gap-5 p-5"
              : "gap-5 p-5 sm:p-6",
        )}
      >
        <div className={isLead ? "space-y-2.5" : "space-y-3"}>
          <div className="flex items-baseline justify-between gap-3">
            <h3
              className={cn(
                "font-display font-semibold tracking-[-0.02em] text-foreground text-balance",
                isLead
                  ? "text-2xl leading-[1.2] sm:text-[1.625rem]"
                  : "text-xl leading-[1.25]",
              )}
            >
              {primaryHref ? (
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 hover:text-accent-text"
                >
                  {project.title}
                </a>
              ) : (
                project.title
              )}
              {project.subtitle && (
                <span
                  lang="am"
                  className="font-ethiopic ms-2 text-base font-normal text-muted-foreground"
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

        <div className={isLead ? "space-y-4" : "space-y-5"}>
          <ul
            aria-label={`${project.title} technologies`}
            className="flex flex-wrap gap-1.5"
          >
            {project.tech.map((item) => (
              <li
                key={item}
                className="whitespace-nowrap rounded-md bg-surface px-2.5 py-1 font-mono text-xs text-secondary-foreground"
              >
                {item}
              </li>
            ))}
          </ul>

          <div
            className={cn(
              "flex flex-wrap items-center pt-1",
              isCompact ? "gap-2" : "gap-2.5",
            )}
          >
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  primaryActionClass,
                  isCompact && compactActionModifier,
                )}
              >
                <span>Live demo</span>
                <span className="sr-only"> for {project.title}</span>
                <ArrowUpRight
                  className={isCompact ? "size-3.5" : "size-4"}
                  aria-hidden="true"
                />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  project.demo ? secondaryActionClass : primaryActionClass,
                  isCompact ? compactActionModifier : "gap-2",
                )}
              >
                <FaGithub
                  className={isCompact ? "size-3.5" : "size-4"}
                  aria-hidden="true"
                />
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
