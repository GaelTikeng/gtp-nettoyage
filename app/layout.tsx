import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  localBusinessJsonLd,
  webSiteJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Pressing & Nettoyage Professionnel`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "pressing",
    "blanchisserie",
    "nettoyage professionnel",
    "entretien ménager",
    "nettoyage résidentiel",
    "nettoyage commercial",
    "nettoyage après construction",
    "repassage",
    "collecte et livraison de linge",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_CA",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Pressing & Nettoyage Professionnel`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/assets/images/team.jpeg",
        width: 680,
        height: 900,
        alt: `L'équipe ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Pressing & Nettoyage Professionnel`,
    description: SITE_DESCRIPTION,
    images: ["/assets/images/team.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <JsonLd data={[localBusinessJsonLd(), webSiteJsonLd()]} />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
