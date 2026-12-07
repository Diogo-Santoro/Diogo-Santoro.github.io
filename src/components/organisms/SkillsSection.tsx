"use client";

import ScrollReveal from "@/components/atoms/ScrollReveal";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedSkills } from "@/i18n/data-translations";

export default function SkillsSection() {
  const { locale, t } = useLanguage();
  const { skills: localizedSkills, languages: localizedLanguages } = getLocalizedSkills(locale);

  return (
    <div className="skill-matrix">
      {localizedSkills.map((group, idx) => (
        <ScrollReveal key={group.category} delay={idx * 60}>
          <div className="skill-group">
            <h3 className="skill-group__title">{`0${idx + 1} // ${group.category}`}</h3>
            <div className="pills">
              {group.items.map((item) => (
                <span key={item} className="pill">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      ))}

      <ScrollReveal delay={localizedSkills.length * 60}>
        <div className="skill-group">
          <h3 className="skill-group__title">
            {`0${localizedSkills.length + 1} // ${t.aboutPage.spokenLanguagesTitle}`}
          </h3>
          <div className="pills">
            {localizedLanguages.map((lang) => (
              <span key={lang.name} className="pill">
                {lang.name} — {lang.level}
              </span>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
