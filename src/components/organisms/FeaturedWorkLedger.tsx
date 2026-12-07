"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/atoms/ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedProjects } from "@/i18n/data-translations";

export default function FeaturedWorkLedger() {
  const { locale, t } = useLanguage();
  const allLocalized = getLocalizedProjects(locale);
  const featured = allLocalized.filter((p) => p.featured);

  return (
    <section className="section" id="featured-work">
      <div className="container">
        <div className="section-header">
          <ScrollReveal className="section-header__titles">
            <span className="eyebrow">
              <span className="eyebrow__index">03</span>
              <span className="eyebrow__divider">{"//"}</span>
              <span>{t.featuredWork.eyebrow}</span>
            </span>
            <h2 className="heading-section">
              {t.featuredWork.headingStart}
              <span className="font-serif-accent text-accent">{t.featuredWork.headingAccent}</span>
              {t.featuredWork.headingEnd}
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <Link href="/projects" className="btn btn--secondary">
              {`${t.featuredWork.completeArchive} (${allLocalized.length})`}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="work-ledger">
          {featured.map((project, index) => (
            <ScrollReveal key={project.slug} delay={index * 55}>
              <Link href={`/projects/${project.slug}`} className="work-row">
                <span className="work-row__idx">{String(index + 1).padStart(2, "0")}</span>

                <div className="work-row__main">
                  <div className="work-row__title-wrap">
                    <h3 className="work-row__title">{project.title}</h3>
                    {project.release ? (
                      <span className="badge badge--accent">
                        {project.isLatestRelease ? `${t.common.latestTag} · ` : ""}
                        {project.release.version}
                      </span>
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
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
