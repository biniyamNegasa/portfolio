import type { Metadata } from "next";
import { PortfolioGraphApp } from "@/components/PortfolioGraphApp";
import { projects } from "@/lib/projects";
import { SITE_NAME, SITE_TITLE } from "@/lib/site";

const archiveDescription =
  "Full-stack web applications, AI tools, interactive software, and Ruby CLI projects built by Biniyam Negasa.";

export const metadata: Metadata = {
  title: "Projects",
  description: archiveDescription,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: "/projects",
    siteName: SITE_NAME,
    title: `Projects — ${SITE_NAME}`,
    description: archiveDescription,
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: SITE_TITLE },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects — ${SITE_NAME}`,
    description: archiveDescription,
    images: ["/opengraph-image"],
  },
};

export default function ProjectsPage() {
  return <PortfolioGraphApp projects={projects} initialView="projects" />;
}
