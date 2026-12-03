import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import { SITE_URL, business } from "@/content/site";
import "./globals.css";
import "./pages.css";

const font = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Keach Assistants", template: "%s | Keach" },
  openGraph: { siteName: "Keach Assistants", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="mobile-bar">
          <Link className="btn btn-primary" href="/book-a-call/">Book a 15-min call</Link>
          <a className="btn btn-ghost" href={business.phoneHref} aria-label="Call Keach"><Icon name="phone" /></a>
        </div>
      </body>
    </html>
  );
}
