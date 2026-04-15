"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/splash-screen";
import LeadCapture from "@/components/lead-capture-section";
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import TrustSection from "@/components/trust-section";
import ServicesSection from "@/components/services-section";
import CountriesSection from "@/components/countries-section";
import ProcessSection from "@/components/process-section";
import StudyAbroadSection from "@/components/study-abroad-section";
import MigrationSection from "@/components/migration-section";
import TouristVisaSection from "@/components/tourist-visa-section";
import HajjUmrahSection from "@/components/hajj-umrah-section";
import CountryDetailsSection from "@/components/country-details-section";
import FounderSection from "@/components/founder-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import FAQSection from "@/components/faq-section";
import CTABanner from "@/components/cta-banner";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

function getSessionFlags(): { splashSeen: boolean; leadCaptured: boolean } {
  if (typeof window === "undefined") return { splashSeen: false, leadCaptured: false };
  return {
    splashSeen: sessionStorage.getItem("splashSeen") === "true",
    leadCaptured: sessionStorage.getItem("leadCaptured") === "true",
  };
}

export default function Home() {
  const flags = getSessionFlags();

  const [showSplash, setShowSplash] = useState(!flags.splashSeen);
  const [showLeadCapture, setShowLeadCapture] = useState(
    flags.splashSeen && !flags.leadCaptured
  );

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
    const leadCaptured = sessionStorage.getItem("leadCaptured");
    if (!leadCaptured) {
      setTimeout(() => setShowLeadCapture(true), 500);
    }
  }, []);

  const handleLeadCaptureClose = useCallback(() => {
    setShowLeadCapture(false);
    sessionStorage.setItem("leadCaptured", "true");
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>
      <AnimatePresence>
        {showLeadCapture && <LeadCapture onClose={handleLeadCaptureClose} />}
      </AnimatePresence>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <TrustSection />
          <ServicesSection />
          <CountriesSection />
          <ProcessSection />
          <StudyAbroadSection />
          <MigrationSection />
          <TouristVisaSection />
          <HajjUmrahSection />
          <CountryDetailsSection />
          <FounderSection />
          <WhyChooseSection />
          <TestimonialsSection />
          <FAQSection />
          <CTABanner />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
