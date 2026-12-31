import type { Metadata } from "next";
import ContactPageContent from "@/components/organisms/ContactPageContent";
import { socialMetadata } from "@/lib/social-metadata";

const title = "Contact | Diogo Santoro";
const description =
  "Get in touch with Diogo Santoro — Software Engineer based in Vigo, Spain with full EU work authorization.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: {
    canonical: "/contact",
  },
  ...socialMetadata({ title, description, path: "/contact" }),
};

export default function ContactPage() {
  return <ContactPageContent />;
}
