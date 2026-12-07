"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderX } from "lucide-react";
import { projectCategories } from "@/data/projects";
import FilterBar, { type FilterOption, type ViewMode } from "@/components/molecules/FilterBar";
import ProjectCard from "@/components/molecules/ProjectCard";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedProjects } from "@/i18n/data-translations";

const FILTERS: FilterOption[] = ["All", ...projectCategories];

export default function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const { locale, t } = useLanguage();

  const localizedProjects = useMemo(() => getLocalizedProjects(locale), [locale]);

  const latestReleaseProject = useMemo(
    () => localizedProjects.find((p) => p.isLatestRelease) ?? localizedProjects[0],
    [localizedProjects]
  );

  const counts = useMemo(() => {
    const map: Record<FilterOption, number> = {
      All: localizedProjects.length,
      Frontend: 0,
      Backend: 0,
      "Full-Stack": 0,
      DevOps: 0,
      Games: 0,
    };
    for (const p of localizedProjects) {
      map[p.category] += 1;
    }
    return map;
  }, [localizedProjects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedProjects.filter((project) => {
      const matchesCategory = activeFilter === "All" || project.category === activeFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [activeFilter, localizedProjects, searchQuery]);

  return (
    <div id="project-gallery">
      {latestReleaseProject?.release ? (
        <div className="archive-spotlight">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span className="hero__release-tag">{t.projectsPage.latestReleaseBanner}</span>
              <span className="badge badge--accent">{latestReleaseProject.release.version}</span>
              <span className="text-mono" style={{ color: "var(--ink-muted)" }}>
                {latestReleaseProject.release.releasedAt} · {latestReleaseProject.release.codename}
              </span>
            </div>
            <p style={{ fontSize: "var(--text-lg)", fontWeight: 600 }}>
              {latestReleaseProject.title} —{" "}
              <span style={{ fontWeight: 400, color: "var(--ink-secondary)" }}>
                {latestReleaseProject.release.headline}
              </span>
            </p>
          </div>
          <Link href={`/projects/${latestReleaseProject.slug}`} className="btn btn--primary">
            {t.projectsPage.inspectRelease}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      ) : null}

      <FilterBar
        filters={FILTERS}
        counts={counts}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {filteredProjects.length > 0 ? (
        viewMode === "grid" ? (
          <div className="project-grid">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="work-ledger">
            {filteredProjects.map((project, index) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="work-row">
                <span className="work-row__idx">{String(index + 1).padStart(2, "0")}</span>
                <div className="work-row__main">
                  <div className="work-row__title-wrap">
                    <h2 className="work-row__title">{project.title}</h2>
                    {project.release ? (
                      <span className="badge badge--accent">{project.release.version}</span>
                    ) : null}
                    <span className="badge">
                      {`${t.projectsPage.categories[project.category]} · ${project.year}`}
                    </span>
                  </div>
                  <p className="work-row__desc">{project.description}</p>
                </div>
                <div className="work-row__stack">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span key={tech} className="pill">
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="work-row__arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        )
      ) : (
        <div
          className="machined-frame"
          style={{
            padding: "3rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.75rem",
            textAlign: "center",
          }}
        >
          <FolderX size={28} style={{ color: "var(--ink-muted)" }} aria-hidden="true" />
          <p className="text-body">{t.projectsPage.emptyText}</p>
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => {
              setActiveFilter("All");
              setSearchQuery("");
            }}
          >
            {t.projectsPage.resetFilters}
          </button>
        </div>
      )}

      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {`${t.projectsPage.showingWord} ${filteredProjects.length} ${
          filteredProjects.length === 1
            ? t.projectsPage.projectSingular
            : t.projectsPage.projectPlural
        } ${t.projectsPage.inCategoryWord} ${t.projectsPage.categories[activeFilter]}.`}
      </div>
    </div>
  );
}
