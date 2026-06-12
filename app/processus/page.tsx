import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import Guarantees from "@/components/Guarantees";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Notre processus",
  description:
    "De la commande à la livraison : découvrez comment GTP Nettoyage Expert simplifie le pressing et l'entretien, étape par étape.",
  alternates: { canonical: "/processus" },
};

const faqItems = [
  {
    q: "Combien de temps prend une commande de pressing ?",
    a: "Le délai standard est de 48h entre la collecte et la livraison. Besoin plus rapide ? Notre service express 24h est disponible — mentionnez « Express » lors de votre commande.",
  },
  {
    q: "Comment se passe la collecte à domicile ?",
    a: "Choisissez un créneau lors de votre commande. Notre équipe passe récupérer votre linge à l'heure convenue — pas besoin d'être présent si vous nous laissez des instructions de dépôt.",
  },
  {
    q: "Et si je ne suis pas satisfait du résultat ?",
    a: "Votre satisfaction est garantie à 100 %. Si un article ne répond pas à vos attentes, nous le retraitons gratuitement, sans discussion.",
  },
  {
    q: "Comment sont fixés les prix ?",
    a: "Nos tarifs sont transparents et communiqués avant toute intervention : au panier pour le linge, au pied carré ou au forfait pour le nettoyage. Aucun frais caché, jamais.",
  },
  {
    q: "Dois-je fournir les produits ou l'équipement ?",
    a: "Non, rien du tout. Notre équipe arrive avec tout le matériel professionnel et les produits écologiques nécessaires.",
  },
];

export default function ProcessPage() {
  return (
    <>
      <JsonLd
        data={[faqJsonLd(faqItems), breadcrumbJsonLd("Processus", "/processus")]}
      />
      <PageHero
        crumb="Processus"
        badge="Comment ça marche"
        image="/assets/images/mop.jpeg"
        imageAlt="Nettoyage en action avec éclaboussures d'eau"
        title={
          <>
            Un processus simple,{" "}
            <span className="text-accent">pensé pour vous</span>
          </>
        }
        subtitle="Quatre étapes claires, zéro friction : de votre commande à la livraison, tout est conçu pour vous simplifier la vie."
      />
      <Process />
      <Guarantees />
      <Faq
        items={faqItems}
        subtitle="Les réponses pratiques sur le déroulement de nos services."
      />
      <CtaBand
        title="Prêt à lancer votre première commande ?"
        text="Deux minutes suffisent — remplissez le formulaire et nous nous occupons du reste."
      />
    </>
  );
}
