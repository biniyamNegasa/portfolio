import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import { achievements, socialLinks } from "@/lib/site";

export function PortfolioLayout() {
  const featuredProjects = projects.filter((p) => p.featured);
  const leadProject = featuredProjects[0];
  const secondaryFeatured = featuredProjects.slice(1);
  const hasOddSecondary = secondaryFeatured.length % 2 === 1;

  return (
    <main id="main-content" className="mx-auto max-w-5xl px-5 sm:px-8">
      <section className="animate-rise pt-12 pb-12 sm:pt-16 sm:pb-16">
        <div className="max-w-[65ch] space-y-5">
          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground text-balance sm:text-5xl">
            Software engineer crafting interactive web systems, graphics, and
            full-stack tools.
          </h1>

          <p className="text-base leading-[1.65] text-muted-foreground text-pretty sm:text-lg">
            I&apos;m Biniyam Negasa. I build fast, accessible applications with
            TypeScript, React, Next.js, Ruby on Rails, and Python — ranging from
            real-time WebGL2 sand physics and ONNX image pipelines to live chat
            apps and social platforms. Outside of web engineering, I solve
            algorithmic problems on LeetCode, Codeforces, and AtCoder.
          </p>
        </div>

        <ul
          aria-label="Social and contact links"
          className="mt-7 flex flex-wrap items-center gap-2.5"
        >
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-150 ease-out hover:border-border-strong hover:bg-surface active:scale-[0.96]"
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
      </section>

      <section id="work" className="border-t border-border py-12 sm:py-16">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-foreground sm:text-3xl">
            Selected Work
          </h2>
          <Link
            href="/projects"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent-text underline-offset-4 hover:underline"
          >
            <span>View all {projects.length} projects</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="space-y-6">
          {leadProject && <ProjectCard project={leadProject} variant="lead" />}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {secondaryFeatured.map((project, index) => {
              const isOrphanAtMd =
                hasOddSecondary && index === secondaryFeatured.length - 1;
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="grid-3"
                  className={isOrphanAtMd ? "md:col-span-2 lg:col-span-1" : undefined}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="competitive"
        className="border-t border-border py-12 sm:py-16"
      >
        <div className="mb-8 max-w-[65ch] space-y-2">
          <h2 className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em] text-foreground sm:text-3xl">
            Competitive Programming
          </h2>
          <p className="text-[0.9375rem] leading-[1.6] text-muted-foreground text-pretty">
            Regular practice in algorithms, data structures, and timed contests.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {achievements.map((item) => (
            <li key={item.platform}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-border bg-card p-6 transition-[border-color,background-color,transform] duration-150 ease-out hover:border-border-strong hover:bg-surface/60 active:scale-[0.98]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <item.icon
                      className="size-5 shrink-0 text-foreground"
                      aria-hidden="true"
                    />
                    <span className="font-display text-lg font-semibold tracking-[-0.01em] text-foreground">
                      {item.platform}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="size-4 text-muted-foreground transition-transform duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-3xl font-semibold tabular-nums tracking-[-0.02em] text-foreground">
                      {item.stats}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
                      Rating
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-sm text-muted-foreground">
                    <span>{item.rank}</span>
                    <span className="font-mono text-xs">@{item.handle}</span>
                  </div>
                </div>

                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
