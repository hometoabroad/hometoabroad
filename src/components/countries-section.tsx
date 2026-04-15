"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const countries = [
  {
    flag: "🇦🇺",
    name: "Australia",
    tagline: "World-class education & skilled migration",
    benefits: [
      "Strong skilled migration programs",
      "Post-study work visa (2-4 years)",
      "High quality of life & healthcare",
    ],
  },
  {
    flag: "🇳🇿",
    name: "New Zealand",
    tagline: "Quality living & work opportunities",
    benefits: [
      "Peaceful & safe environment",
      "Work-study balance",
      "Pathway to residency",
    ],
  },
  {
    flag: "🇨🇦",
    name: "Canada",
    tagline: "Post-study work & PR pathways",
    benefits: [
      "Express Entry fast-track PR",
      "Post-graduation work permit (3 years)",
      "Multicultural & inclusive society",
    ],
  },
  {
    flag: "🇬🇧",
    name: "United Kingdom",
    tagline: "Prestigious universities & graduate route",
    benefits: [
      "Graduate Route visa (2 years)",
      "World-renowned institutions",
      "Shorter master's programs (1 year)",
    ],
  },
  {
    flag: "🇺🇸",
    name: "United States",
    tagline: "Global opportunities & OPT",
    benefits: [
      "Top-ranked universities worldwide",
      "OPT: 1-3 years work authorization",
      "Diverse career opportunities",
    ],
  },
  {
    flag: "🇮🇹",
    name: "Italy",
    tagline: "European lifestyle & affordable education",
    benefits: [
      "Affordable tuition fees",
      "Rich cultural heritage",
      "Schengen visa access",
    ],
  },
  {
    flag: "🇦🇹",
    name: "Austria",
    tagline: "High-quality education in heart of Europe",
    benefits: [
      "Low tuition fees at public universities",
      "Central European location",
      "Strong research opportunities",
    ],
  },
  {
    flag: "🇨🇿",
    name: "Czech Republic",
    tagline: "Affordable European education",
    benefits: [
      "Very affordable living costs",
      "English-taught programs",
      "Growing tech & business hub",
    ],
  },
  {
    flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    name: "Scotland",
    tagline: "Rich heritage & world-class universities",
    benefits: [
      "Top universities (Edinburgh, Glasgow)",
      "Post-study work visa (2 years)",
      "Stunning natural landscapes",
    ],
  },
  {
    flag: "🇲🇾",
    name: "Malaysia",
    tagline: "Affordable quality education in Asia",
    benefits: [
      "Affordable tuition & living costs",
      "English-speaking environment",
      "Fast-growing economy",
    ],
  },
];

export default function CountriesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToDetails = () => {
    const el = document.querySelector("#country-details");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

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
            Explore 10 amazing countries for study, work, migration, and travel
            — handpicked for Bangladeshi students and professionals.
          </p>
        </motion.div>

        {/* Country Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {countries.map((country, index) => (
            <motion.div
              key={country.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-2xl p-5 lg:p-6 hover:bg-white/15 hover:border-[#F59E0B]/60 transition-all duration-300 hover:shadow-xl hover:shadow-black/20"
            >
              {/* Flag */}
              <div className="text-4xl lg:text-5xl mb-3">{country.flag}</div>

              {/* Name */}
              <h3 className="text-base lg:text-lg font-bold text-white mb-1 font-[family-name:var(--font-poppins)]">
                {country.name}
              </h3>

              {/* Tagline */}
              <p className="text-xs text-white/70 mb-4 font-[family-name:var(--font-inter)] leading-relaxed">
                {country.tagline}
              </p>

              {/* Benefits */}
              <div className="space-y-2 mb-4">
                {country.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-white/85 font-[family-name:var(--font-inter)] leading-relaxed">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Explore Button */}
              <Button
                variant="outline"
                size="sm"
                className="w-full border-[#F59E0B] text-[#F59E0B] hover:bg-[#F59E0B] hover:text-white rounded-lg font-semibold text-xs transition-all py-2"
                onClick={scrollToDetails}
              >
                Explore
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
