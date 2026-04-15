"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PageHero from "./page-hero";
import {
  Briefcase,
  CheckCircle,
  Clock,
  FileText,
  Globe,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const workPermitTypes = [
  { title: "Employer-Sponsored Work Visa", description: "Your employer sponsors your work visa, making the process streamlined and straightforward." },
  { title: "Post-Study Work Rights", description: "After completing your studies, gain valuable work experience with a post-study work visa (1-4 years depending on country)." },
  { title: "Skilled Worker Visa", description: "For professionals with in-demand skills and qualifications, offering a direct pathway to employment abroad." },
  { title: "Working Holiday Visa", description: "Short-term work and travel opportunities for young professionals in select countries." },
];

const workCountries = [
  { id: "australia", flag: "\u{1F1E6}\u{1F1FA}", name: "Australia", details: "Post-study work up to 4 years, employer-sponsored options, skilled worker pathways" },
  { id: "new-zealand", flag: "\u{1F1F3}\u{1F1FF}", name: "New Zealand", details: "Post-study work up to 3 years, essential skills visa, work to residence pathway" },
  { id: "malaysia", flag: "\u{1F1F2}\u{1F1FE}", name: "Malaysia", details: "Employment pass, professional visit pass, growing job market in tech and finance" },
  { id: "italy", flag: "\u{1F1EE}\u{1F1F9}", name: "Italy", details: "EU work permit, seasonal work, self-employment options with Schengen access" },
  { id: "malta", flag: "\u{1F1F2}\u{1F1F9}", name: "Malta", details: "Single permit for work and residence, growing iGaming and fintech sectors" },
  { id: "hungary", flag: "\u{1F1ED}\u{1F1FA}", name: "Hungary", details: "Work permit with employer sponsorship, EU residence permit, affordable living" },
];

const processSteps = [
  { number: "01", title: "Job Search & Matching", description: "We help you identify job opportunities that match your skills and qualifications in your target country." },
  { number: "02", title: "Employer Sponsorship", description: "Secure employer sponsorship or job offer from an accredited employer in the destination country." },
  { number: "03", title: "Document Preparation", description: "Prepare all required documents including CV, credentials, references, and proof of qualifications." },
  { number: "04", title: "Visa Application", description: "Submit the work permit application with complete documentation and supporting evidence." },
  { number: "05", title: "Pre-Departure & Settlement", description: "Get orientation on living abroad, accommodation, banking, and settling into your new workplace." },
];

export default function WorkPermitPage() {
  return (
    <div>
      <PageHero
        title="Work Permit Services"
        subtitle="Secure your work authorization and start building your international career with confidence."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Work Permit" },
        ]}
        gradient="from-[#00A86B] to-[#006B3F]"
      />

      {/* Work Permit Types */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Types</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Work Permit <span className="text-[#2F6FA5]">Categories</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {workPermitTypes.map((type, index) => (
              <motion.div key={type.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="bg-[#F8FAFC] rounded-xl p-6 border border-slate-100 hover:shadow-md transition-shadow">
                <Briefcase className="w-8 h-8 text-[#2F6FA5] mb-3" />
                <h3 className="text-lg font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">{type.title}</h3>
                <p className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)]">{type.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries Offering Work Permits */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Destinations</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Countries Offering <span className="text-[#2F6FA5]">Work Permits</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {workCountries.map((country, index) => (
              <Link key={country.id} href={`/countries/${country.id}`}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.08 }} className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{country.flag}</span>
                    <h3 className="text-lg font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">{country.name}</h3>
                  </div>
                  <p className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)]">{country.details}</p>
                  <span className="inline-flex items-center text-[#2F6FA5] mt-3 font-semibold text-sm hover:gap-2 transition-all">
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">How It Works</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Work Permit <span className="text-[#2F6FA5]">Process</span>
            </h2>
          </motion.div>
          <div className="space-y-4 max-w-3xl mx-auto">
            {processSteps.map((step, index) => (
              <motion.div key={step.number} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="flex gap-4 p-5 bg-[#F8FAFC] rounded-xl border border-slate-100">
                <div className="w-10 h-10 rounded-full bg-[#2F6FA5] text-white flex items-center justify-center text-sm font-bold flex-shrink-0 font-[family-name:var(--font-poppins)]">{step.number}</div>
                <div>
                  <h3 className="text-base font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">{step.title}</h3>
                  <p className="text-sm text-[#64748b] mt-1 font-[family-name:var(--font-inter)]">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-[#00A86B] to-[#006B3F]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Briefcase className="w-12 h-12 text-[#F59E0B] mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-[family-name:var(--font-poppins)]">Ready to Work Abroad?</h2>
            <p className="text-lg text-white/80 mb-8 font-[family-name:var(--font-inter)]">Let our experts help you secure a work permit and launch your international career. Free consultation available.</p>
            <Link href="/contact">
              <Button size="lg" className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all">
                Apply for Work Permit <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
