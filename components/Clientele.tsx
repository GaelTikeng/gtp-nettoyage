"use client";

import {
  Landmark,
  Briefcase,
  Stethoscope,
  ShoppingBag,
  Car,
  Building,
  UtensilsCrossed,
  BedDouble,
} from "lucide-react";
import { useReveal } from "@/lib/useReveal";

const clients = [
  { icon: Landmark, label: "Édifices publics" },
  { icon: Briefcase, label: "Bureaux & PME" },
  { icon: Stethoscope, label: "Cliniques de santé" },
  { icon: ShoppingBag, label: "Commerces" },
  { icon: Car, label: "Concessionnaires" },
  { icon: Building, label: "Tours à condos" },
  { icon: UtensilsCrossed, label: "Restaurants & hôtels" },
  { icon: BedDouble, label: "Logements Airbnb" },
];

export default function Clientele() {
  const ref = useReveal<HTMLElement>(0.06);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-primary py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-cyan/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-16 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="gsap-reveal text-sm font-bold uppercase tracking-[0.2em] text-accent">
            Notre clientèle
          </p>
          <h2 className="gsap-reveal mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Nous servons tous les types d&apos;espaces
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {clients.map((c) => (
            <div
              key={c.label}
              className="gsap-reveal group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-7 text-center backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-cyan text-white shadow-lg shadow-accent/20">
                <c.icon className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <span className="text-sm font-semibold text-white/85">
                {c.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
