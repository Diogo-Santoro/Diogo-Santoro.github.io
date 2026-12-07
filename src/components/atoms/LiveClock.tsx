"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

function formatVigoTime(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "--:--";
  }
}

export default function LiveClock() {
  const [time, setTime] = useState<string | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const update = () => setTime(formatVigoTime());
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="live-clock" aria-label={t.header.clockAria}>
      <span className="live-clock__dot" aria-hidden="true" />
      <span>
        {t.header.clockPrefix} · {time ?? "CET"}
      </span>
    </div>
  );
}
