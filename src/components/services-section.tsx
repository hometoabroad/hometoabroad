"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  GraduationCap,
  Briefcase,
  Home,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: GraduationCap,
    title: "Study Abroad",
    description:
      "Unlock world-class education at top universities across the globe. We guide you through the entire admission and visa process.",
    subServices: [
      "University Admission Guidance",
      "Visa Processing & Filing",
      "Scholarship Discovery & Applications",
      "IELTS/PTE Preparation Support",
    ],
    color: "#2F6FA5",
    bgColor: "#2F6FA5",
  },
  {
    icon: Briefcase,
    title: "Skilled Migration",
    description:
      "Fast-track your career abroad with expert guidance on work permits, express entry programs, and skilled worker pathways.",
    subServices: [
      "Express Entry Programs",
      "Work Permit Applications",
      "Points-Based Assessment",
      "Job Search Assistance",
    ],
    color: "#F59E0B",
    bgColor: "#F59E0B",
  },
  {
    icon: Home,
    title: "PR & Immigration",
    description:
      "Make your dream of permanent residency a reality. We handle the complexities of immigration law so you can focus on your future.",
    subServices: [
      "Permanent Residency Applications",
      "Family Sponsorship Programs",
      "Citizenship by Naturalization",
      "Spouse & Dependent Visas",
    ],
    color: "#4DA3D9",
    bgColor: "#4DA3D9",
  },
];

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      ref={ref}
      className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
            Our Expert <span className="text-[#2F6FA5]">Services</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            Comprehensive support for every step of your international journey —
            from first consultation to settling into your new life abroad.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <Card className="group h-full bg-white border-slate-200 hover:border-transparent hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  <CardContent className="p-6 lg:p-8 flex flex-col h-full">
                    {/* Icon */}
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${service.bgColor}15` }}
                    >
                      <Icon
                        className="w-8 h-8 transition-transform duration-300 group-hover:scale-110"
                        style={{ color: service.color }}
                      />
                    </div>

                    {/* Title */}
                    <h3 className="text-xl lg:text-2xl font-bold text-[#1F2937] mb-3 font-[family-name:var(--font-poppins)]">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[#64748b] mb-6 font-[family-name:var(--font-inter)] leading-relaxed">
                      {service.description}
                    </p>

                    {/* Sub Services */}
                    <div className="space-y-3 mb-8 flex-1">
                      {service.subServices.map((sub) => (
                        <div
                          key={sub}
                          className="flex items-center gap-3"
                        >
                          <CheckCircle2
                            className="w-5 h-5 flex-shrink-0"
                            style={{ color: service.color }}
                          />
                          <span className="text-sm text-[#475569] font-[family-name:var(--font-inter)]">
                            {sub}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Learn More */}
                    <button
                      onClick={scrollToContact}
                      className="inline-flex items-center gap-2 text-sm font-semibold transition-colors group/btn"
                      style={{ color: service.color }}
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center"
        >
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 text-base shadow-lg hover:shadow-xl transition-all"
          >
            Book Free Consultation
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
