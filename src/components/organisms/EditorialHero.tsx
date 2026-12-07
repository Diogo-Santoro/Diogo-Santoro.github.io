"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, ArrowRight, Command } from "lucide-react";
import ScrollReveal from "@/components/atoms/ScrollReveal";
import TiltSurface from "@/components/atoms/TiltSurface";
import { latestReleaseProject, projects } from "@/data/projects";
import { openCommandPalette } from "@/components/organisms/CommandPalette";
import { useLanguage } from "@/i18n/LanguageContext";

export default function EditorialHero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const schematicY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const schematicRotate = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const schematicScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 52]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.978]);
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.45]);

  const latestVersion = latestReleaseProject.release?.version ?? "v1.0";
  const latestCodename = latestReleaseProject.release?.codename ?? latestReleaseProject.category;

  return (
    <section ref={heroRef} className="hero" id="hero">
      <motion.div
        className="hero__schematic"
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? undefined
            : {
                y: schematicY,
                rotate: schematicRotate,
                scale: schematicScale,
              }
        }
      >
        <svg
          viewBox="0 0 600 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <circle
            cx="300"
            cy="300"
            r="260"
            stroke="rgba(244, 243, 239, 0.06)"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle cx="300" cy="300" r="190" stroke="rgba(255, 77, 28, 0.14)" strokeWidth="1" />
          <circle
            cx="300"
            cy="300"
            r="118"
            stroke="rgba(244, 243, 239, 0.08)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
          <line
            x1="300"
            y1="20"
            x2="300"
            y2="580"
            stroke="rgba(244, 243, 239, 0.05)"
            strokeWidth="1"
          />
          <line
            x1="20"
            y1="300"
            x2="580"
            y2="300"
            stroke="rgba(244, 243, 239, 0.05)"
            strokeWidth="1"
          />
          <path
            d="M300 40 L300 62 M300 538 L300 560 M40 300 L62 300 M538 300 L560 300"
            stroke="rgba(255, 77, 28, 0.35)"
            strokeWidth="1.5"
          />
          <circle cx="434" cy="166" r="4" fill="rgba(255, 77, 28, 0.55)" />
          <circle cx="166" cy="434" r="3" fill="rgba(244, 243, 239, 0.28)" />
        </svg>
      </motion.div>

      <motion.div
        className="container"
        style={
          prefersReducedMotion
            ? undefined
            : {
                y: contentY,
                scale: contentScale,
                opacity: contentOpacity,
                transformOrigin: "center top",
              }
        }
      >
        <ScrollReveal>
          <a href="#latest-release" className="hero__release-banner">
            <span className="hero__release-tag">{t.hero.newRelease}</span>
            <span style={{ color: "var(--ink-primary)", fontWeight: 500 }}>
              {latestReleaseProject.title} {latestVersion}
            </span>
            <span aria-hidden="true" style={{ color: "var(--line-strong)" }}>
              /
            </span>
            <span>{latestCodename}</span>
            <ArrowDownRight size={14} style={{ color: "var(--accent-text)" }} aria-hidden="true" />
          </a>
        </ScrollReveal>

        <div className="hero__grid">
          <div>
            <ScrollReveal delay={70}>
              <h1 className="heading-hero hero__title">
                {t.hero.titleStart}
                <span className="font-serif-accent text-accent">{t.hero.titleAccent}</span>
                {t.hero.titleEnd}
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={140}>
              <p className="text-lead hero__subtitle">
                {t.hero.subtitlePrefix}
                <strong style={{ color: "var(--ink-primary)", fontWeight: 500 }}>
                  {t.hero.subtitleHighlight}
                </strong>
                {t.hero.subtitleSuffix}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={210}>
              <div className="hero__ctas">
                <a href="#latest-release" className="btn btn--primary">
                  {t.hero.inspectLatest}
                  <ArrowDownRight size={16} aria-hidden="true" />
                </a>
                <Link href="/projects" className="btn btn--secondary">
                  {`${t.hero.softwareArchive} (${projects.length})`}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <button type="button" onClick={openCommandPalette} className="btn btn--ghost">
                  <Command size={15} aria-hidden="true" />
                  {t.hero.quickJump}
                </button>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={260}>
            <TiltSurface maxTilt={3.5}>
              <aside className="hero__aside" aria-label={t.hero.asideAria}>
                <div className="hero__aside-row tilt-elevated">
                  <span className="hero__aside-label">{t.hero.aside.baseLabel}</span>
                  <span className="hero__aside-val">{t.hero.aside.baseVal}</span>
                </div>
                <div className="hero__aside-row tilt-elevated">
                  <span className="hero__aside-label">{t.hero.aside.authLabel}</span>
                  <span className="hero__aside-val">{t.hero.aside.authVal}</span>
                </div>
                <div className="hero__aside-row tilt-elevated">
                  <span className="hero__aside-label">{t.hero.aside.disciplinesLabel}</span>
                  <span className="hero__aside-val">{t.hero.aside.disciplinesVal}</span>
                </div>
              </aside>
            </TiltSurface>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={320}>
          <div className="hero__ledger">
            <div className="hero__ledger-cell">
              <span className="hero__ledger-key">{t.hero.ledger.cell1Key}</span>
              <span className="hero__ledger-val">{t.hero.ledger.cell1Val}</span>
              <span className="hero__ledger-sub">{t.hero.ledger.cell1Sub}</span>
            </div>
            <div className="hero__ledger-cell">
              <span className="hero__ledger-key">{t.hero.ledger.cell2Key}</span>
              <span className="hero__ledger-val">{t.hero.ledger.cell2Val}</span>
              <span className="hero__ledger-sub">{t.hero.ledger.cell2Sub}</span>
            </div>
            <div className="hero__ledger-cell">
              <span className="hero__ledger-key">{t.hero.ledger.cell3Key}</span>
              <span className="hero__ledger-val">
                {`${projects.length} ${t.hero.ledger.cell3ValSuffix}`}
              </span>
              <span className="hero__ledger-sub">{t.hero.ledger.cell3Sub}</span>
            </div>
            <div className="hero__ledger-cell">
              <span className="hero__ledger-key">{t.hero.ledger.cell4Key}</span>
              <span className="hero__ledger-val">{t.hero.ledger.cell4Val}</span>
              <span className="hero__ledger-sub">{t.hero.ledger.cell4Sub}</span>
            </div>
          </div>
        </ScrollReveal>
      </motion.div>
    </section>
  );
}
