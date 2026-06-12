import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Strengths from "@/components/Strengths";
import Testimonials from "@/components/Testimonials";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <Services preview />
      <Strengths />
      <Testimonials />
      <CtaBand />
    </>
  );
}
