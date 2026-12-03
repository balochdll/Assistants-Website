import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Keach Assistants Terms and Conditions.",
  alternates: { canonical: "/terms-and-conditions/" },
};

export default function Page() {
  return <LegalPage slug="terms-and-conditions" />;
}
