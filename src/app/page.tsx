import type { Metadata } from "next";
import EditorialHero from "@/components/organisms/EditorialHero";
import LatestReleaseShowcase from "@/components/organisms/LatestReleaseShowcase";
import EngineeringBento from "@/components/organisms/EngineeringBento";
import FeaturedWorkLedger from "@/components/organisms/FeaturedWorkLedger";
import HomeCTA from "@/components/organisms/HomeCTA";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://diogo-projects.me/#person",
      name: "Diogo Santoro",
      jobTitle: "Software Engineer",
      url: "https://diogo-projects.me",
      sameAs: ["https://www.linkedin.com/in/diogo-santoro/", "https://github.com/Diogo-Santoro"],
    },
    {
      "@type": "WebSite",
      "@id": "https://diogo-projects.me/#website",
      name: "Diogo Santoro",
      url: "https://diogo-projects.me",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <EditorialHero />
      <LatestReleaseShowcase />
      <EngineeringBento />
      <FeaturedWorkLedger />
      <HomeCTA />
    </>
  );
}
