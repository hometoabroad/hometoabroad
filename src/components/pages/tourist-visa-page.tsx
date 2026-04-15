"use client";

import { motion } from "framer-motion";
import { useRouter } from "@/lib/router";
import PageHero from "./page-hero";
import {
  Globe,
  Clock,
  FileCheck,
  Users,
  CheckCircle,
  Zap,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const visaTypes = [
  { title: "Tourist Visa", description: "Explore new countries for leisure, sightseeing, and short-term visits with proper tourist visa documentation." },
  { title: "Family Visit Visa", description: "Visit family members living abroad with proper sponsorship and invitation documentation." },
  { title: "Business Visa", description: "Attend meetings, conferences, and business events in your destination country." },
  { title: "Transit Visa", description: "Short-term visa for transiting through a country en route to your final destination." },
  { title: "Multi-Entry Visa", description: "Frequent travelers can benefit from multi-entry visas allowing multiple visits over a period." },
];

const processingTimes = [
  { country: "Schengen (Italy, Austria, Czech Republic, Malta, Hungary)", time: "10-15 business days" },
  { country: "Australia", time: "15-30 business days" },
  { country: "New Zealand", time: "15-25 business days" },
  { country: "Malaysia", time: "5-10 business days" },
];

const featureCards = [
  { icon: Zap, title: "Fast-Track Processing", description: "Expedited processing options available for urgent travel needs and tight deadlines." },
  { icon: Users, title: "Expert Guidance", description: "Experienced consultants who understand each country's specific visa requirements." },
  { icon: FileCheck, title: "High Approval Rate", description: "Our thorough documentation preparation ensures a high visa approval rate." },
  { icon: Globe, title: "Documentation Support", description: "Complete assistance with form filling, supporting documents, and application review." },
];

const requirements = [
  "Valid passport with at least 6 months validity",
  "Completed visa application form",
  "Recent passport-sized photographs",
  "Proof of financial means (bank statements)",
  "Travel itinerary or flight bookings",
  "Travel insurance (for Schengen countries)",
  "Accommodation details",
  "Employment or leave approval letter",
];

export default function TouristVisaPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHero
        title="Tourist Visa Services"
        subtitle="Hassle-free tourist, family visit, and business visa assistance for your international travel needs."
        breadcrumbs={[
          { label: "Home", page: "home" },
          { label: "Tourist Visa" },
        ]}
        gradient="from-[#16A34A] to-[#0D7A3A]"
      />

      {/* Visa Types */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Visa Categories</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Visa <span className="text-[#2F6FA5]">Types We Handle</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visaTypes.map((type, index) => (
              <motion.div key={type.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="bg-[#F8FAFC] rounded-xl p-6 border border-slate-100 hover:shadow-md transition-shadow">
                <Globe className="w-8 h-8 text-[#2F6FA5] mb-3" />
                <h3 className="text-base font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">{type.title}</h3>
                <p className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)]">{type.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Processing Times */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Timelines</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Processing <span className="text-[#2F6FA5]">Times</span>
            </h2>
          </motion.div>
          <div className="max-w-3xl mx-auto space-y-4">
            {processingTimes.map((item, index) => (
              <motion.div key={item.country} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="flex items-center justify-between bg-white rounded-xl p-5 border border-slate-200">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#2F6FA5] flex-shrink-0" />
                  <span className="text-sm font-medium text-[#1F2937] font-[family-name:var(--font-inter)]">{item.country}</span>
                </div>
                <span className="text-sm font-bold text-[#2F6FA5] font-[family-name:var(--font-poppins)]">{item.time}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Checklist</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Common <span className="text-[#2F6FA5]">Requirements</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {requirements.map((req, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.05 }} className="flex items-start gap-2 p-3 bg-[#F8FAFC] rounded-lg border border-slate-100">
                <CheckCircle className="w-4 h-4 text-[#2F6FA5] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#475569] font-[family-name:var(--font-inter)]">{req}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Why Us</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Our <span className="text-[#2F6FA5]">Advantages</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featureCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div key={card.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="bg-white rounded-xl p-6 border border-slate-200 text-center hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-[#2F6FA5]/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-[#2F6FA5]" />
                  </div>
                  <h3 className="text-base font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">{card.title}</h3>
                  <p className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)]">{card.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-[#16A34A] to-[#0D7A3A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Globe className="w-12 h-12 text-[#F59E0B] mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-[family-name:var(--font-poppins)]">Planning to Travel?</h2>
            <p className="text-lg text-white/80 mb-8 font-[family-name:var(--font-inter)]">Let us handle your tourist visa application so you can focus on planning your trip. Expert guidance and fast processing guaranteed.</p>
            <Button onClick={() => navigate("contact")} size="lg" className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all">
              Apply for Tourist Visa <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
