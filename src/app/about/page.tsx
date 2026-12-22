import type { Metadata } from "next";
import AboutPageContent from "@/components/organisms/AboutPageContent";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Diogo Santoro — Software Engineer with enterprise experience at John Deere and ISBET, specializing in Java, TypeScript, React, and DevOps.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
