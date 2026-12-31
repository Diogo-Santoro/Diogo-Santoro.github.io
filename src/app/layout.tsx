import type { Metadata } from "next";
import localFont from "next/font/local";
import "@/styles/globals.css";
import Header from "@/components/organisms/Header";
import Footer from "@/components/organisms/Footer";
import CommandPalette from "@/components/organisms/CommandPalette";
import SpatialBackdrop from "@/components/atoms/SpatialBackdrop";
import { LanguageProvider } from "@/i18n/LanguageContext";

// Self-hosted fonts (latin subsets, SIL Open Font License 1.1 — see ./fonts/*-OFL.txt).
// Served from the repo so builds no longer download fonts from Google at build time.
const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-latin-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-mono",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://diogo-projects.me"),
  title: {
    default: "Diogo Santoro — Software Engineer",
    template: "%s | Diogo Santoro",
  },
  description:
    "Software Engineer specializing in Java, Spring Boot, TypeScript, React, and declarative cloud infrastructure. Based in Vigo, Spain.",
  referrer: "strict-origin-when-cross-origin",
  keywords: [
    "Diogo Santoro",
    "Software Engineer",
    "Java",
    "Spring Boot",
    "TypeScript",
    "React",
    "Next.js",
    "Terraform",
    "DevOps",
    "Portfolio",
  ],
  authors: [{ name: "Diogo Santoro", url: "https://diogo-projects.me" }],
  openGraph: {
    title: "Diogo Santoro — Software Engineer",
    description:
      "Software Engineer architecting resilient systems & production software in Java, Spring Boot, TypeScript, React, and Cloud IaC.",
    url: "https://diogo-projects.me",
    type: "website",
    locale: "en_US",
    siteName: "Diogo Santoro",
  },
  twitter: {
    card: "summary_large_image",
    title: "Diogo Santoro — Software Engineer",
    description:
      "Software Engineer architecting resilient systems & production software in Java, Spring Boot, TypeScript, React, and Cloud IaC.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {process.env.NODE_ENV !== "development" && (
          <meta
            httpEquiv="Content-Security-Policy"
            content="upgrade-insecure-requests; base-uri 'self'; object-src 'none'; form-action 'none'; frame-src 'none';"
          />
        )}
      </head>
      <body>
        <LanguageProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <SpatialBackdrop />
          <Header />
          <CommandPalette />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
