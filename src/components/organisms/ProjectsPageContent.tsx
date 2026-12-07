"use client";

import ScrollReveal from "@/components/atoms/ScrollReveal";
import ProjectGallery from "@/components/organisms/ProjectGallery";
import { useLanguage } from "@/i18n/LanguageContext";

export default function ProjectsPageContent() {
  const { t } = useLanguage();

  return (
    <div className="section section--first" style={{ borderBottom: "none" }}>
      <div className="container">
        <ScrollReveal>
          <span className="eyebrow">
            <span className="eyebrow__index">01</span>
            <span className="eyebrow__divider">{"//"}</span>
            <span>{t.projectsPage.eyebrow}</span>
          </span>
        </ScrollReveal>

        <ScrollReveal delay={70}>
          <h1
            className="heading-page"
            style={{
              marginTop: "var(--space-sm)",
              marginBottom: "var(--space-md)",
            }}
          >
            {t.projectsPage.headingStart}
            <span className="font-serif-accent text-accent">{t.projectsPage.headingAccent}</span>
            {t.projectsPage.headingEnd}
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={130}>
          <p
            className="text-lead"
            style={{
              maxWidth: "62ch",
              marginBottom: "var(--space-2xl)",
            }}
          >
            {t.projectsPage.lead}
          </p>
        </ScrollReveal>

        <ProjectGallery />
      </div>
    </div>
  );
}
