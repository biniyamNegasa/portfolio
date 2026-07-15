import { ProjectCard } from "@/components/ProjectCard";
import { SocialSidebar } from "@/components/SocialSidebar";
import { projects } from "@/lib/data";
import { Code2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function Projects() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <SocialSidebar />
      <main className="md:mx-24">
        <div className="mx-auto max-w-4xl px-6 py-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-sm mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-md bg-blue-600">
              <Code2 className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              Projects
            </h1>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
