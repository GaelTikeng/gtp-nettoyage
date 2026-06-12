import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import ServiceDetails from "@/components/ServiceDetails";
import Clientele from "@/components/Clientele";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Nos services",
  description:
    "Pressing, blanchisserie, nettoyage résidentiel et commercial, après construction — découvrez tous les services de GTP Nettoyage Expert Inc.",
  alternates: { canonical: "/services" },
};

const faqItems = [
  {
    q: "Offrez-vous la collecte et la livraison du linge à domicile ?",
    a: "Oui ! La collecte et la livraison sont incluses sans frais supplémentaires. Choisissez votre créneau lors de la commande et nous passons à l'heure convenue.",
  },
  {
    q: "Quels types de textiles traitez-vous en pressing ?",
    a: "Vêtements du quotidien, chemises, costumes, robes délicates, literie, rideaux, housses et tissus d'ameublement. En cas de doute sur un textile particulier, mentionnez-le dans votre demande.",
  },
  {
    q: "Pouvez-vous intervenir en dehors des heures de bureau ?",
    a: "Absolument. Pour les bureaux et commerces, nous intervenons tôt le matin, en soirée ou la fin de semaine afin de ne jamais perturber vos activités.",
  },
  {
    q: "Vos produits sont-ils sécuritaires pour les enfants et les animaux ?",
    a: "Oui. Nous utilisons exclusivement des produits écologiques certifiés, sans résidus toxiques, sûrs pour toute la famille et vos compagnons.",
  },
  {
    q: "Proposez-vous des contrats d'entretien régulier ?",
    a: "Oui — fréquence quotidienne, hebdomadaire ou sur mesure. Les contrats réguliers bénéficient de tarifs préférentiels et d'une équipe attitrée.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[faqJsonLd(faqItems), breadcrumbJsonLd("Services", "/services")]}
      />
      <PageHero
        crumb="Services"
        badge="Nos services"
        image="/assets/images/after-work.jpeg"
        imageAlt="Équipe GTP en pleine intervention de nettoyage"
        title={
          <>
            Des solutions complètes pour{" "}
            <span className="text-accent">chaque besoin</span>
          </>
        }
        subtitle="Pressing, blanchisserie, entretien résidentiel et commercial : découvrez en détail tout ce que notre équipe peut prendre en charge pour vous."
      />
      <Services />
      <ServiceDetails />
      <Clientele />
      <Faq
        items={faqItems}
        subtitle="Les réponses aux questions les plus posées sur nos services."
      />
      <CtaBand
        title="Un besoin particulier ?"
        text="Décrivez-nous votre situation : nous bâtissons une formule sur mesure, avec soumission gratuite."
      />
    </>
  );
}
