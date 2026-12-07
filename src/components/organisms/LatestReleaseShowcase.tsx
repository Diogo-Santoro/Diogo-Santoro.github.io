"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, ArrowUpRight, Code2, FileText, Network } from "lucide-react";
import ArchitectureBlueprint from "@/components/molecules/ArchitectureBlueprint";
import CopyButton from "@/components/atoms/CopyButton";
import ScrollReveal from "@/components/atoms/ScrollReveal";
import { sanitizeUrl, isExternalUrl } from "@/utils/security";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedProjects } from "@/i18n/data-translations";

type InspectorTab = "architecture" | "code" | "notes";

export default function LatestReleaseShowcase() {
  const { locale, t } = useLanguage();
  const flagshipReleases = getLocalizedProjects(locale).filter((p) => Boolean(p.release));

  const [selectedSlug, setSelectedSlug] = useState(flagshipReleases[0]?.slug ?? "");
  const [activeTab, setActiveTab] = useState<InspectorTab>("architecture");
  const consoleRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: consoleRef,
    offset: ["start 0.94", "start 0.38"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
  });

  const consoleRotateX = useTransform(smoothProgress, [0, 1], [5, 0]);
  const consoleScale = useTransform(smoothProgress, [0, 1], [0.968, 1]);
  const consoleY = useTransform(smoothProgress, [0, 1], [26, 0]);

  const activeProject =
    flagshipReleases.find((p) => p.slug === selectedSlug) ?? flagshipReleases[0];

  if (!activeProject || !activeProject.release) return null;

  const { release } = activeProject;
  const safeRepoUrl = sanitizeUrl(activeProject.githubUrl);
  const isExternalRepo = isExternalUrl(safeRepoUrl);

  const tabs: { id: InspectorTab; label: string; icon: typeof Network }[] = [
    {
      id: "architecture",
      label: t.releaseShowcase.tabs.architecture,
      icon: Network,
    },
    { id: "code", label: t.releaseShowcase.tabs.code, icon: Code2 },
    { id: "notes", label: t.releaseShowcase.tabs.notes, icon: FileText },
  ];

  return (
    <section className="section" id="latest-release" aria-labelledby="latest-release-heading">
      <div className="container">
        <div className="section-header">
          <ScrollReveal className="section-header__titles">
            <span className="eyebrow">
              <span className="eyebrow__index">01</span>
              <span className="eyebrow__divider">{"//"}</span>
              <span>{t.releaseShowcase.eyebrow}</span>
            </span>
            <h2 className="heading-section" id="latest-release-heading">
              {t.releaseShowcase.headingStart}
              <span className="font-serif-accent text-accent">
                {t.releaseShowcase.headingAccent}
              </span>
              {t.releaseShowcase.headingEnd}
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div
              className="release-switcher"
              role="group"
              aria-label={t.releaseShowcase.switcherAria}
            >
              {flagshipReleases.map((proj) => {
                const isSelected = proj.slug === activeProject.slug;
                return (
                  <button
                    key={proj.slug}
                    type="button"
                    onClick={() => setSelectedSlug(proj.slug)}
                    className={`release-switcher__btn ${isSelected ? "release-switcher__btn--active" : ""}`}
                    aria-pressed={isSelected}
                  >
                    <span>{proj.title}</span>
                    <span style={{ color: "var(--ink-muted)" }}>{proj.release?.version}</span>
                    {proj.isLatestRelease ? (
                      <span className="release-switcher__latest-dot">{t.common.newTag}</span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        <div ref={consoleRef} className="release-console-perspective">
          <motion.div
            className="machined-frame release-console"
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateX: consoleRotateX,
                    scale: consoleScale,
                    y: consoleY,
                    transformOrigin: "center top",
                  }
            }
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`meta-${activeProject.slug}-${locale}`}
                className="release-console__meta-col"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div>
                  <div className="release-console__top-tags">
                    <span className="badge badge--accent">
                      {`${t.releaseShowcase.releasePrefix} ${release.version}`}
                    </span>
                    <span className="badge badge--live">
                      {t.releaseShowcase.statusLabels[release.status]}
                    </span>
                    <span className="badge">{release.releasedAt}</span>
                  </div>

                  <h3 className="release-console__title">{activeProject.title}</h3>
                  <p className="release-console__codename">
                    {`${t.releaseShowcase.codenamePrefix} ${release.codename.toUpperCase()} · ${t.projectsPage.categories[activeProject.category].toUpperCase()}`}
                  </p>
                  <p className="release-console__headline">{release.headline}</p>

                  <div className="release-metrics">
                    {release.metrics.map((metric) => (
                      <div key={metric.label} className="release-metrics__cell">
                        <span className="release-metrics__val">{metric.value}</span>
                        <span className="release-metrics__label">{metric.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pills">
                    {activeProject.techStack.map((tech) => (
                      <span key={tech} className="pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="release-console__actions">
                  <Link href={`/projects/${activeProject.slug}`} className="btn btn--primary">
                    {t.releaseShowcase.openDossier}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <a
                    href={safeRepoUrl}
                    target={isExternalRepo ? "_blank" : undefined}
                    rel={isExternalRepo ? "noopener noreferrer" : undefined}
                    className="btn btn--secondary"
                  >
                    {t.releaseShowcase.sourceRepo}
                    <ArrowUpRight size={15} aria-hidden="true" />
                    {isExternalRepo ? (
                      <span className="sr-only">{t.common.opensInNewTab}</span>
                    ) : null}
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="release-console__inspector">
              <div
                className="inspector-tabs"
                role="tablist"
                aria-label={t.releaseShowcase.tabsAria}
              >
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isTabActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isTabActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`inspector-tab ${isTabActive ? "inspector-tab--active" : ""}`}
                    >
                      {isTabActive ? (
                        <motion.span
                          layoutId="release-inspector-tab"
                          className="inspector-tab__bg"
                          transition={{
                            type: "spring",
                            stiffness: 450,
                            damping: 34,
                          }}
                        />
                      ) : null}
                      <Icon size={14} aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="inspector-panel">
                <AnimatePresence mode="wait">
                  {activeTab === "architecture" ? (
                    <motion.div
                      key={`${activeProject.slug}-arch-${locale}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                    >
                      <p
                        className="text-mono"
                        style={{
                          color: "var(--ink-muted)",
                          marginBottom: "0.85rem",
                        }}
                      >
                        {t.releaseShowcase.pipelineHint}
                      </p>
                      <ArchitectureBlueprint
                        nodes={release.architecture}
                        releaseKey={activeProject.slug}
                      />
                    </motion.div>
                  ) : null}

                  {activeTab === "code" ? (
                    <motion.div
                      key={`${activeProject.slug}-code`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                    >
                      <div className="code-window">
                        <div className="code-window__bar">
                          <span>{release.codePreview.filename}</span>
                          <CopyButton
                            textToCopy={release.codePreview.snippet}
                            label={t.releaseShowcase.copySnippetAria}
                            displayText={t.common.copy}
                            copiedText={t.common.copied}
                            className="cmd-dialog__close"
                          />
                        </div>
                        <pre className="code-window__pre">
                          <code>{release.codePreview.snippet}</code>
                        </pre>
                      </div>
                    </motion.div>
                  ) : null}

                  {activeTab === "notes" ? (
                    <motion.div
                      key={`${activeProject.slug}-notes-${locale}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                    >
                      <p
                        className="text-mono"
                        style={{
                          color: "var(--ink-muted)",
                          marginBottom: "0.85rem",
                        }}
                      >
                        {`${t.releaseShowcase.changelogHeader} ${release.version}`}
                      </p>
                      <div className="release-notes-list">
                        {activeProject.highlights.map((item, idx) => (
                          <div key={item} className="release-notes-item">
                            <span className="release-notes-item__idx">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
