/**
 * CHILL OUT ARCADE Landing Page
 * Main page component that assembles all sections into a cohesive landing page
 * Features 90s arcade aesthetic with smooth scroll navigation
 */

import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ActivitiesSection } from "@/components/ActivitiesSection";
import { PricingSection } from "@/components/PricingSection";
import { GallerySection } from "@/components/GallerySection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingBookButton } from "@/components/FloatingBookButton";

export default function Home() {
  return (
    <>
      {/* Fixed navigation header */}
      <Header />

      {/* Main content sections - each with unique ID for smooth scroll */}
      <main>
        {/* Hero: Full-screen intro with neon effects and CTAs */}
        <HeroSection />

        {/* Activities: 4-card grid showcasing arcade, laser tag, VR, mini golf */}
        <ActivitiesSection />

        {/* Pricing: 3-tier pricing with Player 1, Player 2, Party Mode options */}
        <PricingSection />

        {/* Gallery: CRT-styled image placeholder grid */}
        <GallerySection />

        {/* About: Story section with achievement milestones */}
        <AboutSection />

        {/* Contact: Hours, location, and contact information */}
        <ContactSection />
      </main>

      {/* Footer with newsletter signup and credits */}
      <Footer />

      {/* Floating book now button with booking modal */}
      <FloatingBookButton />
    </>
  );
}
