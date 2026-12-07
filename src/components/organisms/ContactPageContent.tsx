"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import ScrollReveal from "@/components/atoms/ScrollReveal";
import CopyButton from "@/components/atoms/CopyButton";
import LiveClock from "@/components/atoms/LiveClock";
import { sanitizeUrl, isExternalUrl } from "@/utils/security";
import { useLanguage } from "@/i18n/LanguageContext";

const EXTERNAL_CHANNELS = [
  {
    label: "LinkedIn",
    value: "linkedin.com/in/diogo-santoro",
    href: "https://linkedin.com/in/diogo-santoro",
  },
  {
    label: "GitHub",
    value: "github.com/Diogo-Santoro",
    href: "https://github.com/Diogo-Santoro",
  },
];

export default function ContactPageContent() {
  const { t } = useLanguage();

  return (
    <div className="section section--first" style={{ borderBottom: "none" }}>
      <div className="container container--narrow">
        <ScrollReveal>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "var(--space-md)",
              marginBottom: "var(--space-md)",
            }}
          >
            <span className="eyebrow">
              <span className="eyebrow__index">01</span>
              <span className="eyebrow__divider">{"//"}</span>
              <span>{t.contactPage.eyebrow}</span>
            </span>
            <LiveClock />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={70}>
          <h1 className="heading-page" style={{ marginBottom: "var(--space-lg)" }}>
            {t.contactPage.headingStart}
            <span className="font-serif-accent text-accent">{t.contactPage.headingAccent}</span>
            {t.contactPage.headingEnd}
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={130}>
          <p className="text-lead" style={{ marginBottom: "var(--space-2xl)", maxWidth: "56ch" }}>
            {t.contactPage.lead}
          </p>
        </ScrollReveal>

        <div className="contact-ledger">
          <ScrollReveal delay={180}>
            <div className="contact-row" id="contact-email">
              <div className="contact-row__left">
                <span className="contact-row__label">{t.contactPage.primaryEmail}</span>
                <a href="mailto:diogo.santoro05@gmail.com" className="contact-row__value">
                  diogo.santoro05@gmail.com
                </a>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                <a href="mailto:diogo.santoro05@gmail.com" className="btn btn--primary">
                  <Mail size={15} aria-hidden="true" />
                  {t.contactPage.compose}
                </a>
                <CopyButton
                  textToCopy="diogo.santoro05@gmail.com"
                  label="Email"
                  displayText={t.common.copy}
                  copiedText={t.common.copied}
                  className="btn btn--secondary"
                />
              </div>
            </div>
          </ScrollReveal>

          {EXTERNAL_CHANNELS.map((link, i) => {
            const safeHref = sanitizeUrl(link.href);
            const isExternal = isExternalUrl(safeHref);

            return (
              <ScrollReveal key={link.label} delay={230 + i * 60}>
                <a
                  href={safeHref}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="contact-row"
                  id={`contact-${link.label.toLowerCase()}`}
                >
                  <div className="contact-row__left">
                    <span className="contact-row__label">{link.label}</span>
                    <span className="contact-row__value">{link.value}</span>
                  </div>
                  <span className="work-row__arrow" aria-hidden="true">
                    <ArrowUpRight size={16} />
                  </span>
                  {isExternal ? <span className="sr-only">{t.common.opensInNewTab}</span> : null}
                </a>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={380}>
          <div
            className="release-metrics"
            style={{ marginTop: "var(--space-3xl)", marginBottom: 0 }}
          >
            <div className="release-metrics__cell">
              <span className="release-metrics__label">{t.contactPage.specs.locationLabel}</span>
              <span
                style={{
                  fontSize: "var(--text-base)",
                  fontWeight: 500,
                  color: "var(--ink-primary)",
                }}
              >
                {t.contactPage.specs.locationVal}
              </span>
            </div>
            <div className="release-metrics__cell">
              <span className="release-metrics__label">{t.contactPage.specs.legalLabel}</span>
              <span
                style={{
                  fontSize: "var(--text-base)",
                  fontWeight: 500,
                  color: "var(--ink-primary)",
                }}
              >
                {t.contactPage.specs.legalVal}
              </span>
            </div>
            <div className="release-metrics__cell">
              <span className="release-metrics__label">{t.contactPage.specs.languagesLabel}</span>
              <span
                style={{
                  fontSize: "var(--text-base)",
                  fontWeight: 500,
                  color: "var(--ink-primary)",
                }}
              >
                {t.contactPage.specs.languagesVal}
              </span>
            </div>
            <div className="release-metrics__cell">
              <span className="release-metrics__label">{t.contactPage.specs.responseLabel}</span>
              <span
                style={{
                  fontSize: "var(--text-base)",
                  fontWeight: 500,
                  color: "var(--ink-primary)",
                }}
              >
                {t.contactPage.specs.responseVal}
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
