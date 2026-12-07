"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function NotFoundContent() {
  const { t } = useLanguage();

  return (
    <div className="section section--first" style={{ borderBottom: "none" }}>
      <div className="container container--narrow">
        <div className="machined-frame cta-band">
          <span className="eyebrow">
            <span className="eyebrow__index">404</span>
            <span className="eyebrow__divider">{"//"}</span>
            <span>{t.notFound.routeNotFound}</span>
          </span>

          <h1 className="heading-page">
            {t.notFound.headingStart}
            <span className="font-serif-accent text-accent">{t.notFound.headingAccent}</span>
            {t.notFound.headingEnd}
          </h1>

          <p className="text-body" style={{ maxWidth: "50ch" }}>
            {t.notFound.description}
          </p>

          <div className="cta-band__actions">
            <Link href="/" className="btn btn--primary">
              <ArrowLeft size={15} aria-hidden="true" />
              {t.notFound.returnHome}
            </Link>
            <Link href="/projects" className="btn btn--secondary">
              {t.notFound.browseArchive}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
