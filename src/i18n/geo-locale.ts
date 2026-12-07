import type { Locale } from "@/i18n/types";

const SPANISH_TIMEZONES = new Set([
  // Spain
  "Europe/Madrid",
  "Atlantic/Canary",
  "Africa/Ceuta",
  // Mexico
  "America/Mexico_City",
  "America/Cancun",
  "America/Merida",
  "America/Monterrey",
  "America/Matamoros",
  "America/Chihuahua",
  "America/Ciudad_Juarez",
  "America/Ojinaga",
  "America/Mazatlan",
  "America/Bahia_Banderas",
  "America/Hermosillo",
  "America/Tijuana",
  "America/Ensenada",
  "America/Santa_Isabel",
  "Mexico/General",
  "Mexico/BajaNorte",
  "Mexico/BajaSur",
  // Argentina legacy aliases (modern America/Argentina/* handled via prefix)
  "America/Buenos_Aires",
  "America/Cordoba",
  "America/Catamarca",
  "America/Jujuy",
  "America/Mendoza",
  "America/Rosario",
  // Colombia, Chile, Peru, Venezuela, Ecuador, Bolivia, Paraguay, Uruguay
  "America/Bogota",
  "America/Santiago",
  "America/Punta_Arenas",
  "America/Coyhaique",
  "Pacific/Easter",
  "Chile/Continental",
  "Chile/EasterIsland",
  "America/Lima",
  "America/Caracas",
  "America/Guayaquil",
  "Pacific/Galapagos",
  "America/La_Paz",
  "America/Asuncion",
  "America/Montevideo",
  // Central America, Caribbean & Equatorial Guinea
  "America/Costa_Rica",
  "America/Panama",
  "America/Santo_Domingo",
  "America/Puerto_Rico",
  "America/Guatemala",
  "America/Tegucigalpa",
  "America/El_Salvador",
  "America/Managua",
  "America/Havana",
  "Cuba",
  "Africa/Malabo",
]);

const PORTUGUESE_TIMEZONES = new Set([
  // Brazil
  "America/Sao_Paulo",
  "America/Rio_Branco",
  "America/Eirunepe",
  "America/Manaus",
  "America/Boa_Vista",
  "America/Porto_Velho",
  "America/Cuiaba",
  "America/Campo_Grande",
  "America/Belem",
  "America/Fortaleza",
  "America/Recife",
  "America/Araguaina",
  "America/Maceio",
  "America/Bahia",
  "America/Santarem",
  "America/Noronha",
  "Brazil/East",
  "Brazil/West",
  "Brazil/Acre",
  "Brazil/DeNoronha",
  // Portugal
  "Europe/Lisbon",
  "Atlantic/Madeira",
  "Atlantic/Azores",
  "Portugal",
  // Lusophone Africa & Asia (CPLP)
  "Africa/Luanda",
  "Africa/Maputo",
  "Atlantic/Cape_Verde",
  "Africa/Bissau",
  "Africa/Sao_Tome",
  "Asia/Dili",
]);

const SPANISH_COUNTRIES = new Set([
  "ES",
  "MX",
  "AR",
  "CO",
  "CL",
  "PE",
  "VE",
  "EC",
  "GT",
  "CU",
  "BO",
  "DO",
  "HN",
  "PY",
  "SV",
  "NI",
  "CR",
  "PA",
  "UY",
  "PR",
  "GQ",
]);

const PORTUGUESE_COUNTRIES = new Set(["BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL"]);

const SPANISH_LANG_CODES = new Set(["es", "gl", "ca", "eu"]);

export interface BrowserLocationSignals {
  timeZone?: string;
  localeTag?: string;
}

function parseLocaleParts(tag: string): { language?: string; region?: string } {
  if (!tag) return {};
  try {
    const loc = new Intl.Locale(tag);
    return {
      language: loc.language?.toLowerCase(),
      region: loc.region?.toUpperCase(),
    };
  } catch {
    const parts = tag.split(/[-_]/);
    const language = parts[0]?.toLowerCase();
    const regionPart = parts.find((p) => /^[A-Za-z]{2}$/.test(p) && p !== parts[0]);
    return {
      language,
      region: regionPart?.toUpperCase(),
    };
  }
}

export function detectLocaleFromBrowserLocation(signals?: BrowserLocationSignals): Locale {
  let timeZone = signals?.timeZone;
  if (timeZone === undefined && typeof Intl !== "undefined") {
    try {
      timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      timeZone = undefined;
    }
  }

  // Signal 1: Physical IANA timezone (country-level accuracy without GPS prompt)
  if (timeZone) {
    if (timeZone.startsWith("America/Argentina/") || SPANISH_TIMEZONES.has(timeZone)) {
      return "es";
    }
    if (PORTUGUESE_TIMEZONES.has(timeZone)) {
      return "pt";
    }
  }

  // Signal 2: Primary browser locale country region & language fallback
  const localeTag =
    signals?.localeTag ??
    (typeof navigator !== "undefined" ? (navigator.languages?.[0] ?? navigator.language) : "");

  const { language, region } = parseLocaleParts(localeTag);

  if (region) {
    if (SPANISH_COUNTRIES.has(region)) return "es";
    if (PORTUGUESE_COUNTRIES.has(region)) return "pt";
  }

  if (language) {
    if (SPANISH_LANG_CODES.has(language)) return "es";
    if (language === "pt") return "pt";
  }

  return "en";
}
