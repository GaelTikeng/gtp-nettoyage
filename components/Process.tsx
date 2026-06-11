"use client";

import { CalendarCheck, PackageOpen, WashingMachine, Truck } from "lucide-react";
import { useReveal } from "@/lib/useReveal";

const steps = [
  {
    icon: CalendarCheck,
    title: "1. Commandez",
    desc: "Remplissez le formulaire ou appelez-nous : choisissez le service et le créneau qui vous arrangent.",
  },
  {
    icon: PackageOpen,
    title: "2. Collecte",
    desc: "Nous récupérons votre linge ou intervenons sur place, à l'heure convenue.",
  },
  {
    icon: WashingMachine,
    title: "3. Traitement expert",
    desc: "Lavage, pressing, repassage ou nettoyage en profondeur avec des produits écologiques.",
  },
  {
    icon: Truck,
    title: "4. Livraison",
    desc: "Votre linge impeccable livré à votre porte, ou vos espaces rendus éclatants. Satisfaction garantie.",
  },
];

export default function Process() {
  const ref = useReveal<HTMLElement>(0.18);

  return (
    <section
      id="processus"
      ref={ref}
      className="relative overflow-hidden bg-primary py-24 lg:py-32"
    >
      {/* Decorative */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-cyan/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="gsap-reveal text-sm font-bold uppercase tracking-[0.2em] text-accent">
            Comment ça marche
          </p>
          <h2 className="gsap-reveal mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Simple comme 1, 2, 3, 4
          </h2>
          <p className="gsap-reveal mt-4 text-lg text-white/70">
            Un processus pensé pour vous simplifier la vie, du premier contact à
            la livraison.
          </p>
        </div>

        <ol className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="gsap-reveal relative">
              {/* connector (desktop) */}
              {i < steps.length - 1 && (
                <span
                  className="absolute left-[60%] top-9 hidden h-0.5 w-[80%] bg-gradient-to-r from-accent/60 to-transparent lg:block"
                  aria-hidden
                />
              )}
              <div className="group relative rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:bg-white/10">
                <span className="relative z-10 mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-cyan text-white shadow-lg shadow-accent/30">
                  <s.icon className="h-8 w-8" strokeWidth={1.6} />
                </span>
                <h3 className="text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  {s.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
