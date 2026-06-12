import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import Clientele from "@/components/Clientele";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact & commandes",
  description:
    "Commandez votre collecte de linge ou demandez une soumission gratuite — réponse rapide garantie par l'équipe GTP Nettoyage Expert Inc.",
  alternates: { canonical: "/contact" },
};

const faqItems = [
  {
    q: "Sous quel délai vais-je recevoir une réponse ?",
    a: "Nous répondons à toutes les demandes en moins de 24h ouvrables — souvent en quelques heures. Les demandes marquées « Express » sont traitées en priorité.",
  },
  {
    q: "La soumission est-elle vraiment gratuite et sans engagement ?",
    a: "Oui, totalement. Vous recevez une proposition détaillée, et vous restez libre de l'accepter ou non. Aucune relance insistante, promis.",
  },
  {
    q: "Puis-je commander par téléphone plutôt que par formulaire ?",
    a: "Bien sûr ! Le formulaire est le moyen le plus rapide, mais vous pouvez aussi nous écrire directement par courriel — nous vous rappellerons au numéro indiqué.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[faqJsonLd(faqItems), breadcrumbJsonLd("Contact", "/contact")]}
      />
      <PageHero
        crumb="Contact"
        badge="Contact & commandes"
        image="/assets/images/duo.jpeg"
        imageAlt="Deux membres souriants de l'équipe GTP Nettoyage"
        title={
          <>
            Parlons de <span className="text-accent">votre besoin</span>
          </>
        }
        subtitle="Commande de pressing, soumission pour un entretien régulier ou simple question : remplissez le formulaire et nous revenons vers vous très rapidement."
      />
      <Contact />
      <Clientele />
      <Faq
        items={faqItems}
        title="Avant de nous écrire"
        subtitle="Les réponses aux questions qu'on nous pose le plus souvent."
      />
    </>
  );
}
