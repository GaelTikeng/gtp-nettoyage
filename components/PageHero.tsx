"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ChevronRight } from "lucide-react";
import HeroBubbles from "@/components/HeroBubbles";

type Props = {
  badge: string;
  title: React.ReactNode;
  subtitle: string;
  crumb: string;
  /** Full-width background photo (overlaid with the navy gradient). */
  image: string;
  imageAlt?: string;
};

export default function PageHero({
  badge,
  title,
  subtitle,
  crumb,
  image,
  imageAlt = "",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ph-stagger",
        { opacity: 0, y: 36 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 }
      );
      gsap.fromTo(
        ".ph-img",
        { scale: 1.12, opacity: 0.4 },
        { scale: 1, opacity: 1, duration: 1.6, ease: "power2.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[62vh] items-center overflow-hidden bg-primary pb-24 pt-40 text-white lg:min-h-[68vh] lg:pb-32 lg:pt-48"
    >
      {/* Background photo */}
      <div className="ph-img absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Readability overlay: solid navy on the left, photo visible on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-primary/40" />
      </div>

      {/* Playful cursor bubbles */}
      <HeroBubbles />

      {/* Decorative dot grid */}
      <svg
        className="pointer-events-none absolute right-8 top-28 z-10 hidden opacity-25 lg:block"
        width="180"
        height="180"
        aria-hidden
      >
        <defs>
          <pattern id="ph-dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="2" fill="white" />
          </pattern>
        </defs>
        <rect width="180" height="180" fill="url(#ph-dots)" />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
        <nav aria-label="Fil d'Ariane" className="ph-stagger opacity-0">
          <ol className="flex items-center gap-1.5 text-sm text-white/60">
            <li>
              <Link href="/" className="transition-colors hover:text-accent">
                Accueil
              </Link>
            </li>
            <ChevronRight className="h-3.5 w-3.5" />
            <li className="font-semibold text-white/90">{crumb}</li>
          </ol>
        </nav>

        <p className="ph-stagger mt-7 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-4 py-1.5 text-sm font-semibold text-accent opacity-0 backdrop-blur-sm">
          {badge}
        </p>
        <h1 className="ph-stagger mt-4 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight opacity-0 sm:text-5xl">
          {title}
        </h1>
        <p className="ph-stagger mt-5 max-w-2xl text-lg leading-relaxed text-white/80 opacity-0">
          {subtitle}
        </p>
      </div>

      {/* Bottom fade into page background */}
      <div className="absolute inset-x-0 bottom-0 z-10 h-8 bg-gradient-to-b from-transparent to-cream/20" />
    </section>
  );
}
