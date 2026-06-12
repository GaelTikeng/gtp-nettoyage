"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useReveal } from "@/lib/useReveal";

export type FaqItem = { q: string; a: string };

export default function Faq({
  items,
  title = "Questions fréquentes",
  subtitle = "Tout ce qu'il faut savoir avant de commander.",
}: {
  items: FaqItem[];
  title?: string;
  subtitle?: string;
}) {
  const ref = useReveal<HTMLElement>(0.08);
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section ref={ref} className="py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <div className="text-center">
          <p className="gsap-reveal text-sm font-bold uppercase tracking-[0.2em] text-cyan">
            FAQ
          </p>
          <h2 className="gsap-reveal mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
            {title}
          </h2>
          <p className="gsap-reveal mt-3 text-lg text-muted">{subtitle}</p>
        </div>

        <div className="mt-12 space-y-4">
          {items.map((item, i) => {
            const open = openIdx === i;
            return (
              <div
                key={item.q}
                className={`gsap-reveal overflow-hidden rounded-2xl border transition-colors ${
                  open
                    ? "border-accent/40 bg-white shadow-lg shadow-accent/5"
                    : "border-line bg-white/60"
                }`}
              >
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display font-bold text-primary">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      open
                        ? "rotate-180 bg-accent text-white"
                        : "bg-cream text-primary"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-relaxed text-muted">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
