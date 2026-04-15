"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Plane,
  CheckCircle2,
  Clock,
  Shield,
  FileText,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Clock,
    title: "Fast-Track Processing",
    description: "Get your tourist visa processed quickly with our expedited service.",
  },
  {
    icon: Shield,
    title: "Expert Guidance",
    description: "Experienced consultants ensure your application is strong and complete.",
  },
  {
    icon: CheckCircle2,
    title: "High Approval Rate",
    description: "Our thorough preparation leads to consistently high visa approval rates.",
  },
  {
    icon: FileText,
    title: "Documentation Support",
    description: "Complete help with all paperwork, forms, and supporting documents.",
  },
];

const visaTypes = [
  "Tourist Visas",
  "Family Visit Visas",
  "Business Visit Visas",
  "Transit Visas",
  "Multi-Entry Visas",
];

export default function TouristVisaSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="tourist-visa" ref={ref} className="py-16 sm:py-20 lg:py-24 bg-[#F0F7FD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-4 font-[family-name:var(--font-inter)]">
              <Plane className="w-4 h-4" />
              Tourist & Visit Visas
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-6 font-[family-name:var(--font-poppins)] leading-tight">
              Tourist &amp; Visit Visas —{" "}
              <span className="text-[#2F6FA5]">Travel With Confidence</span>
            </h2>
            <p className="text-[#64748b] mb-8 leading-relaxed font-[family-name:var(--font-inter)]">
              Planning to travel abroad for tourism, visiting family, or business?
              Our expert visa consultants make the process smooth and hassle-free.
              We handle everything from documentation to submission, so you can
              focus on planning your trip.
            </p>

            {/* Visa Types */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
                Visa Types We Handle
              </h3>
              <div className="flex flex-wrap gap-3">
                {visaTypes.map((type) => (
                  <span
                    key={type}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm text-[#475569] font-medium font-[family-name:var(--font-inter)] hover:border-[#2F6FA5] hover:text-[#2F6FA5] transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    {type}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all"
            >
              Apply for Tourist Visa
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg hover:border-[#2F6FA5]/20 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#2F6FA5]/10 flex items-center justify-center mb-4 group-hover:bg-[#2F6FA5] group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-6 h-6 text-[#2F6FA5] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)]">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
