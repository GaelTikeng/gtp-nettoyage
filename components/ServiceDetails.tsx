"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { useReveal } from "@/lib/useReveal";

const details = [
  {
    title: "Pressing & Blanchisserie",
    intro:
      "Confiez-nous votre linge : nous le collectons, le traitons avec soin et vous le livrons impeccable, prêt à porter.",
    img: "/assets/images/textile.jpeg",
    points: [
      "Nettoyage à sec professionnel pour vêtements délicats",
      "Lavage, séchage et pliage du linge du quotidien",
      "Repassage soigné : chemises, costumes, robes",
      "Traitement anti-taches et textiles d'ameublement",
      "Collecte et livraison incluses, service express 24h disponible",
    ],
  },
  {
    title: "Nettoyage Résidentiel",
    intro:
      "Un intérieur sain et éclatant sans lever le petit doigt. Ménage régulier ou grand ménage saisonnier, à votre rythme.",
    img: "/assets/images/residential.jpeg",
    points: [
      "Cuisine, salle de bain, chambres et pièces de vie",
      "Dépoussiérage complet, sols, vitres et surfaces",
      "Grand ménage du printemps et remise à neuf",
      "Ménage Airbnb entre deux réservations",
      "Produits écologiques sûrs pour enfants et animaux",
    ],
  },
  {
    title: "Bureaux & Commerces",
    intro:
      "Une image professionnelle irréprochable pour vos clients et un environnement sain pour vos équipes — sans perturber vos activités.",
    img: "/assets/images/office.jpeg",
    points: [
      "Entretien régulier : quotidien, hebdomadaire ou sur mesure",
      "Bureaux, commerces, cliniques et aires communes",
      "Interventions en dehors de vos heures d'ouverture",
      "Équipe attitrée, discrète et contrôle qualité fréquent",
      "Contrats flexibles avec tarifs préférentiels",
    ],
  },
  {
    title: "Après Construction",
    intro:
      "Un chantier terminé ne veut pas dire un espace prêt à vivre. Nous éliminons chaque trace de travaux pour une livraison parfaite.",
    img: "/assets/images/after-work.jpeg",
    points: [
      "Élimination des poussières fines et débris de chantier",
      "Retrait des résidus de peinture, plâtre et colle",
      "Polissage des sols, vitres et finitions",
      "Idéal pour entrepreneurs, promoteurs et gestionnaires",
      "Intervention rapide pour respecter vos échéanciers",
    ],
  },
];

export default function ServiceDetails() {
  const ref = useReveal<HTMLElement>(0.1);

  return (
    <section ref={ref} className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl space-y-24 px-5 lg:px-8">
        {details.map((d, i) => (
          <article
            key={d.title}
            className={`grid items-center gap-12 lg:grid-cols-2 ${
              i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="gsap-reveal relative mx-auto w-full max-w-lg">
              <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-primary/15">
                <Image
                  src={d.img}
                  alt={d.title}
                  width={720}
                  height={520}
                  className="h-[320px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[400px]"
                />
              </div>
              <span
                className={`absolute -top-5 ${
                  i % 2 === 1 ? "-right-3 lg:-right-5" : "-left-3 lg:-left-5"
                } flex h-14 w-14 items-center justify-center rounded-2xl bg-accent font-display text-xl font-extrabold text-white shadow-xl`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div>
              <h3 className="gsap-reveal font-display text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
                {d.title}
              </h3>
              <p className="gsap-reveal mt-4 text-lg leading-relaxed text-muted">
                {d.intro}
              </p>
              <ul className="mt-6 space-y-3">
                {d.points.map((p) => (
                  <li key={p} className="gsap-reveal flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-light text-accent-hover">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-primary/85">{p}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="gsap-reveal group mt-7 inline-flex items-center gap-2 font-semibold text-cyan transition-colors hover:text-primary"
              >
                Demander une soumission gratuite
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
