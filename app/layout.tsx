import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GTP Nettoyage Expert Inc. — Pressing & Nettoyage Professionnel",
  description:
    "GTP Nettoyage Expert Inc. — service de pressing, blanchisserie et nettoyage professionnel. Collecte et livraison à domicile. Résidentiel, commercial et après construction.",
  icons: { icon: "/logo.png" },
  openGraph: {
    title: "GTP Nettoyage Expert Inc.",
    description:
      "Pressing, blanchisserie et nettoyage professionnel — collecte et livraison à domicile.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
