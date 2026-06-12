"use client";

import { Star, Quote } from "lucide-react";
import { useReveal } from "@/lib/useReveal";

const testimonials = [
  {
    name: "Marie-Claude B.",
    role: "Cliente résidentielle",
    text: "Service impeccable du début à la fin. Mon linge revient parfaitement repassé et plié, et la collecte à domicile me sauve un temps fou chaque semaine.",
  },
  {
    name: "Jean-François T.",
    role: "Gestionnaire de bureaux",
    text: "Nos bureaux n'ont jamais été aussi propres. L'équipe est discrète, ponctuelle et le contrôle qualité est réel. Nos employés ont remarqué la différence.",
  },
  {
    name: "Amina K.",
    role: "Hôte Airbnb",
    text: "Entre deux réservations, tout est nickel : literie, salle de bain, cuisine. Mes évaluations 5 étoiles, c'est en partie grâce à eux !",
  },
];

export default function Testimonials() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-cyan/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="gsap-reveal text-sm font-bold uppercase tracking-[0.2em] text-cyan">
            Témoignages
          </p>
          <h2 className="gsap-reveal mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl">
            Ils nous font <span className="text-accent">confiance</span>
          </h2>
        </div>

        <div className="mt-16 grid gap-7 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="gsap-reveal relative flex flex-col rounded-3xl bg-white p-8 shadow-lg shadow-primary/5 ring-1 ring-line transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/10"
            >
              <Quote className="h-8 w-8 text-accent/30" />
              <div className="mt-3 flex gap-1" aria-label="5 étoiles">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 leading-relaxed text-primary/85">
                « {t.text} »
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-5">
                <p className="font-display font-bold text-primary">{t.name}</p>
                <p className="text-sm text-muted">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
