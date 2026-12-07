"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { latestReleaseProject } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Footer() {
  const year = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <p className="footer__brand-title">Diogo Santoro</p>
            <p className="footer__tagline">{t.footer.tagline}</p>
            <p className="footer__coords">{t.footer.coords}</p>
          </div>

          <div>
            <p className="footer__col-title">{t.footer.directoryTitle}</p>
            <div className="footer__list">
              <Link href="/" className="footer__link">
                {t.footer.directory.home}
              </Link>
              <Link href="/projects" className="footer__link">
                {t.footer.directory.archive}
              </Link>
              <Link href={`/projects/${latestReleaseProject.slug}`} className="footer__link">
                {t.footer.directory.latestPrefix} {latestReleaseProject.title}{" "}
                {latestReleaseProject.release?.version}
              </Link>
              <Link href="/about" className="footer__link">
                {t.footer.directory.about}
              </Link>
              <Link href="/contact" className="footer__link">
                {t.footer.directory.contact}
              </Link>
            </div>
          </div>

          <div>
            <p className="footer__col-title">{t.footer.dispatchesTitle}</p>
            <div className="footer__list">
              <a
                href="https://github.com/Diogo-Santoro"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__link"
              >
                GitHub <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">{t.common.opensInNewTab}</span>
              </a>
              <a
                href="https://linkedin.com/in/diogo-santoro"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__link"
              >
                LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">{t.common.opensInNewTab}</span>
              </a>
              <a href="mailto:diogo.santoro05@gmail.com" className="footer__link">
                diogo.santoro05@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {t.footer.copyright}
          </span>
          <span>{t.footer.statusLine}</span>
        </div>
      </div>
    </footer>
  );
}
