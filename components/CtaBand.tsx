"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { useReveal } from "@/lib/useReveal";

type Props = {
  title?: string;
  text?: string;
};

export default function CtaBand({
  title = "Prêt pour des espaces impeccables ?",
  text = "Demandez votre soumission gratuite dès aujourd'hui — réponse rapide, sans engagement.",
}: Props) {
  const ref = useReveal<HTMLElement>();

  return (
    <section ref={ref} className="px-5 py-20 lg:px-8">
      <div className="gsap-reveal relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-primary-light to-primary px-7 py-14 text-center text-white shadow-2xl shadow-primary/30 sm:px-14">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-cyan/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />

        <h2 className="relative font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/75">{text}</p>

        <div className="relative mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 font-bold text-white shadow-xl shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
          >
            Soumission gratuite
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="mailto:gael@nyota.ltd"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 px-8 py-4 font-semibold text-white transition-colors hover:border-accent hover:text-accent"
          >
            <Mail className="h-5 w-5" /> gael@nyota.ltd
          </a>
        </div>
      </div>
    </section>
  );
}
