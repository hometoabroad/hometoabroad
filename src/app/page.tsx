'use client';

import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import TrustSection from "@/components/trust-section";
import ServicesSection from "@/components/services-section";
import CountriesSection from "@/components/countries-section";
import ProcessSection from "@/components/process-section";
import StudyAbroadSection from "@/components/study-abroad-section";
import MigrationSection from "@/components/migration-section";
import MentorshipSection from "@/components/mentorship-section";
import CountryDetailsSection from "@/components/country-details-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import FAQSection from "@/components/faq-section";
import CTABanner from "@/components/cta-banner";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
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
        <MentorshipSection />
        <CountryDetailsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <FAQSection />
        <CTABanner />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
