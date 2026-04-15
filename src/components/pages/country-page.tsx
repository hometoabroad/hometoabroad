"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getCountryById } from "@/lib/country-data";
import PageHero from "./page-hero";
import {
  CheckCircle,
  Clock,
  DollarSign,
  FileText,
  GraduationCap,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface CountryPageProps {
  country: string;
}

export default function CountryPage({ country }: CountryPageProps) {
  const router = useRouter();
  const data = getCountryById(country);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">Country Not Found</h2>
          <p className="text-[#64748b] mb-6 font-[family-name:var(--font-inter)]">The country you are looking for does not exist.</p>
          <Link href="/">
            <Button className="bg-[#2F6FA5] hover:bg-[#1a5c8a] text-white font-bold rounded-xl">
              Go Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHero
        title={`${data.flag} ${data.name}`}
        subtitle={data.tagline}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: data.name },
        ]}
        gradient={data.gradient}
      />

      {/* Why Choose */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Why {data.name}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Why Choose <span className="text-[#2F6FA5]">{data.name}</span>?
            </h2>
            <p className="text-lg text-[#64748b] max-w-3xl mx-auto font-[family-name:var(--font-inter)]">{data.description}</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.benefits.map((benefit, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.08 }} className="flex items-start gap-3 p-5 bg-[#F8FAFC] rounded-xl border border-slate-100">
                <CheckCircle className="w-5 h-5 text-[#2F6FA5] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#475569] font-[family-name:var(--font-inter)]">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visa Types */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Visa Options</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Visa Types <span className="text-[#2F6FA5]">Available</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {data.visaTypes.map((visa, index) => (
              <motion.div key={visa.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="bg-white rounded-xl p-6 border border-slate-200 hover:shadow-md transition-shadow">
                <FileText className="w-8 h-8 text-[#2F6FA5] mb-3" />
                <h3 className="text-base font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">{visa.name}</h3>
                <p className="text-sm text-[#64748b] font-[family-name:var(--font-inter)]">{visa.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements & Costs */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Requirements */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Requirements</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-6 font-[family-name:var(--font-poppins)]">
                Key <span className="text-[#2F6FA5]">Requirements</span>
              </h2>
              <div className="space-y-4">
                {data.requirements.map((req, index) => (
                  <motion.div key={req.label} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.1 }} className="flex items-start gap-3 p-4 bg-[#F8FAFC] rounded-xl border border-slate-100">
                    <GraduationCap className="w-5 h-5 text-[#2F6FA5] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">{req.label}</div>
                      <div className="text-sm text-[#64748b] font-[family-name:var(--font-inter)]">{req.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Costs */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
              <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Costs</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-6 font-[family-name:var(--font-poppins)]">
                Cost <span className="text-[#2F6FA5]">Overview</span>
              </h2>
              <div className="space-y-4">
                {data.costs.map((cost, index) => (
                  <motion.div key={cost.label} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.1 }} className="flex items-start gap-3 p-4 bg-[#F8FAFC] rounded-xl border border-slate-100">
                    <DollarSign className="w-5 h-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">{cost.label}</div>
                      <div className="text-sm text-[#64748b] font-[family-name:var(--font-inter)]">{cost.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Processing Time */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <Clock className="w-12 h-12 text-[#2F6FA5] mx-auto mb-4" />
              <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Timeline</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
                Processing <span className="text-[#2F6FA5]">Time</span>
              </h2>
              <p className="text-lg text-[#64748b] mb-8 font-[family-name:var(--font-inter)]">{data.processingTime}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-xl p-6 border border-slate-200">
                  <div className="text-2xl font-bold text-[#2F6FA5] font-[family-name:var(--font-poppins)]">{data.studyProcessing}</div>
                  <div className="text-sm text-[#64748b] mt-1 font-[family-name:var(--font-inter)]">Study Visa</div>
                </div>
                <div className="bg-white rounded-xl p-6 border border-slate-200">
                  <div className="text-2xl font-bold text-[#F59E0B] font-[family-name:var(--font-poppins)]">{data.workProcessing}</div>
                  <div className="text-sm text-[#64748b] mt-1 font-[family-name:var(--font-inter)]">Work / Migration</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Tips */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Tips</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Success <span className="text-[#2F6FA5]">Tips</span>
            </h2>
          </motion.div>
          <div className="max-w-3xl mx-auto space-y-4">
            {data.successTips.map((tip, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.1 }} className="flex items-start gap-3 p-4 bg-[#F8FAFC] rounded-xl border border-slate-100">
                <Lightbulb className="w-5 h-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#475569] font-[family-name:var(--font-inter)]">{tip}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-[#2F6FA5] to-[#4DA3D9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <div className="text-4xl mb-4">{data.flag}</div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-[family-name:var(--font-poppins)]">
              Get {data.name}-Specific Guidance
            </h2>
            <p className="text-lg text-white/80 mb-8 font-[family-name:var(--font-inter)]">
              Our expert consultants specialize in {data.name} immigration and education. Book a free consultation to discuss your options.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all">
                Get Free Consultation <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
