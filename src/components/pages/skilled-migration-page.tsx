"use client";

import { motion } from "framer-motion";
import { useRouter } from "@/lib/router";
import { getCountryById } from "@/lib/country-data";
import PageHero from "./page-hero";
import {
  Briefcase,
  CheckCircle,
  Globe,
  Shield,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const migrationCountries = [
  {
    id: "australia",
    flag: "🇦🇺",
    name: "Australia",
    pathways: ["Skilled Independent Visa (189)", "Skilled Nominated Visa (190)", "Skilled Work Regional (491)"],
  },
  {
    id: "new-zealand",
    flag: "🇳🇿",
    name: "New Zealand",
    pathways: ["Skilled Migrant Category", "Work to Residence", "Essential Skills Work Visa"],
  },
];

const steps = [
  { step: "1", title: "Profile Assessment", description: "We evaluate your education, work experience, language skills, and age to determine eligibility." },
  { step: "2", title: "Skills Assessment", description: "Get your qualifications and skills assessed by the relevant authority for your destination." },
  { step: "3", title: "Expression of Interest", description: "Submit your EOI / profile with your points score and wait for invitation." },
  { step: "4", title: "Visa Application", description: "Once invited, we prepare and submit your complete visa application with all supporting documents." },
  { step: "5", title: "PR & Settlement", description: "Upon approval, we help with pre-departure planning, settlement, and post-landing support." },
];

const eligibilityItems = [
  "Age: Typically under 45 years",
  "Education: Minimum diploma or bachelor's degree",
  "Work Experience: 1-3+ years in a skilled occupation",
  "Language: IELTS 6.0+ or equivalent",
  "Points Test: Must meet minimum points threshold",
  "Health & Character: Medical and police clearance",
];

export default function SkilledMigrationPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHero
        title="Skilled Migration"
        subtitle="Permanent residency pathways for skilled professionals seeking to build a new life abroad."
        breadcrumbs={[
          { label: "Home", page: "home" },
          { label: "Skilled Migration" },
        ]}
        gradient="from-[#1a4a7a] to-[#2F6FA5]"
      />

      {/* What is Skilled Migration */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Overview</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
                What is <span className="text-[#2F6FA5]">Skilled Migration</span>?
              </h2>
              <p className="text-[#475569] leading-relaxed mb-4 font-[family-name:var(--font-inter)]">
                Skilled migration is a pathway for qualified professionals to obtain permanent residency in a foreign country based on their skills, education, and work experience. Countries like Australia and New Zealand use points-based systems to select candidates who can contribute to their economy.
              </p>
              <p className="text-[#475569] leading-relaxed font-[family-name:var(--font-inter)]">
                At Home To Abroad, we specialize in guiding professionals through the entire skilled migration process — from initial eligibility assessment to visa approval and settlement support.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="grid grid-cols-2 gap-4">
              {[
                { icon: Globe, label: "10,000+ PR Applications" },
                { icon: TrendingUp, label: "95% Success Rate" },
                { icon: Shield, label: "Licensed Consultants" },
                { icon: Briefcase, label: "50+ Occupation Categories" },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="bg-[#F8FAFC] rounded-xl p-5 border border-slate-100 text-center">
                    <Icon className="w-8 h-8 text-[#2F6FA5] mx-auto mb-2" />
                    <p className="text-sm font-semibold text-[#1F2937] font-[family-name:var(--font-inter)]">{item.label}</p>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Available Pathways */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Destinations</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Migration <span className="text-[#2F6FA5]">Pathways by Country</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {migrationCountries.map((country, index) => (
              <motion.div key={country.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="bg-white rounded-2xl p-6 lg:p-8 border border-slate-200 hover:shadow-lg transition-shadow">
                <div className="text-3xl mb-3">{country.flag}</div>
                <h3 className="text-xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">{country.name}</h3>
                <ul className="space-y-2">
                  {country.pathways.map((pathway) => (
                    <li key={pathway} className="flex items-center gap-2 text-sm text-[#475569] font-[family-name:var(--font-inter)]">
                      <CheckCircle className="w-4 h-4 text-[#2F6FA5] flex-shrink-0" />
                      {pathway}
                    </li>
                  ))}
                </ul>
                <Button variant="link" className="text-[#2F6FA5] mt-4 p-0 font-semibold" onClick={() => navigate(`country-${country.id}` as any)}>
                  View Details <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Requirements</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-6 font-[family-name:var(--font-poppins)]">
                Eligibility <span className="text-[#2F6FA5]">Overview</span>
              </h2>
              <div className="space-y-4">
                {eligibilityItems.map((item, index) => (
                  <motion.div key={index} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.08 }} className="flex items-start gap-3 p-4 bg-[#F8FAFC] rounded-xl border border-slate-100">
                    <CheckCircle className="w-5 h-5 text-[#2F6FA5] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#475569] font-[family-name:var(--font-inter)]">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
              <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Process</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-6 font-[family-name:var(--font-poppins)]">
                Migration <span className="text-[#2F6FA5]">Process</span>
              </h2>
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <motion.div key={step.step} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.08 }} className="flex gap-4 p-4 bg-[#F8FAFC] rounded-xl border border-slate-100">
                    <div className="w-8 h-8 rounded-full bg-[#2F6FA5] text-white flex items-center justify-center text-sm font-bold flex-shrink-0 font-[family-name:var(--font-poppins)]">{step.step}</div>
                    <div>
                      <h4 className="text-sm font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">{step.title}</h4>
                      <p className="text-xs text-[#64748b] mt-1 font-[family-name:var(--font-inter)]">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-[#1a4a7a] to-[#2F6FA5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Briefcase className="w-12 h-12 text-[#F59E0B] mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-[family-name:var(--font-poppins)]">Ready to Check Your Eligibility?</h2>
            <p className="text-lg text-white/80 mb-8 font-[family-name:var(--font-inter)]">Book a free assessment with our migration experts. We will evaluate your profile and recommend the best pathway for your permanent residency goals.</p>
            <Button onClick={() => navigate("contact")} size="lg" className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all">
              Check Your Eligibility <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
