"use client";

import Image from "next/image";
import { ShieldCheck, RotateCcw, Clock3, BadgeDollarSign } from "lucide-react";
import { useReveal } from "@/lib/useReveal";

const guarantees = [
  {
    icon: ShieldCheck,
    title: "Satisfaction 100 % garantie",
    desc: "Un article ou un espace ne répond pas à vos attentes ? Nous reprenons le travail gratuitement.",
  },
  {
    icon: RotateCcw,
    title: "Retraitement sans frais",
    desc: "Tache persistante ou pli oublié : on retraite l'article, sans frais ni justification à fournir.",
  },
  {
    icon: Clock3,
    title: "Ponctualité assurée",
    desc: "Collecte et livraison à l'heure convenue. En cas d'imprévu, vous êtes prévenu immédiatement.",
  },
  {
    icon: BadgeDollarSign,
    title: "Prix annoncé = prix payé",
    desc: "Le montant communiqué avant l'intervention est définitif. Aucun supplément surprise.",
  },
];

export default function Guarantees() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        <div className="gsap-reveal relative order-2 mx-auto w-full max-w-lg lg:order-1">
          <div className="overflow-hidden rounded-4xl shadow-2xl shadow-primary/15">
            <Image
              src="/assets/images/duo.jpeg"
              alt="Équipe GTP Nettoyage souriante et professionnelle"
              width={740}
              height={500}
              className="h-85 w-full object-cover sm:h-107.5"
            />
          </div>
          <div className="absolute -right-3 -top-6 rounded-2xl bg-accent px-5 py-4 text-white shadow-xl lg:-right-7">
            <p className="font-display text-2xl font-extrabold">100%</p>
            <p className="text-xs font-medium opacity-90">satisfaction garantie</p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="gsap-reveal text-sm font-bold uppercase tracking-[0.2em] text-cyan">
            Nos garanties
          </p>
          <h2 className="gsap-reveal mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
            Vous ne prenez <span className="text-accent">aucun risque</span>
          </h2>
          <p className="gsap-reveal mt-4 text-lg leading-relaxed text-muted">
            Chaque commande est couverte par des engagements concrets — pas des
            promesses en l&apos;air.
          </p>

          <div className="mt-9 grid gap-5 sm:grid-cols-2">
            {guarantees.map((g) => (
              <div
                key={g.title}
                className="gsap-reveal rounded-2xl border border-line bg-cream/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white hover:shadow-lg"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-light text-accent-hover">
                  <g.icon className="h-5.5 w-5.5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 font-display font-bold text-primary">
                  {g.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
