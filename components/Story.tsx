"use client";

import Image from "next/image";
import { Target, HeartHandshake, Eye } from "lucide-react";
import { useReveal } from "@/lib/useReveal";

const values = [
  {
    icon: Target,
    title: "Notre mission",
    desc: "Vous rendre du temps en garantissant un linge et des espaces parfaitement propres, qui valorisent votre image et votre confort.",
  },
  {
    icon: Eye,
    title: "Notre vision",
    desc: "Devenir la référence du pressing et de l'entretien professionnel, en prouvant qu'exigence et proximité vont de pair.",
  },
  {
    icon: HeartHandshake,
    title: "Nos valeurs",
    desc: "Respect, rigueur, transparence et souci du détail — chaque intervention est traitée comme si c'était chez nous.",
  },
];

export default function Story() {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="gsap-reveal text-sm font-bold uppercase tracking-[0.2em] text-cyan">
              Qui sommes-nous
            </p>
            <h2 className="gsap-reveal mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
              L&apos;excellence du nettoyage,{" "}
              <span className="text-accent">née d&apos;une vision claire</span>
            </h2>
            <div className="gsap-reveal mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                GTP Nettoyage Expert est née d&apos;un constat : trop de familles et
                d&apos;organisations peinent à trouver un service de pressing et
                d&apos;entretien réellement professionnel, ponctuel et à la hauteur
                de leurs attentes.
              </p>
              <p>
                Nous avons donc bâti une entreprise différente : une équipe
                stable, formée et attentive aux moindres détails, des produits
                écologiques certifiés, et un engagement total envers la
                satisfaction de chaque client — du panier de linge hebdomadaire
                au contrat d&apos;entretien commercial.
              </p>
              <p>
                Aujourd&apos;hui, nous sommes fiers de contribuer chaque jour à la
                propreté, à l&apos;image et au confort de centaines de foyers et
                d&apos;entreprises.
              </p>
            </div>
          </div>

          <div className="gsap-reveal relative mx-auto w-full max-w-lg">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-primary/15">
              <Image
                src="/assets/images/team.jpeg"
                alt="L'équipe GTP Nettoyage Expert"
                width={680}
                height={860}
                className="h-[420px] w-full object-cover object-top sm:h-[480px]"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white px-6 py-5 shadow-xl ring-1 ring-line lg:-left-10">
              <p className="font-display text-3xl font-extrabold text-accent">
                7j/7
              </p>
              <p className="mt-0.5 text-sm font-medium text-muted">
                disponibilité de l&apos;équipe
              </p>
            </div>
          </div>
        </div>

        {/* Mission / vision / valeurs */}
        <div className="mt-24 grid gap-7 md:grid-cols-3">
          {values.map((v) => (
            <div
              key={v.title}
              className="gsap-reveal group relative overflow-hidden rounded-3xl border border-line bg-cream/60 p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:bg-white hover:shadow-xl hover:shadow-primary/10"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-cyan text-white shadow-lg shadow-accent/25">
                <v.icon className="h-7 w-7" strokeWidth={1.7} />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-primary">
                {v.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
