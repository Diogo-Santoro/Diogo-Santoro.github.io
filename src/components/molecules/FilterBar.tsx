"use client";

import { motion } from "motion/react";
import { LayoutGrid, List, Search, X } from "lucide-react";
import type { ProjectCategory } from "@/data/projects";
import { useLanguage } from "@/i18n/LanguageContext";

export type FilterOption = "All" | ProjectCategory;
export type ViewMode = "grid" | "ledger";

interface FilterBarProps {
  filters: FilterOption[];
  counts: Record<FilterOption, number>;
  activeFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export default function FilterBar({
  filters,
  counts,
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
}: FilterBarProps) {
  const { t } = useLanguage();

  return (
    <div className="archive-toolbar">
      <div className="filter-tabs" role="group" aria-label={t.projectsPage.filterGroupAria}>
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => onFilterChange(filter)}
              className={`filter-tab ${isActive ? "filter-tab--active" : ""}`}
              aria-pressed={isActive}
            >
              {isActive ? (
                <motion.span
                  layoutId="project-filter-active"
                  className="filter-tab__pill"
                  transition={{ type: "spring", stiffness: 450, damping: 34 }}
                />
              ) : null}
              <span>{t.projectsPage.categories[filter]}</span>
              <span className="filter-tab__count">{counts[filter]}</span>
            </button>
          );
        })}
      </div>

      <div className="archive-controls">
        <div className="archive-search">
          <Search size={14} style={{ color: "var(--ink-muted)" }} aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.projectsPage.searchPlaceholder}
            aria-label={t.projectsPage.searchAria}
            className="archive-search__input"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label={t.projectsPage.clearSearchAria}
              style={{ color: "var(--ink-muted)", display: "inline-flex" }}
            >
              <X size={14} />
            </button>
          ) : null}
        </div>

        <div className="view-toggle" role="group" aria-label={t.projectsPage.viewLayoutAria}>
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            className={`view-toggle__btn ${viewMode === "grid" ? "view-toggle__btn--active" : ""}`}
            aria-label={t.projectsPage.gridViewAria}
            aria-pressed={viewMode === "grid"}
          >
            <LayoutGrid size={15} />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("ledger")}
            className={`view-toggle__btn ${viewMode === "ledger" ? "view-toggle__btn--active" : ""}`}
            aria-label={t.projectsPage.ledgerViewAria}
            aria-pressed={viewMode === "ledger"}
          >
            <List size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
