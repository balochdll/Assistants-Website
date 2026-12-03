import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Keach Assistants Privacy Policy.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function Page() {
  return <LegalPage slug="privacy-policy" />;
}
