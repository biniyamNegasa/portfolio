import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex max-w-5xl flex-col items-start justify-center px-5 py-20 sm:px-8 sm:py-28"
    >
      <p className="font-mono text-xs uppercase tracking-widest text-accent-text">
        404 · Page not found
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
        That page does not exist.
      </h1>
      <p className="mt-3 max-w-[52ch] text-base leading-[1.6] text-muted-foreground text-pretty">
        The link may be outdated or the route was moved. Head back to the
        homepage or browse the full project archive.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.96]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Back to home</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-150 ease-out hover:border-border-strong hover:bg-surface active:scale-[0.96]"
        >
          <span>View all projects</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
