"use client";

import { Blocks, CloudCog, Layers, ShieldCheck } from "lucide-react";
import ScrollReveal from "@/components/atoms/ScrollReveal";
import TiltSurface from "@/components/atoms/TiltSurface";
import { useLanguage } from "@/i18n/LanguageContext";

export default function EngineeringBento() {
  const { t } = useLanguage();
  const c = t.bento.cards;

  return (
    <section className="section" id="capabilities">
      <div className="container">
        <div className="section-header">
          <ScrollReveal className="section-header__titles">
            <span className="eyebrow">
              <span className="eyebrow__index">02</span>
              <span className="eyebrow__divider">{"//"}</span>
              <span>{t.bento.eyebrow}</span>
            </span>
            <h2 className="heading-section">
              {t.bento.headingStart}
              <span className="font-serif-accent text-accent">{t.bento.headingAccent}</span>
              {t.bento.headingEnd}
            </h2>
          </ScrollReveal>
        </div>

        <div className="bento-grid">
          <ScrollReveal className="bento-card--wide">
            <TiltSurface className="bento-card" maxTilt={2.6}>
              <div>
                <div className="bento-card__top">
                  <span className="eyebrow">
                    <span className="eyebrow__index">A.01</span>
                    <span>{c.c1Tag}</span>
                  </span>
                  <Blocks size={18} style={{ color: "var(--accent-text)" }} aria-hidden="true" />
                </div>
                <h3 className="bento-card__title">{c.c1Title}</h3>
                <p className="bento-card__desc">{c.c1Desc}</p>
              </div>

              <div className="bento-diagram tilt-elevated" aria-label={c.c1DiagramAria}>
                <span style={{ color: "var(--ink-muted)" }}>{c.c1DiagramTitle}</span>
                <div className="bento-pipeline">
                  <span className="bento-pipeline__step">{c.c1Steps[0]}</span>
                  <span>→</span>
                  <span className="bento-pipeline__step">{c.c1Steps[1]}</span>
                  <span>→</span>
                  <span className="bento-pipeline__step">{c.c1Steps[2]}</span>
                  <span>→</span>
                  <span className="bento-pipeline__step">{c.c1Steps[3]}</span>
                </div>
              </div>
            </TiltSurface>
          </ScrollReveal>

          <ScrollReveal delay={80} className="bento-card--narrow">
            <TiltSurface className="bento-card" maxTilt={2.8}>
              <div>
                <div className="bento-card__top">
                  <span className="eyebrow">
                    <span className="eyebrow__index">A.02</span>
                    <span>{c.c2Tag}</span>
                  </span>
                  <ShieldCheck
                    size={18}
                    style={{ color: "var(--accent-text)" }}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="bento-card__title">{c.c2Title}</h3>
                <p className="bento-card__desc">{c.c2Desc}</p>
              </div>

              <div className="bento-diagram tilt-elevated">
                <div className="bento-meter">
                  <span>{c.c2M1}</span>
                  <div className="bento-meter__bar">
                    <div className="bento-meter__fill" style={{ width: "98%" }} />
                  </div>
                  <span style={{ color: "var(--ink-primary)" }}>98%</span>
                </div>
                <div className="bento-meter">
                  <span>{c.c2M2}</span>
                  <div className="bento-meter__bar">
                    <div className="bento-meter__fill" style={{ width: "94%" }} />
                  </div>
                  <span style={{ color: "var(--ink-primary)" }}>90+</span>
                </div>
              </div>
            </TiltSurface>
          </ScrollReveal>

          <ScrollReveal delay={120} className="bento-card--narrow">
            <TiltSurface className="bento-card" maxTilt={2.8}>
              <div>
                <div className="bento-card__top">
                  <span className="eyebrow">
                    <span className="eyebrow__index">A.03</span>
                    <span>{c.c3Tag}</span>
                  </span>
                  <Layers size={18} style={{ color: "var(--accent-text)" }} aria-hidden="true" />
                </div>
                <h3 className="bento-card__title">{c.c3Title}</h3>
                <p className="bento-card__desc">{c.c3Desc}</p>
              </div>

              <div className="pills tilt-elevated">
                <span className="pill">React 19</span>
                <span className="pill">Next.js</span>
                <span className="pill">TypeScript</span>
                <span className="pill">Motion</span>
                <span className="pill">WCAG AA</span>
              </div>
            </TiltSurface>
          </ScrollReveal>

          <ScrollReveal delay={160} className="bento-card--wide">
            <TiltSurface className="bento-card" maxTilt={2.6}>
              <div>
                <div className="bento-card__top">
                  <span className="eyebrow">
                    <span className="eyebrow__index">A.04</span>
                    <span>{c.c4Tag}</span>
                  </span>
                  <CloudCog size={18} style={{ color: "var(--accent-text)" }} aria-hidden="true" />
                </div>
                <h3 className="bento-card__title">{c.c4Title}</h3>
                <p className="bento-card__desc">{c.c4Desc}</p>
              </div>

              <div className="bento-diagram tilt-elevated">
                <span style={{ color: "var(--ink-muted)" }}>{c.c4DiagramTitle}</span>
                <div className="bento-pipeline">
                  <span className="bento-pipeline__step">{c.c4Steps[0]}</span>
                  <span>→</span>
                  <span className="bento-pipeline__step">{c.c4Steps[1]}</span>
                  <span>→</span>
                  <span className="bento-pipeline__step">{c.c4Steps[2]}</span>
                  <span>→</span>
                  <span className="bento-pipeline__step">{c.c4Steps[3]}</span>
                </div>
              </div>
            </TiltSurface>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
