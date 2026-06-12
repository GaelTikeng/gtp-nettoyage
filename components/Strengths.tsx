"use client";

import {
  Award,
  Users,
  LayoutGrid,
  HeadphonesIcon,
  Leaf,
  Wallet,
  CalendarClock,
  Settings2,
  Cpu,
} from "lucide-react";
import { useReveal } from "@/lib/useReveal";

const strengths = [
  {
    icon: Award,
    title: "Qualité exceptionnelle",
    desc: "Chaque recoin brille : un contrôle qualité rigoureux garantit un résultat impeccable, à chaque visite.",
  },
  {
    icon: Users,
    title: "Équipe fiable & formée",
    desc: "Personnel vérifié, formé et ponctuel — les mêmes intervenants dévoués s'occupent de votre dossier.",
  },
  {
    icon: LayoutGrid,
    title: "Gamme complète",
    desc: "Du pressing au nettoyage après construction : une seule équipe pour tous vos besoins de propreté.",
  },
  {
    icon: HeadphonesIcon,
    title: "Service client dévoué",
    desc: "Une équipe à votre écoute 7j/7, qui répond avec diligence à chaque demande.",
  },
  {
    icon: Leaf,
    title: "Engagement écologique",
    desc: "Produits certifiés écologiques et pratiques durables, sûrs pour votre famille et la planète.",
  },
  {
    icon: Wallet,
    title: "Tarifs compétitifs",
    desc: "L'excellence à prix accessible — tarification transparente, sans frais cachés.",
  },
  {
    icon: CalendarClock,
    title: "Horaires flexibles",
    desc: "Quotidien, hebdomadaire ou ponctuel : nous nous adaptons à votre emploi du temps, pas l'inverse.",
  },
  {
    icon: Settings2,
    title: "Service sur mesure",
    desc: "Du forfait standard aux demandes spécifiques, chaque prestation est personnalisée selon vos besoins.",
  },
  {
    icon: Cpu,
    title: "Équipements de pointe",
    desc: "Technologies et matériel professionnel dernière génération pour un résultat optimal.",
  },
];

export default function Strengths({ compact = false }: { compact?: boolean }) {
  const ref = useReveal<HTMLElement>(0.07);
  const items = compact ? strengths.slice(0, 6) : strengths;

  return (
    <section ref={ref} className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="gsap-reveal text-sm font-bold uppercase tracking-[0.2em] text-cyan">
            Nos points forts
          </p>
          <h2 className="gsap-reveal mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl">
            Pourquoi choisir <span className="text-accent">GTP Nettoyage ?</span>
          </h2>
          <p className="gsap-reveal mt-4 text-lg text-muted">
            La différence se voit dans les détails — et se mesure dans la durée.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <div
              key={s.title}
              className="gsap-reveal group rounded-3xl border border-line bg-cream/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:bg-white hover:shadow-xl hover:shadow-primary/10"
            >
              <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-white p-3 text-primary shadow-sm ring-1 ring-line transition-colors group-hover:bg-accent group-hover:text-white group-hover:ring-accent">
                <s.icon className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-primary">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
