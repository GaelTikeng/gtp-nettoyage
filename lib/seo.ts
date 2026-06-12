/**
 * Central SEO config.
 * ⚠️ Remplacez SITE_URL par votre vrai domaine avant la mise en production.
 */
export const SITE_URL = "https://gtp-nettoyage.vercel.app";

export const SITE_NAME = "GTP Nettoyage Expert Inc.";

export const SITE_DESCRIPTION =
  "Pressing, blanchisserie et nettoyage professionnel : résidentiel, commercial et après construction. Collecte et livraison à domicile, produits écologiques, satisfaction garantie.";

export const CONTACT_EMAIL = "gael@nyota.ltd";

export type FaqEntry = { q: string; a: string };

/** Schema.org LocalBusiness — affiché dans les résultats enrichis Google. */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/assets/images/team.jpeg`,
    email: CONTACT_EMAIL,
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    makesOffer: [
      "Pressing et blanchisserie",
      "Repassage professionnel",
      "Nettoyage résidentiel",
      "Entretien ménager commercial",
      "Nettoyage après construction",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  };
}

/** Schema.org WebSite. */
export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "fr",
  };
}

/** Schema.org FAQPage — éligible aux FAQ enrichies dans Google. */
export function faqJsonLd(items: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** Schema.org BreadcrumbList. */
export function breadcrumbJsonLd(crumb: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: crumb,
        item: `${SITE_URL}${path}`,
      },
    ],
  };
}
