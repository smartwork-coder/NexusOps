'use client'

import { Hero } from "@/components/hero";
import { Leva } from "leva";
import { FeatureShowcaseSection } from "@/components/landing/feature-showcase-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { IntegrationsSection } from "@/components/landing/integrations-section";
import { FooterSection } from "@/components/landing/footer-section";
import { GL } from "@/components/gl";
import { ContactSection } from "@/components/landing/contact-section"; 

export default function Home() {
  return (
    <main className="relative w-full">
      {/* Background Canvas */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <GL hovering={false} />
        {/* Subtle dark gradient overlay to maintain high contrast for text */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black pointer-events-none" />
      </div>

      <Hero />
      <div className="relative z-20 overflow-hidden">
        <FeatureShowcaseSection />
        <IntegrationsSection />
        <PricingSection />
        <ContactSection />
        <FooterSection />
      </div>
      <Leva hidden />
    </main>
  );
}
