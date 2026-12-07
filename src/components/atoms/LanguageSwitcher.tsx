"use client";

import { motion } from "motion/react";
import { useLanguage } from "@/i18n/LanguageContext";
import { LOCALE_LABELS, SUPPORTED_LOCALES } from "@/i18n/types";

interface LanguageSwitcherProps {
  instanceId: string;
  showFullNames?: boolean;
}

export default function LanguageSwitcher({
  instanceId,
  showFullNames = false,
}: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      className={`lang-switcher ${showFullNames ? "lang-switcher--full" : ""}`}
      role="group"
      aria-label={t.header.languageGroupAria}
    >
      {SUPPORTED_LOCALES.map((code) => {
        const isActive = locale === code;
        const meta = LOCALE_LABELS[code];
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            className={`lang-switcher__btn ${isActive ? "lang-switcher__btn--active" : ""}`}
            aria-pressed={isActive}
            aria-label={t.header.switchLanguageAria[code]}
          >
            {isActive ? (
              <motion.span
                layoutId={`lang-pill-${instanceId}`}
                className="lang-switcher__pill"
                transition={{ type: "spring", stiffness: 460, damping: 34 }}
              />
            ) : null}
            <span>{showFullNames ? `${meta.code} · ${meta.name}` : meta.code}</span>
          </button>
        );
      })}
    </div>
  );
}
