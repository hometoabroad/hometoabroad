"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Briefcase,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Target,
  FileCheck,
  BadgeCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const countryComparison = [
  { aspect: "Processing Time", australia: "6-12 months", canada: "6-12 months", uk: "3-6 months", nz: "4-6 months" },
  { aspect: "Min IELTS Score", australia: "6.0", canada: "6.5", uk: "6.0-7.0", nz: "6.0" },
  { aspect: "Work Rights", australia: "20 hrs/week", canada: "20 hrs/week", uk: "20 hrs/week", nz: "20 hrs/week" },
  { aspect: "PR Pathway", australia: "Points-based", canada: "Express Entry", uk: "ILR (5 yrs)", nz: "SMC Points" },
];

export default function MigrationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="migration" ref={ref} className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/migration.png"
                alt="Skilled migration"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2F6FA5]/30 to-transparent" />
            </div>

            {/* Floating cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-slate-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#2F6FA5]/10 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-[#2F6FA5]" />
                </div>
                <div>
                  <div className="text-lg font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">
                    95%
                  </div>
                  <div className="text-xs text-[#64748b] font-[family-name:var(--font-inter)]">
                    Success Rate
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-3 left-6 w-10 h-10 rounded-full bg-[#F59E0B]/20 flex items-center justify-center"
            >
              <Target className="w-5 h-5 text-[#F59E0B]" />
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-4 font-[family-name:var(--font-inter)]">
              <Briefcase className="w-4 h-4" />
              Skilled Migration &amp; Work Permits
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-6 font-[family-name:var(--font-poppins)] leading-tight">
              Skilled Migration —{" "}
              <span className="text-[#2F6FA5]">Your Path to a Better Life</span>
            </h2>
            <p className="text-[#64748b] mb-8 leading-relaxed font-[family-name:var(--font-inter)]">
              Skilled migration and work permit programs offer a direct pathway to
              permanent residency and career growth in some of the world&apos;s most
              desirable countries. Our experienced consultants assess your
              eligibility and guide you through the entire process.
            </p>

            {/* Migration & Work Permit Services */}
            <div className="space-y-3 mb-8">
              <h3 className="text-lg font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">
                Services We Offer
              </h3>
              {[
                "Skilled Migration Pathways (Australia, Canada, NZ, UK)",
                "Work Permit Applications & Employer Sponsorship",
                "Post-Study Work Rights & Job Search Assistance",
                "Permanent Residency & Citizenship Applications",
                "Comprehensive Documentation & Skills Assessment",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#2F6FA5] flex-shrink-0 mt-0.5" />
                  <span className="text-[#475569] text-sm font-[family-name:var(--font-inter)]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Country Comparison Table */}
            <div className="bg-[#F8FAFC] rounded-2xl border border-slate-200 overflow-hidden mb-8">
              <div className="p-4 bg-[#2F6FA5] text-white">
                <h4 className="font-bold font-[family-name:var(--font-poppins)]">
                  Country Comparison at a Glance
                </h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="text-left p-3 font-semibold text-[#1F2937] font-[family-name:var(--font-inter)]">
                        Aspect
                      </th>
                      <th className="text-center p-3 font-semibold text-[#1F2937] font-[family-name:var(--font-inter)]">
                        🇦🇺 Australia
                      </th>
                      <th className="text-center p-3 font-semibold text-[#1F2937] font-[family-name:var(--font-inter)]">
                        🇨🇦 Canada
                      </th>
                      <th className="text-center p-3 font-semibold text-[#1F2937] font-[family-name:var(--font-inter)]">
                        🇬🇧 UK
                      </th>
                      <th className="text-center p-3 font-semibold text-[#1F2937] font-[family-name:var(--font-inter)]">
                        🇳🇿 NZ
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {countryComparison.map((row, i) => (
                      <tr key={row.aspect} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                        <td className="p-3 text-[#475569] font-medium font-[family-name:var(--font-inter)]">
                          {row.aspect}
                        </td>
                        <td className="p-3 text-center text-[#1F2937] font-[family-name:var(--font-inter)]">
                          {row.australia}
                        </td>
                        <td className="p-3 text-center text-[#1F2937] font-[family-name:var(--font-inter)]">
                          {row.canada}
                        </td>
                        <td className="p-3 text-center text-[#1F2937] font-[family-name:var(--font-inter)]">
                          {row.uk}
                        </td>
                        <td className="p-3 text-center text-[#1F2937] font-[family-name:var(--font-inter)]">
                          {row.nz}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CTA */}
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all"
            >
              Check Your Eligibility
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
