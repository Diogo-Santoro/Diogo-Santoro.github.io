import type { Metadata } from "next";
import AboutPageContent from "@/components/organisms/AboutPageContent";
import { socialMetadata } from "@/lib/social-metadata";

const title = "About | Diogo Santoro";
const description =
  "Learn about Diogo Santoro — Software Engineer with enterprise experience at John Deere and ISBET, specializing in Java, TypeScript, React, and DevOps.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: {
    canonical: "/about",
  },
  ...socialMetadata({ title, description, path: "/about" }),
};

export default function AboutPage() {
  return <AboutPageContent />;
}
