"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Leaf, Clock3, BadgeCheck } from "lucide-react";
import { useReveal } from "@/lib/useReveal";

gsap.registerPlugin(ScrollTrigger);

const points = [
  "Produits écologiques certifiés, sûrs pour votre famille",
  "Personnel formé, vérifié et assuré",
  "Collecte et livraison gratuites à domicile",
  "Tarifs transparents, sans frais cachés",
];

const stats = [
  { icon: BadgeCheck, value: 8, suffix: "+", label: "Années d'expérience" },
  { icon: Clock3, value: 24, suffix: "h", label: "Délai express" },
  { icon: Leaf, value: 100, suffix: "%", label: "Produits écologiques" },
];

export default function About() {
  const ref = useReveal<HTMLElement>();
  const statsRef = useRef<HTMLDivElement>(null);

  /* Animated counters */
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
        const target = Number(node.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => {
            node.textContent = String(Math.round(obj.v));
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="apropos"
      ref={ref}
      className="relative overflow-hidden bg-white py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-cyan-light blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
        {/* Images */}
        <div className="gsap-reveal relative mx-auto w-full max-w-lg">
          <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-primary/15">
            <Image
              src="/assets/images/duo.jpeg"
              alt="Équipe GTP Nettoyage souriante"
              width={740}
              height={500}
              className="h-[340px] w-full object-cover sm:h-[420px]"
            />
          </div>
          <div className="absolute -bottom-8 -right-3 hidden w-48 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:block lg:-right-8">
            <Image
              src="/assets/images/mop.jpeg"
              alt="Nettoyage en profondeur"
              width={300}
              height={200}
              className="h-32 w-full object-cover"
            />
          </div>
          <div className="absolute -left-3 -top-6 rounded-2xl bg-accent px-5 py-4 text-white shadow-xl lg:-left-8">
            <p className="font-display text-2xl font-extrabold">1500+</p>
            <p className="text-xs font-medium opacity-90">clients fidèles</p>
          </div>
        </div>

        {/* Copy */}
        <div>
          <p className="gsap-reveal text-sm font-bold uppercase tracking-[0.2em] text-cyan">
            À propos de nous
          </p>
          <h2 className="gsap-reveal mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
            L&apos;expertise GTP, au service de votre quotidien
          </h2>
          <p className="gsap-reveal mt-5 text-lg leading-relaxed text-muted">
            Depuis nos débuts, GTP Nettoyage Expert Inc. accompagne familles et
            entreprises avec un objectif simple : vous rendre du temps, en vous
            garantissant un linge et des espaces parfaitement propres.
          </p>

          <ul className="mt-7 space-y-3.5">
            {points.map((p) => (
              <li key={p} className="gsap-reveal flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-primary/85">{p}</span>
              </li>
            ))}
          </ul>

          {/* Stats */}
          <div
            ref={statsRef}
            className="gsap-reveal mt-10 grid grid-cols-3 gap-4"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-line bg-cream p-4 text-center"
              >
                <s.icon className="mx-auto h-6 w-6 text-cyan" strokeWidth={1.8} />
                <p className="mt-2 font-display text-2xl font-extrabold text-primary">
                  <span data-count={s.value}>0</span>
                  {s.suffix}
                </p>
                <p className="mt-1 text-[11px] font-medium leading-tight text-muted">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
