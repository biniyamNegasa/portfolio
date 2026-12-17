"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProjectCard } from "@/components/ProjectCard";
import {
  isProjectCategory,
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

interface ProjectsArchiveProps {
  projects: readonly Project[];
}

export function ProjectsArchive({ projects }: ProjectsArchiveProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const rawCategory = searchParams.get("category");
  const selectedCategory: "All" | ProjectCategory =
    rawCategory && isProjectCategory(rawCategory) ? rawCategory : "All";

  const handleSelectCategory = (category: "All" | ProjectCategory) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "All") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
                onClick={() => handleSelectCategory(category)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.96]",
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

        <p
          role="status"
          aria-live="polite"
          className="font-mono text-xs tabular-nums text-muted-foreground"
        >
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
