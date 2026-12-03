"use client";

import * as React from "react";
import { ProjectCard } from "@/components/ProjectCard";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProjectsArchive() {
  const [selectedCategory, setSelectedCategory] = React.useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Category filter bar */}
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
                onClick={() => setSelectedCategory(category)}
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

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
