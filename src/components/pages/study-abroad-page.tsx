"use client";

import { motion } from "framer-motion";
import { useRouter } from "@/lib/router";
import { countryList } from "@/lib/country-data";
import PageHero from "./page-hero";
import {
  GraduationCap,
  BookOpen,
  Award,
  Globe,
  FileText,
  Send,
  Heart,
  DollarSign,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  { icon: GraduationCap, title: "World-Class Education", description: "Access top-ranked universities and colleges with globally recognized degrees that open doors worldwide." },
  { icon: Award, title: "Career Opportunities", description: "Gain international work experience and build a global professional network for long-term career growth." },
  { icon: Globe, title: "Cultural Exposure", description: "Immerse yourself in diverse cultures, languages, and perspectives that broaden your worldview." },
  { icon: DollarSign, title: "Scholarship Options", description: "We help you discover and apply for scholarships, grants, and financial aid to reduce costs." },
];

const servicesOffered = [
  { icon: BookOpen, title: "University Selection", description: "Expert guidance to find the best-fit universities and programs based on your profile, goals, and budget." },
  { icon: FileText, title: "Application Support", description: "Complete assistance with applications, SOPs, recommendation letters, and document preparation." },
  { icon: Award, title: "Scholarship Guidance", description: "Identify and apply for merit-based and need-based scholarships to fund your education." },
  { icon: Send, title: "Visa Processing", description: "End-to-end visa application support with thorough documentation and mock interview preparation." },
  { icon: Heart, title: "Pre-Departure Orientation", description: "Comprehensive briefing on what to expect, what to pack, accommodation, and settling in." },
];

const intakeTimeline = [
  { month: "January / February", label: "Fall Intake", popular: true },
  { month: "July / August", label: "Spring Intake", popular: true },
  { month: "September / October", label: "Summer Intake", popular: false },
];

export default function StudyAbroadPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHero
        title="Study Abroad Programs"
        subtitle="Pursue your education at world-class universities across 8 countries with our expert guidance."
        breadcrumbs={[
          { label: "Home", page: "home" },
          { label: "Study Abroad" },
        ]}
      />

      {/* Benefits */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12 lg:mb-16">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Why Study Abroad</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Transform Your Future With <span className="text-[#2F6FA5]">Global Education</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div key={benefit.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-[#2F6FA5]/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-[#2F6FA5]" />
                  </div>
                  <h3 className="text-base font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">{benefit.title}</h3>
                  <p className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)]">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Countries Available */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Countries We <span className="text-[#2F6FA5]">Serve</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {countryList.map((country, index) => (
              <motion.button key={country.id} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.05 }} onClick={() => navigate(`country-${country.id}` as any)} className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200 hover:shadow-md hover:border-[#2F6FA5]/30 transition-all text-center">
                <div className="text-3xl mb-2">{country.flag}</div>
                <div className="text-sm font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">{country.name}</div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12 lg:mb-16">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Our Support</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Complete <span className="text-[#2F6FA5]">Study Abroad</span> Services
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesOffered.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="flex gap-4 p-5 rounded-xl bg-[#F8FAFC] border border-slate-100">
                  <div className="w-10 h-10 rounded-lg bg-[#2F6FA5]/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#2F6FA5]" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1F2937] mb-1 font-[family-name:var(--font-poppins)]">{service.title}</h3>
                    <p className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)]">{service.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Intake Timeline */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Plan Ahead</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Intake <span className="text-[#2F6FA5]">Timeline</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {intakeTimeline.map((intake, index) => (
              <motion.div key={intake.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="bg-white rounded-xl p-6 border border-slate-200 text-center relative overflow-hidden">
                {intake.popular && (
                  <div className="absolute top-0 right-0 bg-[#F59E0B] text-white text-xs font-bold px-3 py-1 rounded-bl-lg font-[family-name:var(--font-inter)]">
                    Popular
                  </div>
                )}
                <CalendarDays className="w-8 h-8 text-[#2F6FA5] mx-auto mb-3" />
                <h3 className="text-lg font-bold text-[#1F2937] mb-1 font-[family-name:var(--font-poppins)]">{intake.label}</h3>
                <p className="text-sm text-[#64748b] font-[family-name:var(--font-inter)]">{intake.month}</p>
                <p className="text-xs text-[#94a3b8] mt-2 font-[family-name:var(--font-inter)]">Apply 3-6 months before intake</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-[#2F6FA5] to-[#3B7FC0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <GraduationCap className="w-12 h-12 text-[#F59E0B] mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-[family-name:var(--font-poppins)]">Ready to Study Abroad?</h2>
            <p className="text-lg text-white/80 mb-8 font-[family-name:var(--font-inter)]">Get a free counseling session with our expert advisors. We will help you find the right program, university, and country for your goals.</p>
            <Button onClick={() => navigate("contact")} size="lg" className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all">
              Get Free Counseling <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
