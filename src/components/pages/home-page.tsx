"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Plane, GraduationCap, Globe, Users, Briefcase, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { countryList } from "@/lib/country-data";
import TrustSection from "@/components/trust-section";
import ProcessSection from "@/components/process-section";
import TestimonialsSection from "@/components/testimonials-section";
import FAQSection from "@/components/faq-section";
import CTABanner from "@/components/cta-banner";

const services = [
  {
    icon: GraduationCap,
    title: "Study Abroad",
    description: "World-class education across 8 countries with full application and visa support.",
    href: "/study-abroad",
    color: "#2F6FA5",
  },
  {
    icon: Briefcase,
    title: "Skilled Migration",
    description: "PR pathways and skilled migration for Australia, New Zealand, and more.",
    href: "/skilled-migration",
    color: "#F59E0B",
  },
  {
    icon: Globe,
    title: "Work Permit",
    description: "Employer-sponsored and post-study work rights for your career abroad.",
    href: "/work-permit",
    color: "#00A86B",
  },
  {
    icon: Compass,
    title: "Tourist Visa",
    description: "Hassle-free tourist, family visit, and business visa assistance.",
    href: "/tourist-visa",
    color: "#4DA3D9",
  },
  {
    icon: Users,
    title: "Hajj & Umrah",
    description: "Complete packages including visa, travel, accommodation, and guidance.",
    href: "/hajj-umrah",
    color: "#16A34A",
  },
];

const whyChooseReasons = [
  { number: "95%", label: "Visa Success Rate" },
  { number: "10K+", label: "Students Helped" },
  { number: "8+", label: "Years Experience" },
  { number: "8", label: "Countries" },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-bg.png" alt="Hero background" className="w-full h-full object-cover" />
          <div className="gradient-hero-overlay absolute inset-0" />
        </div>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-white/5 blur-xl" animate={{ y: [0, -20, 0], x: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
          <motion.div className="absolute bottom-40 right-20 w-32 h-32 rounded-full bg-[#F59E0B]/10 blur-xl" animate={{ y: [0, 15, 0], x: [0, -15, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="mb-8">
            <img src="/images/logo-main.png" alt="Home To Abroad" className="h-24 sm:h-28 lg:h-32 w-auto mx-auto object-contain drop-shadow-2xl" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
            <span className="text-white/90 text-sm font-medium font-[family-name:var(--font-inter)]">Trusted by Thousands Across Bangladesh &amp; Beyond</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-6 font-[family-name:var(--font-poppins)]">
            Start Here,{" "}
            <span className="text-[#F59E0B]">Live Global</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto mb-10 font-[family-name:var(--font-inter)]">
            Your trusted partner for study abroad, skilled migration, work permits, tourist visas, and Hajj &amp; Umrah services. Let us take you from home to abroad.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/contact">
              <Button size="lg" className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 text-base shadow-lg hover:shadow-xl transition-all animate-pulse-glow">
                Book Free Consultation
              </Button>
            </Link>
            <Button onClick={() => document.getElementById("services-overview")?.scrollIntoView({ behavior: "smooth" })} size="lg" variant="outline" className="border-2 border-white/40 text-white hover:bg-white/10 hover:border-white/60 rounded-xl px-8 py-4 text-base font-semibold transition-all backdrop-blur-sm">
              Explore Services
            </Button>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {whyChooseReasons.map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-white/80">
                <span className="text-sm sm:text-base font-bold text-[#F59E0B] font-[family-name:var(--font-poppins)]">{item.number}</span>
                <span className="text-sm sm:text-base font-medium font-[family-name:var(--font-inter)]">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <TrustSection />

      {/* Services Overview */}
      <section id="services-overview" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12 lg:mb-16">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">What We Offer</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Our <span className="text-[#2F6FA5]">Services</span>
            </h2>
            <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
              Comprehensive immigration, education, and travel solutions tailored to your goals.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link key={service.title} href={service.href}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group bg-white rounded-2xl p-6 lg:p-8 border border-slate-100 hover:shadow-xl hover:border-[#2F6FA5]/20 transition-all duration-300 cursor-pointer h-full"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#2F6FA5]/10 flex items-center justify-center mb-5 group-hover:bg-[#2F6FA5] group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-7 h-7 text-[#2F6FA5] group-hover:text-white transition-colors" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">{service.title}</h3>
                    <p className="text-sm text-[#64748b] leading-relaxed mb-4 font-[family-name:var(--font-inter)]">{service.description}</p>
                    <span className="inline-flex items-center text-sm font-semibold text-[#2F6FA5] hover:gap-2 transition-all font-[family-name:var(--font-inter)]">
                      Learn More <ArrowRight className="w-4 h-4 ml-1" />
                    </span>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Countries */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12 lg:mb-16">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Destinations</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Popular <span className="text-[#2F6FA5]">Countries</span>
            </h2>
            <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
              Explore our top destinations — each offering unique opportunities for education, work, and life abroad.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {countryList.map((country, index) => (
              <Link key={country.id} href={`/countries/${country.id}`}>
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group bg-white rounded-xl border border-slate-200 p-4 sm:p-6 hover:shadow-lg hover:border-[#2F6FA5]/30 transition-all duration-300 text-left w-full"
                >
                  <div className="text-3xl sm:text-4xl mb-3">{country.flag}</div>
                  <h3 className="text-sm sm:text-base font-bold text-[#1F2937] mb-1 font-[family-name:var(--font-poppins)]">{country.name}</h3>
                  <p className="text-xs sm:text-sm text-[#64748b] font-[family-name:var(--font-inter)] leading-snug">{country.tagline}</p>
                </motion.button>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <TestimonialsSection />
      <FAQSection />
      <CTABanner />
    </div>
  );
}
