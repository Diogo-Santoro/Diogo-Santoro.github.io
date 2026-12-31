import type { Metadata } from "next";
import ProjectsPageContent from "@/components/organisms/ProjectsPageContent";
import { socialMetadata } from "@/lib/social-metadata";

const title = "Projects | Diogo Santoro";
const description =
  "Explore software releases, microservices, cloud infrastructure, and web applications engineered by Diogo Santoro.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: {
    canonical: "/projects",
  },
  ...socialMetadata({ title, description, path: "/projects" }),
};

export default function ProjectsPage() {
  return <ProjectsPageContent />;
}
