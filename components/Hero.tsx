"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Sparkles, Truck, ShieldCheck, ArrowRight } from "lucide-react";
import HeroBubbles from "@/components/HeroBubbles";

/* ------------------------------------------------------------------ */
/* Three.js soap-bubble field (lightweight, transparent, parallax)     */
/* ------------------------------------------------------------------ */
function useBubbles(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.z = 14;

      scene.add(new THREE.AmbientLight(0xffffff, 0.9));
      const key = new THREE.DirectionalLight(0xffffff, 1.4);
      key.position.set(5, 8, 10);
      scene.add(key);
      const fill = new THREE.PointLight(0x00aeef, 3, 40);
      fill.position.set(-8, -4, 6);
      scene.add(fill);

      const geo = new THREE.SphereGeometry(1, 32, 32);
      const count = window.innerWidth < 768 ? 7 : 13;
      const bubbles: {
        mesh: InstanceType<typeof THREE.Mesh>;
        speed: number;
        wobble: number;
        offset: number;
      }[] = [];

      for (let i = 0; i < count; i++) {
        /* Real soap-bubble look: clear thin film with iridescence */
        const mat = new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.1 + Math.random() * 0.12,
          roughness: 0,
          metalness: 0,
          transmission: 1,
          ior: 1.1,
          thickness: 0.05,
          clearcoat: 1,
          clearcoatRoughness: 0,
          iridescence: 1,
          iridescenceIOR: 1.3,
          iridescenceThicknessRange: [120, 500],
        });
        const mesh = new THREE.Mesh(geo, mat);
        const scale = 0.25 + Math.random() * 0.7;
        mesh.scale.setScalar(scale);
        mesh.position.set(
          (Math.random() - 0.5) * 26,
          (Math.random() - 0.5) * 16,
          (Math.random() - 0.5) * 8
        );
        scene.add(mesh);
        bubbles.push({
          mesh,
          speed: 0.003 + Math.random() * 0.008,
          wobble: 0.4 + Math.random() * 1.2,
          offset: Math.random() * Math.PI * 2,
        });
      }

      const mouse = { x: 0, y: 0 };
      const onMouse = (e: MouseEvent) => {
        mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("mousemove", onMouse, { passive: true });

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = canvas;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);

      let raf = 0;
      const clock = new THREE.Clock();
      const tick = () => {
        const t = clock.getElapsedTime();
        bubbles.forEach((b) => {
          b.mesh.position.y += b.speed;
          b.mesh.position.x += Math.sin(t * b.wobble + b.offset) * 0.0035;
          if (b.mesh.position.y > 9) b.mesh.position.y = -9;
        });
        camera.position.x += (mouse.x * 1.2 - camera.position.x) * 0.04;
        camera.position.y += (-mouse.y * 0.8 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
        raf = requestAnimationFrame(tick);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("mousemove", onMouse);
        window.removeEventListener("resize", resize);
        geo.dispose();
        bubbles.forEach((b) => {
          (b.mesh.material as { dispose: () => void }).dispose();
        });
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [canvasRef]);
}

/* ------------------------------------------------------------------ */

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLElement>(null);
  useBubbles(canvasRef);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          ".hero-stagger",
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.14 }
        )
        .fromTo(
          ".hero-card",
          { opacity: 0, x: 60, rotate: 4 },
          { opacity: 1, x: 0, rotate: 0, duration: 1.1 },
          "-=0.7"
        )
        .fromTo(
          ".hero-badge",
          { opacity: 0, scale: 0.6 },
          { opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: "back.out(2)" },
          "-=0.5"
        );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="accueil"
      ref={rootRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-cream via-white to-cyan-light"
    >
      {/* Three.js bubbles */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden
      />

      {/* Playful cursor bubbles — calmer on the accueil */}
      <HeroBubbles density={0.45} />

      {/* Decorative blurs */}
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-cyan/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-32 lg:grid-cols-2 lg:px-8 lg:pt-40">
        {/* Left — copy */}
        <div>
          <p className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-light px-4 py-1.5 text-sm font-semibold text-accent-hover opacity-0">
            <Sparkles className="h-4 w-4" />
            Pressing &amp; nettoyage professionnel
          </p>

          <h1 className="hero-stagger text-4xl font-extrabold leading-[1.08] tracking-tight text-primary opacity-0 sm:text-5xl xl:text-6xl">
            La propreté,
            <span className="relative mx-3 inline-block text-accent">
              notre
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 120 12"
                fill="none"
                aria-hidden
              >
                <path
                  d="M2 9C30 3 80 2 118 7"
                  stroke="#00AEEF"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            expertise.
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-lg leading-relaxed text-muted opacity-0">
            GTP Nettoyage Expert prend soin de votre linge et de vos espaces :
            pressing, blanchisserie, repassage et nettoyage résidentiel ou
            commercial. Collecte et livraison à domicile, résultats impeccables
            garantis.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4 opacity-0">
            <a
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-white shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary-light"
            >
              Commander une collecte
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary/15 bg-white/70 px-7 py-3.5 font-semibold text-primary backdrop-blur transition-colors hover:border-accent hover:text-accent"
            >
              Nos services
            </a>
          </div>

          {/* Stats */}
          <dl className="hero-stagger mt-12 grid max-w-md grid-cols-3 gap-6 opacity-0">
            {[
              ["1500+", "Clients satisfaits"],
              ["24h", "Service express"],
              ["100%", "Satisfaction garantie"],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className="font-display text-3xl font-extrabold text-primary">
                  {n}
                </dt>
                <dd className="mt-1 text-xs font-medium text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right — floating image card */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="hero-card relative opacity-0">
            <div className="animate-float overflow-hidden rounded-[2rem] shadow-2xl shadow-primary/20 ring-1 ring-white/60">
              <Image
                src="/assets/images/team.jpeg"
                alt="L'équipe GTP Nettoyage Expert"
                width={680}
                height={900}
                className="h-[420px] w-full object-cover object-top sm:h-[500px]"
                priority
              />
            </div>

            {/* Floating badges */}
            <div className="hero-badge absolute -left-4 top-10 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:-left-10">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-light text-accent-hover">
                <Truck className="h-5 w-5" />
              </span>
              <div className="text-sm">
                <p className="font-bold text-primary">Collecte &amp; livraison</p>
                <p className="text-xs text-muted">à votre porte</p>
              </div>
            </div>

            <div className="hero-badge absolute -bottom-5 right-2 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-light text-cyan">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div className="text-sm">
                <p className="font-bold text-primary">Équipe certifiée</p>
                <p className="text-xs text-muted">produits écologiques</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="relative border-y border-line bg-white/70 py-3 backdrop-blur">
        <div className="flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
            {[...Array(2)].flatMap((_, i) =>
              [
                "Pressing",
                "Blanchisserie",
                "Repassage",
                "Nettoyage résidentiel",
                "Bureaux & commerces",
                "Après construction",
                "Entretien textile",
              ].map((s) => (
                <span
                  key={`${i}-${s}`}
                  className="flex items-center gap-3 whitespace-nowrap text-sm font-semibold uppercase tracking-wider text-primary/60"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {s}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
