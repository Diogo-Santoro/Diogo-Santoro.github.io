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

export default function HomePage() {
  return (
    <>
      <EditorialHero />
      <LatestReleaseShowcase />
      <EngineeringBento />
      <FeaturedWorkLedger />
      <HomeCTA />
    </>
  );
}
