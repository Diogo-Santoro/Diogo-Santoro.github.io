import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const SITE_URL = "https://diogo-projects.me";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/projects", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
  }));

  return [...staticRoutes, ...projectRoutes];
}
