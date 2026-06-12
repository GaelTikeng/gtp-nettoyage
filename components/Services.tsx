"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Shirt,
  Home,
  Building2,
  HardHat,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { useReveal } from "@/lib/useReveal";

const services = [
  {
    icon: Shirt,
    title: "Pressing & Blanchisserie",
    desc: "Nettoyage à sec, lavage, repassage et pliage soignés. Vos vêtements et textiles délicats traités avec expertise.",
    img: "/assets/images/textile.jpeg",
    tag: "Le plus demandé",
  },
  {
    icon: Home,
    title: "Nettoyage Résidentiel",
    desc: "Ménage complet de votre domicile : cuisine, salle de bain, sols et surfaces. Un intérieur impeccable, sans effort.",
    img: "/assets/images/residential.jpeg",
  },
  {
    icon: Building2,
    title: "Bureaux & Commerces",
    desc: "Entretien régulier de vos espaces professionnels pour une image irréprochable auprès de vos clients et équipes.",
    img: "/assets/images/office.jpeg",
  },
  {
    icon: HardHat,
    title: "Après Construction",
    desc: "Remise en état complète après travaux : poussières, résidus et finitions. Vos espaces prêts à vivre.",
    img: "/assets/images/after-work.jpeg",
  },
];

export default function Services({ preview = false }: { preview?: boolean }) {
  const ref = useReveal<HTMLElement>();

  return (
    <section id="services" ref={ref} className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="gsap-reveal text-sm font-bold uppercase tracking-[0.2em] text-cyan">
            Nos services
          </p>
          <h2 className="gsap-reveal mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl lg:text-5xl">
            Un service complet,
            <span className="text-accent"> de votre linge à vos locaux</span>
          </h2>
          <p className="gsap-reveal mt-4 text-lg text-muted">
            Du pressing express au grand nettoyage, une seule équipe d&apos;experts
            pour tout prendre en charge.
          </p>
        </div>

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.title}
              className="gsap-reveal group relative overflow-hidden rounded-3xl bg-white shadow-lg shadow-primary/5 ring-1 ring-line transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/15"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={s.img}
                  alt={s.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {s.tag && (
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white shadow-lg">
                    {s.tag}
                  </span>
                )}
              </div>

              <div className="p-6">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-light text-accent-hover transition-colors group-hover:bg-accent group-hover:text-white">
                  <s.icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <h3 className="text-lg font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {s.desc}
                </p>
                <Link
                  href={preview ? "/services" : "/contact"}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan transition-colors hover:text-primary"
                >
                  {preview ? "En savoir plus" : "Commander"}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {preview && (
          <div className="gsap-reveal mt-12 text-center">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-primary/15 bg-white px-8 py-3.5 font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
            >
              Voir tous nos services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
