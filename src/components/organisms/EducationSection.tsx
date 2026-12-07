"use client";

import ScrollReveal from "@/components/atoms/ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedEducation } from "@/i18n/data-translations";

export default function EducationSection() {
  const { locale } = useLanguage();
  const localizedEducation = getLocalizedEducation(locale);

  return (
    <div className="timeline">
      {localizedEducation.map((edu, idx) => (
        <ScrollReveal key={`${edu.institution}-${edu.degree}`} delay={idx * 80}>
          <article className="timeline-item">
            <div className="timeline-item__meta">
              <span className="timeline-item__period">{edu.period}</span>
              <span className="text-mono" style={{ color: "var(--ink-muted)" }}>
                {edu.location.toUpperCase()}
              </span>
            </div>
            <div>
              <h3 className="timeline-item__role">{edu.degree}</h3>
              <p className="timeline-item__company" style={{ marginBottom: 0 }}>
                {edu.institution}
                {edu.status ? ` — ${edu.status}` : ""}
              </p>
            </div>
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}
