"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  LoaderCircle,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { useReveal } from "@/lib/useReveal";

const EMAIL = "gael@nyota.ltd";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const ref = useReveal<HTMLElement>();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `Nouvelle commande — ${data.service || "Service"} — GTP Nettoyage`,
          _template: "table",
          _captcha: "false",
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-primary placeholder:text-muted/60 outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20";

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden bg-white py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-accent/8 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-5 lg:px-8">
        {/* Info */}
        <div className="lg:col-span-2">
          <p className="gsap-reveal text-sm font-bold uppercase tracking-[0.2em] text-cyan">
            Contact & commandes
          </p>
          <h2 className="gsap-reveal mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
            Commandez en 2 minutes
          </h2>
          <p className="gsap-reveal mt-4 text-lg leading-relaxed text-muted">
            Décrivez votre besoin — pressing, collecte de linge ou nettoyage —
            et nous revenons vers vous très rapidement avec une confirmation.
          </p>

          <ul className="mt-9 space-y-5">
            {[
              {
                icon: Mail,
                label: "Email",
                value: EMAIL,
                href: `mailto:${EMAIL}`,
              },
              {
                icon: Phone,
                label: "Téléphone",
                value: "Sur demande",
                href: "#contact",
              },
              {
                icon: MapPin,
                label: "Zone de service",
                value: "Collecte & livraison à domicile",
                href: "#contact",
              },
            ].map((c) => (
              <li key={c.label} className="gsap-reveal">
                <a href={c.href} className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-primary ring-1 ring-line transition-colors group-hover:bg-accent group-hover:text-white">
                    <c.icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                      {c.label}
                    </span>
                    <span className="font-semibold text-primary group-hover:text-accent">
                      {c.value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="gsap-reveal mt-10 rounded-2xl bg-gradient-to-br from-primary to-primary-light p-6 text-white shadow-xl">
            <p className="font-display text-lg font-bold">Service express 24h</p>
            <p className="mt-1 text-sm text-white/75">
              Besoin urgent ? Mentionnez « Express » dans votre message et votre
              commande devient prioritaire.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="gsap-reveal lg:col-span-3">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-cream p-7 shadow-xl shadow-primary/5 ring-1 ring-line sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="nom" className="mb-1.5 block text-sm font-semibold">
                  Nom complet *
                </label>
                <input
                  id="nom"
                  name="nom"
                  required
                  placeholder="Jean Dupont"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="jean@exemple.com"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="telephone" className="mb-1.5 block text-sm font-semibold">
                  Téléphone
                </label>
                <input
                  id="telephone"
                  name="telephone"
                  type="tel"
                  placeholder="+1 514 000 0000"
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="service" className="mb-1.5 block text-sm font-semibold">
                  Service souhaité *
                </label>
                <select id="service" name="service" required className={inputCls}>
                  <option value="">Choisir un service…</option>
                  <option>Pressing & Blanchisserie</option>
                  <option>Repassage</option>
                  <option>Nettoyage résidentiel</option>
                  <option>Bureaux & commerces</option>
                  <option>Après construction</option>
                  <option>Autre demande</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
                  Votre demande *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Décrivez votre besoin : quantité de linge, adresse de collecte, date souhaitée…"
                  className={`${inputCls} resize-none`}
                />
              </div>
            </div>

            {/* honeypot anti-spam */}
            <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent py-4 font-bold text-white shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:bg-accent-hover disabled:translate-y-0 disabled:opacity-60 sm:w-auto sm:px-10"
            >
              {status === "sending" ? (
                <>
                  <LoaderCircle className="h-5 w-5 animate-spin" /> Envoi en cours…
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" /> Envoyer ma commande
                </>
              )}
            </button>

            {status === "sent" && (
              <p className="mt-5 flex items-center gap-2 rounded-xl bg-accent-light px-4 py-3 text-sm font-semibold text-accent-hover">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                Merci ! Votre demande a bien été envoyée. Nous vous répondrons
                très vite.
              </p>
            )}
            {status === "error" && (
              <p className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                Une erreur est survenue. Écrivez-nous directement à{" "}
                <a href={`mailto:${EMAIL}`} className="underline">
                  {EMAIL}
                </a>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
