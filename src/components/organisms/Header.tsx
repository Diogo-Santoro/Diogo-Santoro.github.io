"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import LiveClock from "@/components/atoms/LiveClock";
import LanguageSwitcher from "@/components/atoms/LanguageSwitcher";
import { openCommandPalette } from "@/components/organisms/CommandPalette";
import { latestReleaseProject } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  const navLinks = [
    { href: "/", label: t.header.nav.home, index: "01" },
    { href: "/projects", label: t.header.nav.projects, index: "02" },
    { href: "/about", label: t.header.nav.about, index: "03" },
    { href: "/contact", label: t.header.nav.contact, index: "04" },
  ];

  useEffect(() => {
    let ticking = false;
    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 24);
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    }

    if (mobileOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <>
      <header className={`header ${scrolled ? "header--scrolled" : ""}`} id="site-header">
        <div className="container header__inner">
          <Link
            href="/"
            className="header__brand"
            aria-label={t.header.homeAria}
            onClick={() => setMobileOpen(false)}
          >
            <span className="header__monogram" aria-hidden="true">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M5 7L2 12L5 17" stroke="#F4F3EF" strokeWidth="2" strokeLinecap="square" />
                <path
                  d="M19 7L22 12L19 17"
                  stroke="#F4F3EF"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <path
                  d="M14.5 5L9.5 19"
                  stroke="#FF4D1C"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                />
              </svg>
            </span>
            <span className="header__brand-meta">
              <span className="header__brand-name">Diogo Santoro</span>
              <span className="header__brand-role">{t.header.roleSubtitle}</span>
            </span>
          </Link>

          <nav className="header__nav" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`header__link ${active ? "header__link--active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {active ? (
                    <motion.span
                      layoutId="header-nav-pill"
                      className="header__link-pill"
                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    />
                  ) : null}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="header__tools">
            <LiveClock />

            <LanguageSwitcher instanceId="header" />

            <button
              type="button"
              onClick={openCommandPalette}
              className="cmd-trigger"
              aria-label={t.header.openCommandPalette}
            >
              <Command size={13} aria-hidden="true" />
              <span className="cmd-trigger__label">{t.header.indexLabel}</span>
              <kbd className="cmd-trigger__kbd">⌘K</kbd>
            </button>

            <button
              type="button"
              className="header__menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.header.closeMenu : t.header.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              id="mobile-menu-toggle"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-menu"
            className="mobile-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-drawer__list">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`mobile-drawer__link ${active ? "mobile-drawer__link--active" : ""}`}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                  >
                    <span>
                      <span className="mobile-drawer__index">{link.index}</span>
                      {link.label}
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                );
              })}
            </div>

            <div className="mobile-drawer__footer">
              <LanguageSwitcher instanceId="drawer" showFullNames />

              <Link
                href={`/projects/${latestReleaseProject.slug}`}
                onClick={() => setMobileOpen(false)}
                className="hero__release-banner"
                style={{
                  marginBottom: 0,
                  width: "100%",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <span className="hero__release-tag">{t.common.latestTag}</span>
                  <span>
                    {latestReleaseProject.title} {latestReleaseProject.release?.version}
                  </span>
                </span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <p className="text-mono" style={{ color: "var(--ink-muted)" }}>
                {t.header.drawerLocation}
              </p>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}
