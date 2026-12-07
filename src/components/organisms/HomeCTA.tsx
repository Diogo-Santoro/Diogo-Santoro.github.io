"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/atoms/ScrollReveal";
import CopyButton from "@/components/atoms/CopyButton";
import { useLanguage } from "@/i18n/LanguageContext";

export default function HomeCTA() {
  const { t } = useLanguage();

  return (
    <section className="section" id="home-cta" style={{ borderBottom: "none" }}>
      <div className="container">
        <ScrollReveal>
          <div className="machined-frame cta-band">
            <span className="eyebrow">
              <span className="eyebrow__index">04</span>
              <span className="eyebrow__divider">{"//"}</span>
              <span>{t.homeCta.eyebrow}</span>
            </span>

            <h2 className="heading-section" style={{ maxWidth: "24ch" }}>
              {t.homeCta.headingStart}
              <span className="font-serif-accent text-accent">{t.homeCta.headingAccent}</span>
              {t.homeCta.headingEnd}
            </h2>

            <p className="text-body" style={{ maxWidth: "60ch" }}>
              {t.homeCta.description}
            </p>

            <div className="cta-band__actions">
              <Link href="/contact" className="btn btn--primary">
                {t.homeCta.scheduleChat}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <CopyButton
                textToCopy="diogo.santoro05@gmail.com"
                label="email address"
                displayText="diogo.santoro05@gmail.com"
                copiedText={t.homeCta.emailCopied}
                className="btn btn--secondary"
              />
            </div>

            <p className="text-mono" style={{ color: "var(--ink-muted)" }}>
              {t.homeCta.metaLine}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
