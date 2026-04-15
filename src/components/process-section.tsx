"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  MessageSquare,
  FileSearch,
  MapPin,
  FileText,
  Send,
  PartyPopper,
} from "lucide-react";

const steps = [
  {
    number: 1,
    icon: MessageSquare,
    title: "Free Consultation",
    description: "Book your free session with our expert consultants to discuss your study, migration, or travel goals.",
  },
  {
    number: 2,
    icon: FileSearch,
    title: "Profile Assessment",
    description: "We thoroughly evaluate your education, experience, and eligibility to find the best pathway for you.",
  },
  {
    number: 3,
    icon: MapPin,
    title: "Pathway Selection",
    description: "Choose the right service and destination — study abroad, skilled migration, work permit, tourist visa, or Hajj & Umrah.",
  },
  {
    number: 4,
    icon: FileText,
    title: "Document Preparation",
    description: "Our team guides you through all paperwork, ensuring every document meets the specific requirements.",
  },
  {
    number: 5,
    icon: Send,
    title: "Application Submission",
    description: "We handle the entire application process, from forms to submissions, keeping you informed at every stage.",
  },
  {
    number: 6,
    icon: PartyPopper,
    title: "Success & Beyond!",
    description: "Visa approved! We continue to support you with pre-departure briefing, travel arrangements, and post-arrival assistance.",
  },
];

export default function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" ref={ref} className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
            Your Journey in{" "}
            <span className="text-[#2F6FA5]">6 Simple Steps</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            A streamlined, transparent process designed to make your
            international dreams a reality — whatever your goal may be.
          </p>
        </motion.div>

        {/* Steps - Horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Desktop connector line */}
          <div className="hidden lg:block absolute top-16 left-[8%] right-[8%] h-0.5 border-t-2 border-dashed border-[#2F6FA5]/30" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative text-center group"
                >
                  {/* Mobile connector line */}
                  {index < steps.length - 1 && (
                    <div className="sm:hidden absolute left-1/2 top-16 w-0.5 h-full border-l-2 border-dashed border-[#2F6FA5]/20 -translate-x-1/2" />
                  )}

                  {/* Step Number Circle */}
                  <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2F6FA5] text-white text-xl font-bold mb-5 font-[family-name:var(--font-poppins)] shadow-lg shadow-[#2F6FA5]/25 group-hover:scale-110 transition-transform z-10">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#2F6FA5]/10 mb-4 group-hover:bg-[#2F6FA5]/20 transition-colors">
                    <Icon className="w-6 h-6 text-[#2F6FA5]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#64748b] font-[family-name:var(--font-inter)] leading-relaxed max-w-[220px] mx-auto">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
