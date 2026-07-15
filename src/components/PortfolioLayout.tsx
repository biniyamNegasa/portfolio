import { Code2, Trophy, User, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { ProjectCard } from "@/components/ProjectCard";
import { SocialSidebar } from "@/components/SocialSidebar";
import { socialLinks, projects, achievements } from "@/lib/data";
import Link from "next/link";

export function PortfolioLayout() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <SocialSidebar />

      <main className="md:mx-24">
        <div className="mx-auto max-w-4xl px-6 py-8">
          {/* Header */}
          <div className="mb-10">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center gap-6">
              {/* Profile avatar — replace div with <Image> when you have a photo */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-3xl font-bold flex-shrink-0 shadow-md">
                BN
              </div>
              <div>
                <Link href="/">
                  <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-1">
                    Biniyam Negasa
                  </h1>
                </Link>
                <p className="text-xl text-slate-600 dark:text-slate-300">
                  Software Engineer
                </p>
                {/* Social links for mobile */}
                <div className="flex items-center md:hidden mt-4 gap-3">
                  {socialLinks.map((link) => (
                    <Button
                      key={link.label}
                      variant="outline"
                      size="icon"
                      asChild
                      className="h-9 w-9 rounded-md"
                    >
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        title={link.label}
                      >
                        <link.icon className="h-4 w-4" />
                      </a>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <section id="introduction" className="mb-10 pt-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-md bg-blue-600">
                <User className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Introduction
              </h2>
            </div>
            <div className="pt-6 pb-6">
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
                Hi, I&apos;m a full-stack developer who enjoys turning ideas into
                fast, accessible web experiences. I work mostly with React,
                Next.js, TypeScript, and Ruby on Rails, and I like building
                things that are both intuitive to use and easy to maintain.
              </p>
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 mb-4">
                I&apos;ve built social platforms, real-time chat apps, interactive
                games, and dashboards — you can see some of them below. Most of
                this work came through The Odin Project and personal side
                projects.
              </p>
              <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                When I&apos;m not on the web, I spend time solving algorithmic
                problems on Codeforces and LeetCode.
              </p>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="mb-10 pt-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-md bg-blue-600">
                <Code2 className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Projects
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.slice(0, 4).map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline underline-offset-4 decoration-2 font-medium"
              >
                View all projects →
              </Link>
            </div>
          </section>

          {/* Competitive Programming */}
          <section id="extras" className="mb-10 pt-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-md bg-blue-600">
                <Trophy className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Competitive Programming
              </h2>
            </div>
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {achievements.map((achievement, index) => (
                <Card
                  key={index}
                  className="border border-slate-200 dark:border-slate-700 shadow-sm bg-white dark:bg-slate-800"
                >
                  <CardHeader className="pb-3">
                    <CardTitle className="text-xl text-slate-900 dark:text-white flex items-center gap-2">
                      {achievement.platform}
                      {<achievement.icon className="h-5 w-5 inline-block" />}
                    </CardTitle>
                    <CardDescription className="text-base text-slate-600 dark:text-slate-300 mt-1">
                      {achievement.rank} · {achievement.stats}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="pt-0">
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="hover:bg-slate-100 dark:hover:bg-slate-700"
                    >
                      <Link
                        href={achievement.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Profile
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
