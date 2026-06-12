import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Pricing from "@/components/Pricing";
import Guarantees from "@/components/Guarantees";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Tarifs",
  description:
    "Des prix clairs et sans surprise : découvrez les formules Essentiel, Premium et Entreprise de GTP Nettoyage Expert Inc.",
  alternates: { canonical: "/tarifs" },
};

const faqItems = [
  {
    q: "Qu'est-ce qu'un « panier » exactement ?",
    a: "Un panier correspond à environ 8 kg de linge — l'équivalent d'une semaine de linge pour 2 personnes. Lors de la collecte, nous pesons devant vous : pas de mauvaise surprise.",
  },
  {
    q: "Puis-je changer de formule en cours de route ?",
    a: "Oui, à tout moment et sans frais. Passez d'Essentiel à Premium pour une semaine chargée, puis revenez — c'est vous qui décidez à chaque commande.",
  },
  {
    q: "Le nettoyage résidentiel et commercial est-il aussi au panier ?",
    a: "Non — le nettoyage d'espaces est tarifé au forfait ou au pied carré selon la superficie et la fréquence. Demandez une soumission gratuite : elle est détaillée et sans engagement.",
  },
  {
    q: "Y a-t-il un engagement de durée ?",
    a: "Aucun. Les formules Essentiel et Premium fonctionnent à la commande. Seule la formule Entreprise propose des contrats — avec tarifs dégressifs à la clé.",
  },
  {
    q: "Quels modes de paiement acceptez-vous ?",
    a: "Virement Interac, carte de crédit et facturation mensuelle pour les clients Entreprise. Le paiement se fait après la livraison, jamais avant.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[faqJsonLd(faqItems), breadcrumbJsonLd("Tarifs", "/tarifs")]}
      />
      <PageHero
        crumb="Tarifs"
        badge="Nos tarifs"
        image="/assets/images/Housecleaning.jpeg"
        imageAlt="Nettoyage ludique à l'éponge sur fond bleu"
        title={
          <>
            Des prix clairs, <span className="text-accent">sans surprise</span>
          </>
        }
        subtitle="Trois formules simples et transparentes. Le prix annoncé est le prix payé — aucun frais caché, aucun engagement imposé."
      />
      <Pricing />
      <Guarantees />
      <Faq
        items={faqItems}
        subtitle="Tout savoir sur nos formules et la facturation."
      />
      <CtaBand
        title="Besoin d'un devis personnalisé ?"
        text="Pour les espaces commerciaux ou les gros volumes, nous bâtissons une soumission sur mesure — gratuite et sans engagement."
      />
    </>
  );
}
