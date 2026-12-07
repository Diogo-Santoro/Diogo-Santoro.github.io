"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/atoms/ScrollReveal";
import MagneticButton from "@/components/atoms/MagneticButton";
import CopyButton from "@/components/atoms/CopyButton";
import ArchitectureBlueprint from "@/components/molecules/ArchitectureBlueprint";
import { sanitizeUrl, isExternalUrl } from "@/utils/security";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedProjects } from "@/i18n/data-translations";

export default function ProjectDossierContent({ slug }: { slug: string }) {
  const { locale, t } = useLanguage();
  const localizedList = getLocalizedProjects(locale);
  const currentIndex = localizedList.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? localizedList[currentIndex] : undefined;

  if (!project) return null;

  const prevProject = currentIndex > 0 ? localizedList[currentIndex - 1] : null;
  const nextProject =
    currentIndex < localizedList.length - 1 ? localizedList[currentIndex + 1] : null;

  const safeGithubUrl = sanitizeUrl(project.githubUrl);
  const isGithubExternal = isExternalUrl(safeGithubUrl);
  const categoryLabel = t.projectsPage.categories[project.category];

  return (
    <div className="section section--first" style={{ borderBottom: "none" }}>
      <div className="container">
        <ScrollReveal>
          <Link href="/projects" className="dossier-back">
            <ArrowLeft size={14} aria-hidden="true" />
            {t.dossier.backToArchive}
          </Link>
        </ScrollReveal>

        <div className="dossier-header">
          <ScrollReveal delay={60}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.5rem",
                marginBottom: "var(--space-md)",
              }}
            >
              {project.release ? (
                <>
                  <span className="badge badge--accent">
                    {`${t.releaseShowcase.releasePrefix} ${project.release.version}`}
                  </span>
                  <span className="badge badge--live">
                    {t.releaseShowcase.statusLabels[project.release.status]}
                  </span>
                  <span className="badge">
                    {`${t.dossier.codenamePrefix} ${project.release.codename}`}
                  </span>
                </>
              ) : (
                <span className="badge badge--accent">{categoryLabel}</span>
              )}
              <span className="badge">{project.year}</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={110}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: "var(--space-lg)",
              }}
            >
              <h1 className="heading-page">{project.title}</h1>
              <MagneticButton href={project.githubUrl} className="btn btn--primary">
                {t.dossier.viewOnGithub}
                <ArrowUpRight size={16} aria-hidden="true" />
              </MagneticButton>
            </div>
          </ScrollReveal>

          {project.release ? (
            <ScrollReveal delay={160}>
              <div
                className="release-metrics"
                style={{
                  marginTop: "var(--space-xl)",
                  marginBottom: 0,
                  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                }}
              >
                {project.release.metrics.map((metric) => (
                  <div key={metric.label} className="release-metrics__cell">
                    <span className="release-metrics__val">{metric.value}</span>
                    <span className="release-metrics__label">{metric.label}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          ) : null}
        </div>

        <div className="dossier-layout">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-2xl)",
              minWidth: 0,
            }}
          >
            <ScrollReveal delay={180}>
              <div>
                <span className="eyebrow" style={{ marginBottom: "var(--space-sm)" }}>
                  <span className="eyebrow__index">01</span>
                  <span className="eyebrow__divider">{"//"}</span>
                  <span>{t.dossier.overviewEyebrow}</span>
                </span>
                <p className="text-lead">{project.longDescription}</p>
              </div>
            </ScrollReveal>

            {project.release ? (
              <ScrollReveal delay={220}>
                <div>
                  <span className="eyebrow" style={{ marginBottom: "var(--space-md)" }}>
                    <span className="eyebrow__index">02</span>
                    <span className="eyebrow__divider">{"//"}</span>
                    <span>{t.dossier.architectureEyebrow}</span>
                  </span>
                  <ArchitectureBlueprint
                    nodes={project.release.architecture}
                    releaseKey={project.slug}
                  />
                </div>
              </ScrollReveal>
            ) : null}

            {project.release ? (
              <ScrollReveal delay={250}>
                <div>
                  <span className="eyebrow" style={{ marginBottom: "var(--space-md)" }}>
                    <span className="eyebrow__index">03</span>
                    <span className="eyebrow__divider">{"//"}</span>
                    <span>{t.dossier.runtimeEyebrow}</span>
                  </span>
                  <div className="code-window">
                    <div className="code-window__bar">
                      <span>{project.release.codePreview.filename}</span>
                      <CopyButton
                        textToCopy={project.release.codePreview.snippet}
                        label={t.releaseShowcase.copySnippetAria}
                        displayText={t.common.copy}
                        copiedText={t.common.copied}
                        className="cmd-dialog__close"
                      />
                    </div>
                    <pre className="code-window__pre">
                      <code>{project.release.codePreview.snippet}</code>
                    </pre>
                  </div>
                </div>
              </ScrollReveal>
            ) : null}

            {project.highlights.length > 0 ? (
              <ScrollReveal delay={280}>
                <div>
                  <span className="eyebrow" style={{ marginBottom: "var(--space-md)" }}>
                    <span className="eyebrow__index">{project.release ? "04" : "02"}</span>
                    <span className="eyebrow__divider">{"//"}</span>
                    <span>{t.dossier.highlightsEyebrow}</span>
                  </span>
                  <div className="release-notes-list">
                    {project.highlights.map((highlight, i) => (
                      <div key={highlight} className="release-notes-item">
                        <span className="release-notes-item__idx">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ) : null}
          </div>

          <aside className="dossier-sidebar" aria-label={t.dossier.sidebarAria}>
            <div className="dossier-spec">
              <span className="dossier-spec__label">{t.dossier.classificationLabel}</span>
              <span style={{ fontSize: "var(--text-sm)", fontWeight: 500 }}>
                {categoryLabel} · {project.year}
              </span>
            </div>

            {project.release ? (
              <div className="dossier-spec">
                <span className="dossier-spec__label">{t.dossier.releaseBuildLabel}</span>
                <span className="text-mono">
                  {project.release.version} ({project.release.releasedAt})
                </span>
              </div>
            ) : null}

            <div className="dossier-spec">
              <span className="dossier-spec__label">{t.dossier.techStackLabel}</span>
              <div className="pills" style={{ marginTop: "0.25rem" }}>
                {project.techStack.map((tech) => (
                  <span key={tech} className="pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="dossier-spec">
              <span className="dossier-spec__label">{t.dossier.sourceRepoLabel}</span>
              <a
                href={safeGithubUrl}
                target={isGithubExternal ? "_blank" : undefined}
                rel={isGithubExternal ? "noopener noreferrer" : undefined}
                className="footer__link"
                style={{ color: "var(--accent-text)" }}
              >
                {project.githubUrl.replace("https://github.com/", "")}
                <ArrowUpRight size={14} aria-hidden="true" />
                {isGithubExternal ? (
                  <span className="sr-only">{t.common.opensInNewTab}</span>
                ) : null}
              </a>
            </div>
          </aside>
        </div>

        <nav className="dossier-nav" aria-label={t.dossier.navAria}>
          {prevProject ? (
            <Link href={`/projects/${prevProject.slug}`} className="dossier-nav__card">
              <span className="eyebrow">
                <ArrowLeft size={13} aria-hidden="true" />
                <span>{t.dossier.previousSystem}</span>
              </span>
              <span style={{ fontSize: "var(--text-lg)", fontWeight: 600 }}>
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="dossier-nav__card dossier-nav__card--next"
            >
              <span className="eyebrow">
                <span>{t.dossier.nextSystem}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </span>
              <span style={{ fontSize: "var(--text-lg)", fontWeight: 600 }}>
                {nextProject.title}
              </span>
            </Link>
          ) : null}
        </nav>
      </div>
    </div>
  );
}
