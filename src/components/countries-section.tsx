"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const countries = [
  {
    flag: "🇨🇦",
    name: "Canada",
    tagline: "World-class education & immigration pathways",
    benefits: [
      "Post-graduation work permits up to 3 years",
      "Clear path to permanent residency",
      "Multicultural & inclusive society",
    ],
  },
  {
    flag: "🇬🇧",
    name: "United Kingdom",
    tagline: "Prestigious universities & post-study work visas",
    benefits: [
      "Graduate Route visa for 2 years",
      "World-renowned institutions",
      "Rich cultural heritage & diversity",
    ],
  },
  {
    flag: "🇦🇺",
    name: "Australia",
    tagline: "Skilled migration & student-friendly policies",
    benefits: [
      "Strong skilled migration programs",
      "High quality of life & healthcare",
      "Work while you study (20hrs/week)",
    ],
  },
  {
    flag: "🇺🇸",
    name: "United States",
    tagline: "Global opportunities & diverse culture",
    benefits: [
      "Top-ranked universities worldwide",
      "Optional Practical Training (OPT)",
      "Diverse career opportunities",
    ],
  },
];

export default function CountriesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="countries" ref={ref} className="relative py-16 sm:py-20 lg:py-24">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/countries-hero.png"
          alt="Countries background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e3a5f]/90 via-[#2F6FA5]/85 to-[#1e3a5f]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">
            Top Destinations
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-[family-name:var(--font-poppins)]">
            Your Dream Destinations{" "}
            <span className="text-[#F59E0B]">Await</span>
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            Explore the most popular study and migration destinations chosen by
            thousands of our successful clients.
          </p>
        </motion.div>

        {/* Country Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map((country, index) => (
            <motion.div
              key={country.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl p-6 hover:bg-white/15 hover:border-[#F59E0B]/60 transition-all duration-300 hover:shadow-xl hover:shadow-black/20"
            >
              {/* Flag */}
              <div className="text-5xl mb-4">{country.flag}</div>

              {/* Name */}
              <h3 className="text-xl font-bold text-white mb-2 font-[family-name:var(--font-poppins)]">
                {country.name}
              </h3>

              {/* Tagline */}
              <p className="text-sm text-white/70 mb-5 font-[family-name:var(--font-inter)]">
                {country.tagline}
              </p>

              {/* Benefits */}
              <div className="space-y-2.5 mb-6">
                {country.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white/85 font-[family-name:var(--font-inter)]">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Explore Button */}
              <Button
                variant="outline"
                className="w-full border-[#F59E0B] text-[#F59E0B] hover:bg-[#F59E0B] hover:text-white rounded-lg font-semibold text-sm transition-all"
              >
                Explore
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
