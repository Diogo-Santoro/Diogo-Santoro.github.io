"use client";

import ScrollReveal from "@/components/atoms/ScrollReveal";
import ExperienceTimeline from "@/components/organisms/ExperienceTimeline";
import EducationSection from "@/components/organisms/EducationSection";
import SkillsSection from "@/components/organisms/SkillsSection";
import { useLanguage } from "@/i18n/LanguageContext";

export default function AboutPageContent() {
  const { t } = useLanguage();

  return (
    <div className="section section--first" style={{ borderBottom: "none" }}>
      <div className="container">
        <ScrollReveal>
          <span className="eyebrow">
            <span className="eyebrow__index">01</span>
            <span className="eyebrow__divider">{"//"}</span>
            <span>{t.aboutPage.eyebrow}</span>
          </span>
        </ScrollReveal>

        <ScrollReveal delay={70}>
          <h1
            className="heading-page"
            style={{
              marginTop: "var(--space-sm)",
              marginBottom: "var(--space-2xl)",
            }}
          >
            {t.aboutPage.headingStart}
            <span className="font-serif-accent text-accent">{t.aboutPage.headingAccent}</span>
            {t.aboutPage.headingEnd}
          </h1>
        </ScrollReveal>

        <div className="about-intro-grid">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-lg)",
            }}
          >
            <ScrollReveal delay={120}>
              <p className="text-lead">{t.aboutPage.bio1}</p>
            </ScrollReveal>

            <ScrollReveal delay={170}>
              <p className="text-body">{t.aboutPage.bio2}</p>
            </ScrollReveal>

            <ScrollReveal delay={220}>
              <p className="text-body">{t.aboutPage.bio3}</p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={200}>
            <aside className="hero__aside" aria-label={t.aboutPage.factsAria}>
              <div className="hero__aside-row">
                <span className="hero__aside-label">{t.aboutPage.facts.locationLabel}</span>
                <span className="hero__aside-val">{t.aboutPage.facts.locationVal}</span>
              </div>
              <div className="hero__aside-row">
                <span className="hero__aside-label">{t.aboutPage.facts.authLabel}</span>
                <span className="hero__aside-val">{t.aboutPage.facts.authVal}</span>
              </div>
              <div className="hero__aside-row">
                <span className="hero__aside-label">{t.aboutPage.facts.stackLabel}</span>
                <span className="hero__aside-val">{t.aboutPage.facts.stackVal}</span>
              </div>
              <div className="hero__aside-row">
                <span className="hero__aside-label">{t.aboutPage.facts.langLabel}</span>
                <span className="hero__aside-val">{t.aboutPage.facts.langVal}</span>
              </div>
            </aside>
          </ScrollReveal>
        </div>

        <div style={{ marginTop: "var(--space-4xl)" }}>
          <ScrollReveal>
            <span className="eyebrow">
              <span className="eyebrow__index">02</span>
              <span className="eyebrow__divider">{"//"}</span>
              <span>{t.aboutPage.careerEyebrow}</span>
            </span>
            <h2
              className="heading-section"
              style={{
                marginTop: "var(--space-sm)",
                marginBottom: "var(--space-xl)",
              }}
            >
              {t.aboutPage.careerStart}
              <span className="font-serif-accent text-accent">{t.aboutPage.careerAccent}</span>
              {t.aboutPage.careerEnd}
            </h2>
          </ScrollReveal>
          <ExperienceTimeline />
        </div>

        <div style={{ marginTop: "var(--space-4xl)" }}>
          <ScrollReveal>
            <span className="eyebrow">
              <span className="eyebrow__index">03</span>
              <span className="eyebrow__divider">{"//"}</span>
              <span>{t.aboutPage.eduEyebrow}</span>
            </span>
            <h2
              className="heading-section"
              style={{
                marginTop: "var(--space-sm)",
                marginBottom: "var(--space-xl)",
              }}
            >
              {t.aboutPage.eduStart}
              <span className="font-serif-accent text-accent">{t.aboutPage.eduAccent}</span>
              {t.aboutPage.eduEnd}
            </h2>
          </ScrollReveal>
          <EducationSection />
        </div>

        <div style={{ marginTop: "var(--space-4xl)" }}>
          <ScrollReveal>
            <span className="eyebrow">
              <span className="eyebrow__index">04</span>
              <span className="eyebrow__divider">{"//"}</span>
              <span>{t.aboutPage.skillsEyebrow}</span>
            </span>
            <h2
              className="heading-section"
              style={{
                marginTop: "var(--space-sm)",
                marginBottom: "var(--space-xl)",
              }}
            >
              {t.aboutPage.skillsStart}
              <span className="font-serif-accent text-accent">{t.aboutPage.skillsAccent}</span>
              {t.aboutPage.skillsEnd}
            </h2>
          </ScrollReveal>
          <SkillsSection />
        </div>
      </div>
    </div>
  );
}
