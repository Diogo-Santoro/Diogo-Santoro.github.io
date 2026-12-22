import type { Metadata } from "next";
import ContactPageContent from "@/components/organisms/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Diogo Santoro — Software Engineer based in Vigo, Spain with full EU work authorization.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
