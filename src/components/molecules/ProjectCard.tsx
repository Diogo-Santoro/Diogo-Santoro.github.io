"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import TiltSurface from "@/components/atoms/TiltSurface";
import { useLanguage } from "@/i18n/LanguageContext";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { t } = useLanguage();
  const indexLabel = typeof index === "number" ? String(index + 1).padStart(2, "0") : null;
  const categoryLabel = t.projectsPage.categories[project.category];

  return (
    <TiltSurface className="project-card-tilt" maxTilt={3.2}>
      <Link href={`/projects/${project.slug}`} className="project-card">
        <div>
          <div className="project-card__meta">
            <span>
              {indexLabel ? `${indexLabel} // ` : ""}
              {categoryLabel.toUpperCase()} · {project.year}
            </span>
            {project.release ? (
              <span className="badge badge--accent">
                {project.isLatestRelease ? `${t.common.newTag} ` : ""}
                {project.release.version}
              </span>
            ) : null}
          </div>

          <h2 className="project-card__title">{project.title}</h2>
          <p className="project-card__desc">{project.description}</p>
        </div>

        <div className="project-card__footer tilt-elevated">
          <div className="pills">
            {project.techStack.slice(0, 4).map((tech) => (
              <span key={tech} className="pill">
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 ? (
              <span className="pill">+{project.techStack.length - 4}</span>
            ) : null}
          </div>
          <span className="work-row__arrow" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </Link>
    </TiltSurface>
  );
}
