"use client";

import { Check, Star } from "lucide-react";
import { useReveal } from "@/lib/useReveal";

const plans = [
  {
    name: "Essentiel",
    price: "25",
    unit: "$ / panier",
    desc: "Idéal pour le linge du quotidien",
    features: [
      "Lavage & séchage",
      "Pliage soigné",
      "Collecte & livraison",
      "Délai 48h",
    ],
  },
  {
    name: "Premium",
    price: "45",
    unit: "$ / panier",
    desc: "Le service complet le plus populaire",
    featured: true,
    features: [
      "Tout l'Essentiel",
      "Repassage professionnel",
      "Nettoyage à sec inclus",
      "Service express 24h",
      "Traitement anti-taches",
    ],
  },
  {
    name: "Entreprise",
    price: "Sur devis",
    unit: "",
    desc: "Bureaux, hôtels, restaurants",
    features: [
      "Volume illimité",
      "Contrat d'entretien régulier",
      "Gestionnaire dédié",
      "Facturation mensuelle",
    ],
  },
];

export default function Pricing() {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="tarifs" ref={ref} className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="gsap-reveal text-sm font-bold uppercase tracking-[0.2em] text-cyan">
            Nos tarifs
          </p>
          <h2 className="gsap-reveal mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl">
            Des prix clairs, <span className="text-accent">sans surprise</span>
          </h2>
          <p className="gsap-reveal mt-4 text-lg text-muted">
            Choisissez la formule qui vous convient — modifiable à tout moment.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`gsap-reveal relative flex flex-col rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                p.featured
                  ? "bg-primary text-white shadow-2xl shadow-primary/30 ring-2 ring-accent lg:scale-105"
                  : "bg-white text-primary shadow-lg shadow-primary/5 ring-1 ring-line hover:shadow-xl"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-white shadow-lg">
                  <Star className="h-3.5 w-3.5 fill-current" /> POPULAIRE
                </span>
              )}

              <h3 className="text-lg font-bold">{p.name}</h3>
              <p
                className={`mt-1 text-sm ${
                  p.featured ? "text-white/70" : "text-muted"
                }`}
              >
                {p.desc}
              </p>

              <p className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold">
                  {p.price}
                </span>
                <span
                  className={`text-sm font-medium ${
                    p.featured ? "text-white/70" : "text-muted"
                  }`}
                >
                  {p.unit}
                </span>
              </p>

              <ul className="mt-7 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        p.featured
                          ? "bg-accent/25 text-accent"
                          : "bg-accent-light text-accent-hover"
                      }`}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 rounded-full py-3.5 text-center font-semibold transition-all ${
                  p.featured
                    ? "bg-accent text-white hover:bg-accent-hover"
                    : "border-2 border-primary/15 text-primary hover:border-accent hover:text-accent"
                }`}
              >
                {p.price === "Sur devis" ? "Demander un devis" : "Commander"}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
