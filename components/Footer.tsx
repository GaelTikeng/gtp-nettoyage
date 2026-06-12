import Image from "next/image";
import { Mail, ArrowUp } from "lucide-react";

const nav = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/processus", label: "Processus" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm text-center md:text-left">
            <div className="flex items-center justify-center gap-3 md:justify-start">
              <span className="rounded-xl bg-white p-1.5">
                <Image
                  src="/logo.png"
                  alt="GTP Nettoyage Expert Inc."
                  width={52}
                  height={36}
                  className="h-9 w-auto"
                />
              </span>
              <span className="font-display text-base font-bold leading-tight">
                GTP NETTOYAGE
                <span className="block text-[10px] font-semibold tracking-[0.25em] text-accent">
                  EXPERT INC.
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              Pressing, blanchisserie et nettoyage professionnel. Collecte et
              livraison à domicile — la propreté, notre expertise.
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Pied de page">
            <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm font-medium md:flex-col md:gap-y-3.5">
              {nav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/70 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="text-center md:text-right">
            <p className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Commandes & devis
            </p>
            <a
              href="mailto:gael@nyota.ltd"
              className="mt-2 inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4" /> gael@nyota.ltd
            </a>
            <div className="mt-5">
              <a
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowUp className="h-4 w-4" /> Haut de page
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
          <p>
            © {new Date().getFullYear()} GTP Nettoyage Expert Inc. — Tous droits
            réservés.
          </p>
          <p>
            Propulsé par <span className="text-accent">Nyota</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
