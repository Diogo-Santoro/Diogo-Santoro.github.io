"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  FolderGit2,
  Languages,
  Rocket,
  Search,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedProjects } from "@/i18n/data-translations";
import { LOCALE_LABELS, SUPPORTED_LOCALES } from "@/i18n/types";

interface CommandItem {
  id: string;
  group: "Latest Releases" | "Navigation" | "Project Archive" | "Dispatches" | "Language";
  title: string;
  meta: string;
  badge?: string;
  keywords: string;
  action: () => void;
}

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  }
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { locale, setLocale, t } = useLanguage();

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        closePalette();
      }
    }

    function onCustomOpen() {
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, [open, closePalette]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.documentElement.dataset.modalOpen = "true";
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      document.body.style.overflow = "";
      delete document.documentElement.dataset.modalOpen;
    }
    return () => {
      document.body.style.overflow = "";
      delete document.documentElement.dataset.modalOpen;
    };
  }, [open]);

  const items: CommandItem[] = useMemo(() => {
    const localizedProjects = getLocalizedProjects(locale);

    const releaseItems: CommandItem[] = localizedProjects
      .filter((p) => Boolean(p.release))
      .map((p) => ({
        id: `rel-${p.slug}`,
        group: "Latest Releases",
        title: p.title,
        meta: p.release?.codename ?? p.category,
        badge: p.isLatestRelease
          ? `${t.common.latestTag} ${p.release?.version}`
          : p.release?.version,
        keywords: `${p.title} ${p.category} ${p.techStack.join(" ")} release ${p.release?.codename ?? ""}`,
        action: () => {
          closePalette();
          router.push(`/projects/${p.slug}`);
        },
      }));

    const navItems: CommandItem[] = [
      {
        id: "nav-home",
        group: "Navigation",
        title: t.commandPalette.navItems.home,
        meta: "/",
        keywords: "home overview hero launchpad inicio",
        action: () => {
          closePalette();
          router.push("/");
        },
      },
      {
        id: "nav-projects",
        group: "Navigation",
        title: t.commandPalette.navItems.projects,
        meta: "/projects",
        keywords: "projects archive work portfolio code projetos proyectos",
        action: () => {
          closePalette();
          router.push("/projects");
        },
      },
      {
        id: "nav-about",
        group: "Navigation",
        title: t.commandPalette.navItems.about,
        meta: "/about",
        keywords: "about experience john deere isbet skills resume bio sobre",
        action: () => {
          closePalette();
          router.push("/about");
        },
      },
      {
        id: "nav-contact",
        group: "Navigation",
        title: t.commandPalette.navItems.contact,
        meta: "/contact",
        keywords: "contact email hire schedule vigo spain contato contacto",
        action: () => {
          closePalette();
          router.push("/contact");
        },
      },
    ];

    const languageItems: CommandItem[] = SUPPORTED_LOCALES.map((code) => ({
      id: `lang-${code}`,
      group: "Language",
      title: `${LOCALE_LABELS[code].code} — ${LOCALE_LABELS[code].name}`,
      meta: locale === code ? "ACTIVE" : code.toUpperCase(),
      badge: locale === code ? "✓" : undefined,
      keywords: `language idioma ${code} ${LOCALE_LABELS[code].name} english portuguese spanish português español`,
      action: () => {
        setLocale(code);
        closePalette();
      },
    }));

    const archiveItems: CommandItem[] = localizedProjects
      .filter((p) => !p.release)
      .map((p) => ({
        id: `proj-${p.slug}`,
        group: "Project Archive",
        title: p.title,
        meta: `${t.projectsPage.categories[p.category]} · ${p.year}`,
        keywords: `${p.title} ${p.category} ${p.techStack.join(" ")} ${p.description}`,
        action: () => {
          closePalette();
          router.push(`/projects/${p.slug}`);
        },
      }));

    const dispatchItems: CommandItem[] = [
      {
        id: "act-email",
        group: "Dispatches",
        title: copiedEmail
          ? `${t.commandPalette.actions.emailCopiedPrefix} diogo.santoro05@gmail.com`
          : t.commandPalette.actions.copyEmail,
        meta: "diogo.santoro05@gmail.com",
        keywords: "copy email mail contact copiar correo",
        action: async () => {
          try {
            await navigator.clipboard.writeText("diogo.santoro05@gmail.com");
          } catch {
            // fallback ignored if unavailable
          }
          setCopiedEmail(true);
          window.setTimeout(() => {
            setCopiedEmail(false);
            closePalette();
          }, 700);
        },
      },
      {
        id: "act-github",
        group: "Dispatches",
        title: t.commandPalette.actions.openGithub,
        meta: "github.com/Diogo-Santoro",
        keywords: "github source repos open source",
        action: () => {
          closePalette();
          window.open("https://github.com/Diogo-Santoro", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        group: "Dispatches",
        title: t.commandPalette.actions.openLinkedin,
        meta: "linkedin.com/in/diogo-santoro",
        keywords: "linkedin network career",
        action: () => {
          closePalette();
          window.open("https://linkedin.com/in/diogo-santoro", "_blank", "noopener,noreferrer");
        },
      },
    ];

    return [...releaseItems, ...navItems, ...languageItems, ...dispatchItems, ...archiveItems];
  }, [closePalette, copiedEmail, locale, router, setLocale, t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const clampedActive = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const grouped = useMemo(() => {
    const groupOrder: { key: CommandItem["group"]; label: string }[] = [
      { key: "Latest Releases", label: t.commandPalette.groups.releases },
      { key: "Navigation", label: t.commandPalette.groups.navigation },
      { key: "Language", label: t.commandPalette.groups.language },
      { key: "Dispatches", label: t.commandPalette.groups.dispatches },
      { key: "Project Archive", label: t.commandPalette.groups.archive },
    ];
    return groupOrder
      .map((g) => ({
        name: g.label,
        entries: filtered.filter((i) => i.group === g.key),
      }))
      .filter((g) => g.entries.length > 0);
  }, [filtered, t]);

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === "Enter" && filtered[clampedActive]) {
      e.preventDefault();
      filtered[clampedActive].action();
    }
  }

  function renderIcon(item: CommandItem) {
    if (item.id === "act-email") {
      return copiedEmail ? <Check size={15} /> : <Copy size={15} />;
    }
    if (item.group === "Latest Releases") return <Rocket size={15} />;
    if (item.group === "Navigation") return <Compass size={15} />;
    if (item.group === "Language") return <Languages size={15} />;
    if (item.group === "Dispatches") return <ArrowUpRight size={15} />;
    return <FolderGit2 size={15} />;
  }

  let runningFlatIndex = -1;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="cmd-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={closePalette}
          role="dialog"
          aria-modal="true"
          aria-label={t.commandPalette.dialogAria}
        >
          <motion.div
            className="cmd-dialog"
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-dialog__search">
              <Search
                size={16}
                style={{ color: "var(--accent-text)", flexShrink: 0 }}
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder={t.commandPalette.searchPlaceholder}
                aria-label={t.commandPalette.searchAria}
                className="cmd-dialog__input"
              />
              <button
                type="button"
                onClick={closePalette}
                className="cmd-dialog__close"
                aria-label={t.commandPalette.closeAria}
              >
                ESC
              </button>
            </div>

            <div className="cmd-dialog__body">
              {grouped.length === 0 ? (
                <div
                  style={{
                    padding: "2rem 1rem",
                    textAlign: "center",
                    color: "var(--ink-muted)",
                    fontSize: "var(--text-sm)",
                  }}
                >
                  {t.commandPalette.emptyStatePrefix} &ldquo;{query}&rdquo;.
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.name} className="cmd-group">
                    <div className="cmd-group__title">{group.name}</div>
                    {group.entries.map((item) => {
                      runningFlatIndex += 1;
                      const itemIndex = runningFlatIndex;
                      const isItemActive = itemIndex === clampedActive;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={item.action}
                          onMouseEnter={() => setActiveIndex(itemIndex)}
                          className={`cmd-item ${isItemActive ? "cmd-item--active" : ""}`}
                        >
                          <span className="cmd-item__left">
                            <span
                              style={{
                                color: isItemActive ? "var(--accent-text)" : "var(--ink-muted)",
                                display: "inline-flex",
                                flexShrink: 0,
                              }}
                              aria-hidden="true"
                            >
                              {renderIcon(item)}
                            </span>
                            <span className="cmd-item__title">{item.title}</span>
                            {item.badge ? (
                              <span className="cmd-item__badge">{item.badge}</span>
                            ) : null}
                          </span>
                          <span className="cmd-item__meta">{item.meta}</span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="cmd-dialog__footer">
              <span>{t.commandPalette.footerHint}</span>
              <span>{t.commandPalette.footerBrand}</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
