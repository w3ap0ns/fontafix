import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ServiceFlow } from "@/components/ServiceFlow";
import { WhyUs } from "@/components/WhyUs";
import { Testimonials } from "@/components/Testimonials";
import { FinalCTA } from "@/components/FinalCTA";
import { WhatsAppFAB } from "@/components/WhatsAppFAB";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Header />
      <Hero />
      <ServiceFlow />
      <WhyUs />
      <Testimonials />
      <FinalCTA />
      <WhatsAppFAB />
    </main>
  );
}
