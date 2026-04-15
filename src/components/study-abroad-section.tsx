"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  GraduationCap,
  Globe,
  BookOpen,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const countries = [
  "Australia",
  "New Zealand",
  "Canada",
  "UK",
  "USA",
  "Italy",
  "Austria",
  "Czech Republic",
  "Scotland",
  "Malaysia",
];

export default function StudyAbroadSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="study-abroad" ref={ref} className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-4 font-[family-name:var(--font-inter)]">
              <GraduationCap className="w-4 h-4" />
              Study Abroad Programs
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-6 font-[family-name:var(--font-poppins)] leading-tight">
              Study Abroad —{" "}
              <span className="text-[#2F6FA5]">Unlock Global Education</span>
            </h2>
            <p className="text-[#64748b] mb-8 leading-relaxed font-[family-name:var(--font-inter)]">
              Studying abroad opens doors to world-class education, global career
              opportunities, and unforgettable cultural experiences. We help
              Bangladeshi students find the perfect university and program across
              10 countries — from Australia and Canada to Italy and Malaysia.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              <h3 className="text-lg font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">
                Benefits of Studying Abroad
              </h3>
              {[
                "Access to world-renowned universities and cutting-edge research facilities",
                "Post-graduation work permits enabling international career launch",
                "Cultural exposure and building a global professional network",
                "Higher earning potential and accelerated career growth",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#2F6FA5] flex-shrink-0 mt-0.5" />
                  <span className="text-[#475569] text-sm font-[family-name:var(--font-inter)]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Countries available */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-5 h-5 text-[#F59E0B]" />
                <h4 className="font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">
                  Countries We Serve
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {countries.map((country) => (
                  <span
                    key={country}
                    className="px-3 py-1.5 rounded-lg bg-[#2F6FA5]/5 text-sm text-[#2F6FA5] font-medium font-[family-name:var(--font-inter)]"
                  >
                    {country}
                  </span>
                ))}
              </div>
            </div>

            {/* Intake Timeline */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-[#F59E0B]" />
                <h4 className="font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">
                  Major Intake Periods
                </h4>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { month: "January", label: "Winter Intake" },
                  { month: "May", label: "Summer Intake" },
                  { month: "September", label: "Fall Intake" },
                ].map((intake) => (
                  <div
                    key={intake.month}
                    className="text-center p-3 rounded-xl bg-[#2F6FA5]/5"
                  >
                    <div className="text-sm font-bold text-[#2F6FA5] font-[family-name:var(--font-poppins)]">
                      {intake.month}
                    </div>
                    <div className="text-xs text-[#64748b] font-[family-name:var(--font-inter)]">
                      {intake.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all"
            >
              Get Free Counseling Session
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/study-abroad.png"
                alt="Study abroad"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2F6FA5]/30 to-transparent" />
            </div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 border border-slate-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">
                    500+
                  </div>
                  <div className="text-xs text-[#64748b] font-[family-name:var(--font-inter)]">
                    Partner Universities
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Scholarship Callout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="absolute -top-4 -right-4 bg-[#F59E0B] text-white rounded-2xl shadow-xl p-4 max-w-[200px]"
            >
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5" />
                <span className="font-bold text-sm font-[family-name:var(--font-poppins)]">
                  Scholarships
                </span>
              </div>
              <p className="text-xs text-white/90 font-[family-name:var(--font-inter)]">
                Up to 100% tuition coverage available for eligible students
              </p>
            </motion.div>

            {/* Globe decoration */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-4 left-4 w-10 h-10 rounded-full bg-[#4DA3D9]/20 flex items-center justify-center"
            >
              <Globe className="w-5 h-5 text-[#4DA3D9]" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
