"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown, Shield, Award, Users, Globe } from "lucide-react";

export default function HeroSection() {
  const handleScrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.png"
          alt="Hero background"
          className="w-full h-full object-cover"
        />
        <div className="gradient-hero-overlay absolute inset-0" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 rounded-full bg-white/5 blur-xl"
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-40 right-20 w-32 h-32 rounded-full bg-[#F59E0B]/10 blur-xl"
          animate={{ y: [0, 15, 0], x: [0, -15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-16 h-16 rounded-full bg-[#4DA3D9]/10 blur-lg"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="text-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="mb-8"
          >
            <img
              src="/images/logo-main.png"
              alt="Home To Abroad"
              className="h-24 sm:h-28 lg:h-32 w-auto mx-auto object-contain drop-shadow-2xl"
            />
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
            <span className="text-white/90 text-sm font-medium font-[family-name:var(--font-inter)]">
              Trusted by Thousands Across Bangladesh & Beyond
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-6 font-[family-name:var(--font-poppins)]"
          >
            Start Here,{" "}
            <span className="text-[#F59E0B]">Live Global</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto mb-10 font-[family-name:var(--font-inter)]"
          >
            Your trusted partner for study abroad, skilled migration, work permits,
            tourist visas, and Hajj &amp; Umrah services. Let us take you from
            home to abroad.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <Button
              onClick={() => handleScrollTo("#contact")}
              size="lg"
              className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 text-base shadow-lg hover:shadow-xl transition-all animate-pulse-glow"
            >
              Book Free Consultation
            </Button>
            <Button
              onClick={() => handleScrollTo("#services")}
              size="lg"
              variant="outline"
              className="border-2 border-white/40 text-white hover:bg-white/10 hover:border-white/60 rounded-xl px-8 py-4 text-base font-semibold transition-all backdrop-blur-sm"
            >
              Explore Services
            </Button>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-10"
          >
            <div className="flex items-center gap-2 text-white/80">
              <Users className="w-5 h-5 text-[#F59E0B]" />
              <span className="text-sm sm:text-base font-medium font-[family-name:var(--font-inter)]">
                10,000+ Students Helped
              </span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-white/30" />
            <div className="flex items-center gap-2 text-white/80">
              <Award className="w-5 h-5 text-[#F59E0B]" />
              <span className="text-sm sm:text-base font-medium font-[family-name:var(--font-inter)]">
                95% Visa Success Rate
              </span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-white/30" />
            <div className="flex items-center gap-2 text-white/80">
              <Globe className="w-5 h-5 text-[#F59E0B]" />
              <span className="text-sm sm:text-base font-medium font-[family-name:var(--font-inter)]">
                10+ Countries
              </span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-white/30" />
            <div className="flex items-center gap-2 text-white/80">
              <Shield className="w-5 h-5 text-[#F59E0B]" />
              <span className="text-sm sm:text-base font-medium font-[family-name:var(--font-inter)]">
                Licensed Consultants
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <button
          onClick={() => handleScrollTo("#trust")}
          className="flex flex-col items-center gap-1 text-white/60 hover:text-white/90 transition-colors"
          aria-label="Scroll down"
        >
          <span className="text-xs font-medium font-[family-name:var(--font-inter)]">
            Scroll Down
          </span>
          <ChevronDown className="w-5 h-5 animate-bounce-down" />
        </button>
      </motion.div>
    </section>
  );
}
