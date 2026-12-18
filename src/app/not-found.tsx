import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-dvh p-2 sm:p-3.5">
      <main
        id="main-content"
        className="mx-auto flex min-h-[calc(100dvh-1rem)] flex-col items-start justify-center rounded-2xl border border-border-strong/70 bg-background px-6 py-20 sm:min-h-[calc(100dvh-1.75rem)] sm:px-14"
      >
        <h1 className="font-display text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
          404. That coordinate does not exist.
        </h1>
        <p className="mt-3 max-w-[52ch] text-base leading-[1.6] text-muted-foreground text-pretty">
          The link may be outdated or moved. Return to the studio atlas or open
          the full project archive.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.96]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Return to atlas</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-[background-color,border-color,transform] duration-150 ease-out hover:border-border-strong hover:bg-surface active:scale-[0.96]"
          >
            <span>Open archive</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </main>
    </div>
  );
}
