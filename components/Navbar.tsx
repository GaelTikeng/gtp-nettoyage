"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/a-propos", label: "À propos" },
  { href: "/processus", label: "Processus" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* close mobile menu on navigation */
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  /* Subpages have a dark navy hero → use light text until scrolled */
  const onDark = pathname !== "/" && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-white/90 shadow-lg shadow-primary/5 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span
            className={`rounded-xl p-1 transition-colors ${
              onDark ? "bg-white shadow-lg" : "bg-transparent"
            }`}
          >
            <Image
              src="/logo.png"
              alt="GTP Nettoyage Expert Inc."
              width={56}
              height={40}
              className="h-9 w-auto"
              priority
            />
          </span>
          <span
            className={`hidden font-display text-sm font-bold leading-tight sm:block ${
              onDark ? "text-white" : "text-primary"
            }`}
          >
            GTP NETTOYAGE
            <span className="block text-[10px] font-semibold tracking-[0.25em] text-accent">
              EXPERT INC.
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`relative pb-1 text-sm font-medium transition-colors hover:text-accent ${
                  isActive(l.href)
                    ? "text-accent"
                    : onDark
                      ? "text-white/85"
                      : "text-primary/80"
                }`}
              >
                {l.label}
                {isActive(l.href) && (
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-accent" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="pulse-ring rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Soumission gratuite
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`rounded-lg p-2 lg:hidden ${
            onDark ? "text-white" : "text-primary"
          }`}
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden bg-white/95 backdrop-blur-md transition-all duration-300 lg:hidden ${
          open ? "max-h-[28rem] border-t border-line shadow-xl" : "max-h-0"
        }`}
      >
        <ul className="space-y-1 px-5 py-4">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`block rounded-lg px-3 py-2.5 font-medium ${
                  isActive(l.href)
                    ? "bg-accent-light text-accent-hover"
                    : "text-primary hover:bg-accent-light hover:text-accent-hover"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-white"
            >
              <Phone className="h-4 w-4" /> Soumission gratuite
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
