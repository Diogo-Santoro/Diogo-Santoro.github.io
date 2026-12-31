import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/data/projects";
import ProjectDossierContent from "@/components/organisms/ProjectDossierContent";
import { socialMetadata } from "@/lib/social-metadata";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  const title = project.release ? `${project.title} (${project.release.version})` : project.title;

  return {
    title,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    ...socialMetadata({
      title: `${title} | Diogo Santoro`,
      description: project.description,
      path: `/projects/${project.slug}`,
    }),
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDossierContent slug={slug} />;
}
