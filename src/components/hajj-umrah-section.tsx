"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Star,
  CheckCircle2,
  Shield,
  Users,
  Globe,
  ArrowRight,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const subServices = [
  "Complete Hajj Packages",
  "Umrah Services",
  "Visa Processing",
  "Travel Arrangements",
  "Accommodation Booking",
  "Group & Individual Packages",
];

const keyFeatures = [
  {
    icon: Shield,
    title: "Government-Approved Packages",
    description: "All our Hajj and Umrah packages are fully approved by the Government of Bangladesh.",
  },
  {
    icon: Users,
    title: "Experienced Guides",
    description: "Our knowledgeable guides accompany you throughout your spiritual journey.",
  },
  {
    icon: Star,
    title: "Affordable Pricing",
    description: "Competitive packages designed to suit various budgets without compromising quality.",
  },
  {
    icon: Globe,
    title: "End-to-End Support",
    description: "From visa application to return — we handle every detail of your pilgrimage.",
  },
];

export default function HajjUmrahSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hajj-umrah" ref={ref} className="py-16 sm:py-20 lg:py-24 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #1B5E20 100%)" }}>
      {/* Decorative Islamic-inspired pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,0.1) 35px, rgba(255,255,255,0.1) 36px),
            repeating-linear-gradient(-45deg, transparent, transparent 35px, rgba(255,255,255,0.1) 35px, rgba(255,255,255,0.1) 36px)`,
        }} />
      </div>

      {/* Floating decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-20"
        >
          <Star className="w-16 h-16 text-[#D4AF37]/10" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-20 left-16"
        >
          <Heart className="w-12 h-12 text-[#D4AF37]/10" />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider mb-4 font-[family-name:var(--font-inter)]" style={{ color: "#D4AF37" }}>
              <Star className="w-4 h-4" />
              Hajj &amp; Umrah
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 font-[family-name:var(--font-poppins)] leading-tight">
              Hajj &amp; Umrah —{" "}
              <span style={{ color: "#D4AF37" }}>Your Spiritual Journey, Our Responsibility</span>
            </h2>
            <p className="text-white/80 mb-8 leading-relaxed font-[family-name:var(--font-inter)]">
              Fulfill your sacred duty with complete peace of mind. Home To Abroad
              offers comprehensive Hajj and Umrah packages with visa processing,
              travel arrangements, comfortable accommodation, and experienced
              guidance — all under one roof.
            </p>

            {/* Sub Services */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {subServices.map((service) => (
                <div key={service} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "#D4AF37" }} />
                  <span className="text-sm text-white/90 font-[family-name:var(--font-inter)]">
                    {service}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Button
              onClick={scrollToContact}
              size="lg"
              className="font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all text-base"
              style={{ backgroundColor: "#D4AF37", color: "#1B5E20" }}
            >
              <Star className="w-4 h-4 mr-2" />
              Book Your Hajj/Umrah Package
            </Button>
          </motion.div>

          {/* Key Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {keyFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: "rgba(212, 175, 55, 0.2)" }}
                  >
                    <Icon className="w-6 h-6" style={{ color: "#D4AF37" }} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2 font-[family-name:var(--font-poppins)]">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed font-[family-name:var(--font-inter)]">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}

            {/* Special callout card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="sm:col-span-2 rounded-2xl p-6 border border-[#D4AF37]/30"
              style={{ backgroundColor: "rgba(212, 175, 55, 0.1)" }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "rgba(212, 175, 55, 0.2)" }}
                >
                  <ArrowRight className="w-6 h-6" style={{ color: "#D4AF37" }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 font-[family-name:var(--font-poppins)]">
                    Limited Slots Available
                  </h3>
                  <p className="text-sm text-white/70 font-[family-name:var(--font-inter)]">
                    Book early for the upcoming Hajj season. Contact us today for
                    exclusive early-bird pricing and package details.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
