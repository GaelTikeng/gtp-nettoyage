import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import About from "@/components/About";
import Story from "@/components/Story";
import Strengths from "@/components/Strengths";
import Testimonials from "@/components/Testimonials";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez l'histoire, la mission et les valeurs de GTP Nettoyage Expert Inc. — une équipe locale fondée sur le respect, la rigueur et la fierté du travail bien fait.",
  alternates: { canonical: "/a-propos" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("À propos", "/a-propos")} />
      <PageHero
        crumb="À propos"
        badge="Notre histoire"
        image="/assets/images/team.jpeg"
        imageAlt="L'équipe GTP Nettoyage Expert au complet"
        title={
          <>
            Une équipe fondée sur la{" "}
            <span className="text-accent">fierté du travail bien fait</span>
          </>
        }
        subtitle="GTP Nettoyage Expert Inc. est née d'une conviction simple : la propreté est un métier, un engagement et une fierté — pas une simple corvée."
      />
      <Story />
      <About />
      <Strengths compact />
      <Testimonials />
      <CtaBand
        title="Envie de travailler avec nous ?"
        text="Faites connaissance avec notre équipe : demandez votre soumission gratuite, sans engagement."
      />
    </>
  );
}
