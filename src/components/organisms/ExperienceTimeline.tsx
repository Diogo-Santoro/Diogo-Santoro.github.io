"use client";

import ScrollReveal from "@/components/atoms/ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedExperiences } from "@/i18n/data-translations";

export default function ExperienceTimeline() {
  const { locale, t } = useLanguage();
  const localizedExperiences = getLocalizedExperiences(locale);

  return (
    <div className="timeline">
      {localizedExperiences.map((exp, idx) => (
        <ScrollReveal key={`${exp.company}-${exp.period}`} delay={idx * 80}>
          <article className="timeline-item">
            <div className="timeline-item__meta">
              <span className="timeline-item__period">{exp.period}</span>
              <span className="text-mono" style={{ color: "var(--ink-muted)" }}>
                {exp.location.toUpperCase()} · {exp.mode.toUpperCase()}
              </span>
              {exp.current ? (
                <span
                  className="badge badge--accent"
                  style={{ width: "fit-content", marginTop: "0.25rem" }}
                >
                  {t.aboutPage.recentRoleBadge}
                </span>
              ) : null}
            </div>

            <div>
              <h3 className="timeline-item__role">{exp.role}</h3>
              <p className="timeline-item__company">{exp.company}</p>
              <ul className="timeline-item__list">
                {exp.achievements.map((item, i) => (
                  <li key={item} className="timeline-item__bullet">
                    <span className="text-mono" style={{ color: "var(--accent-text)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}
