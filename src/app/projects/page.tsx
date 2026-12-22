import type { Metadata } from "next";
import ProjectsPageContent from "@/components/organisms/ProjectsPageContent";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore software releases, microservices, cloud infrastructure, and web applications engineered by Diogo Santoro.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
