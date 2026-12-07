"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { sanitizeUrl, isExternalUrl } from "@/utils/security";
import { useLanguage } from "@/i18n/LanguageContext";

interface MagneticButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  strength?: number;
}

export default function MagneticButton({
  href,
  children,
  className = "btn btn--secondary",
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();
  const safeHref = sanitizeUrl(href);
  const external = isExternalUrl(safeHref);

  return (
    <motion.a
      href={safeHref}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
    >
      {children}
      {external ? <span className="sr-only">{t.common.opensInNewTab}</span> : null}
    </motion.a>
  );
}
