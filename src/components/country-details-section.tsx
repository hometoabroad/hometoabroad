"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  DollarSign,
  FileCheck,
  Lightbulb,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface CountryData {
  flag: string;
  name: string;
  benefits: string[];
  visaTypes: string[];
  requirements: { label: string; value: string }[];
  costs: { label: string; value: string }[];
  processingTime: string;
  tips: string[];
}

const countries: Record<string, CountryData> = {
  australia: {
    flag: "🇦🇺",
    name: "Australia",
    benefits: [
      "Points-based immigration system is transparent and fair",
      "Post-Study Work visa (2-4 years)",
      "High quality of life and excellent healthcare",
      "Work while studying (20 hrs/week)",
      "Strong job market in IT, healthcare, engineering",
    ],
    visaTypes: [
      "Student Visa (Subclass 500)",
      "Temporary Graduate Visa (Subclass 485)",
      "Skilled Independent Visa (Subclass 189)",
      "Skilled Nominated Visa (Subclass 190)",
      "Employer Sponsored Visa (Subclass 482)",
    ],
    requirements: [
      { label: "IELTS Score", value: "6.0 overall (min 5.5 each)" },
      { label: "Education", value: "Diploma or Bachelor's degree" },
      { label: "Work Experience", value: "Varies (points-based)" },
      { label: "Proof of Funds", value: "AUD $24,505/year" },
    ],
    costs: [
      { label: "Tuition (per year)", value: "AUD $20,000-$45,000" },
      { label: "Living Costs (per year)", value: "AUD $21,000-$27,000" },
      { label: "Visa Application Fee", value: "AUD $650-$4,045" },
    ],
    processingTime: "4-6 weeks (study), 6-12 months (skilled)",
    tips: [
      "Research SOL (Skilled Occupation List) for your field",
      "Consider regional study for additional PR points",
      "Get a skills assessment before applying for skilled visas",
    ],
  },
  "new-zealand": {
    flag: "🇳🇿",
    name: "New Zealand",
    benefits: [
      "Safe, peaceful, and welcoming environment",
      "Post-study work visa (1-3 years)",
      "Straightforward skilled migrant pathway",
      "English-speaking country with quality education",
      "Beautiful natural landscapes and lifestyle",
    ],
    visaTypes: [
      "Student Visa",
      "Post-Study Work Visa",
      "Skilled Migrant Category",
      "Work to Residence Visa",
      "Essential Skills Work Visa",
    ],
    requirements: [
      { label: "IELTS Score", value: "6.0 overall (min 5.5 each)" },
      { label: "Education", value: "Bachelor's degree or higher" },
      { label: "Work Experience", value: "Points-based system" },
      { label: "Proof of Funds", value: "NZD $15,000-$20,000/year" },
    ],
    costs: [
      { label: "Tuition (per year)", value: "NZD $22,000-$35,000" },
      { label: "Living Costs (per year)", value: "NZD $15,000-$20,000" },
      { label: "Visa Application Fee", value: "NZD $375-$4,290" },
    ],
    processingTime: "4-6 weeks (study), 4-6 months (skilled)",
    tips: [
      "New Zealand values skilled workers in IT, engineering, and healthcare",
      "Regional study can give bonus points for residency",
      "Prepare a strong Expression of Interest (EOI)",
    ],
  },
  canada: {
    flag: "🇨🇦",
    name: "Canada",
    benefits: [
      "Welcoming immigration policies with high annual intake",
      "Post-graduation work permit up to 3 years",
      "Express Entry system for fast-track PR processing",
      "Universal healthcare and social benefits",
      "Multicultural society with diverse communities",
    ],
    visaTypes: [
      "Study Permit (Student Visa)",
      "Express Entry (Federal Skilled Worker)",
      "Provincial Nominee Program (PNP)",
      "Atlantic Immigration Pilot",
      "Spousal Open Work Permit",
    ],
    requirements: [
      { label: "IELTS Score", value: "6.5 overall (min 6.0 each)" },
      { label: "Education", value: "Bachelor's degree or higher" },
      { label: "Work Experience", value: "1+ years for Express Entry" },
      { label: "Proof of Funds", value: "CAD $10,000-$25,000" },
    ],
    costs: [
      { label: "Tuition (per year)", value: "CAD $15,000-$35,000" },
      { label: "Living Costs (per year)", value: "CAD $12,000-$18,000" },
      { label: "Visa Application Fee", value: "CAD $150-$1,325" },
    ],
    processingTime: "4-12 weeks (study), 6-8 months (PR)",
    tips: [
      "Start IELTS prep early — aim for 7.0+ for competitive programs",
      "Create a strong Express Entry profile with all supporting documents",
      "Consider Provincial Nominee Programs for faster processing",
    ],
  },
  uk: {
    flag: "🇬🇧",
    name: "United Kingdom",
    benefits: [
      "World-renowned universities (Oxford, Cambridge, Imperial)",
      "Graduate Route visa: 2 years work after study",
      "National Health Service (NHS) for students",
      "Rich cultural heritage and global networking",
      "Shorter master's programs (1 year)",
    ],
    visaTypes: [
      "Student Visa (Tier 4)",
      "Graduate Route Visa",
      "Skilled Worker Visa",
      "Global Talent Visa",
      "Health and Care Worker Visa",
    ],
    requirements: [
      { label: "IELTS Score", value: "6.0-7.0 overall" },
      { label: "Education", value: "UCAS points or equivalent" },
      { label: "Work Experience", value: "Varies by visa type" },
      { label: "Proof of Funds", value: "£1,023/month (London)" },
    ],
    costs: [
      { label: "Tuition (per year)", value: "£12,000-£35,000" },
      { label: "Living Costs (per year)", value: "£12,000-£18,000" },
      { label: "Visa Application Fee", value: "£363-£1,408" },
    ],
    processingTime: "3-6 weeks (study), 8-12 weeks (work)",
    tips: [
      "Apply early through UCAS for undergraduate programs",
      "Maintain a strong academic record for competitive courses",
      "Use the Graduate Route to gain UK work experience",
    ],
  },
  usa: {
    flag: "🇺🇸",
    name: "United States",
    benefits: [
      "Home to top-ranked universities globally",
      "OPT program: 1-3 years work authorization after study",
      "Diverse career opportunities across all industries",
      "Innovation hub with startup culture",
      "Cultural diversity and global influence",
    ],
    visaTypes: [
      "F-1 Student Visa",
      "J-1 Exchange Visitor Visa",
      "H-1B Specialty Occupation",
      "EB-1 / EB-2 / EB-3 Employment-Based Green Card",
      "O-1 Extraordinary Ability",
    ],
    requirements: [
      { label: "IELTS/TOEFL", value: "TOEFL 80+ / IELTS 6.5+" },
      { label: "Education", value: "Strong academic transcripts" },
      { label: "Work Experience", value: "Varies by visa category" },
      { label: "Proof of Funds", value: "$30,000-$60,000/year" },
    ],
    costs: [
      { label: "Tuition (per year)", value: "$20,000-$60,000" },
      { label: "Living Costs (per year)", value: "$15,000-$25,000" },
      { label: "Visa Application Fee", value: "$185-$535" },
    ],
    processingTime: "2-8 weeks (F-1), 6-24 months (green card)",
    tips: [
      "Build a strong profile for SEVP-certified schools",
      "Network early — internships boost your H-1B chances",
      "Consider STEM OPT for 3-year work authorization",
    ],
  },
  malaysia: {
    flag: "🇲🇾",
    name: "Malaysia",
    benefits: [
      "Affordable tuition fees and living costs",
      "English-speaking academic environment",
      "Fast-growing economy with job opportunities",
      "Culturally diverse and safe for students",
      "Easy travel within Southeast Asia",
    ],
    visaTypes: [
      "Student Pass",
      "Employment Pass (EP)",
      "Malaysia My Second Home (MM2H)",
      "Professional Visit Pass",
      "Tourist Visa",
    ],
    requirements: [
      { label: "IELTS Score", value: "5.0-6.0 (program dependent)" },
      { label: "Education", value: "SSC/HSC or equivalent" },
      { label: "Work Experience", value: "Varies by visa type" },
      { label: "Proof of Funds", value: "MYR 10,000-$15,000/year" },
    ],
    costs: [
      { label: "Tuition (per year)", value: "MYR 15,000-$50,000" },
      { label: "Living Costs (per year)", value: "MYR 12,000-$18,000" },
      { label: "Visa Application Fee", value: "MYR 300-$1,500" },
    ],
    processingTime: "2-4 weeks (student), 4-8 weeks (work)",
    tips: [
      "Malaysia is ideal for students seeking affordable quality education",
      "Many programs offer UK/Australian dual degrees",
      "KL and Penang are the top student cities",
    ],
  },
};

function CountryTabContent({ data }: { data: CountryData }) {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Left column */}
      <div className="space-y-6">
        {/* Benefits */}
        <div>
          <h4 className="text-lg font-bold text-[#1F2937] mb-3 font-[family-name:var(--font-poppins)] flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#2F6FA5]" />
            Benefits
          </h4>
          <div className="space-y-2">
            {data.benefits.map((b) => (
              <div key={b} className="flex items-start gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] mt-2 flex-shrink-0" />
                <span className="text-sm text-[#475569] font-[family-name:var(--font-inter)]">{b}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visa Types */}
        <div>
          <h4 className="text-lg font-bold text-[#1F2937] mb-3 font-[family-name:var(--font-poppins)] flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-[#2F6FA5]" />
            Visa Types Available
          </h4>
          <div className="flex flex-wrap gap-2">
            {data.visaTypes.map((v) => (
              <span
                key={v}
                className="inline-flex px-3 py-1.5 rounded-lg bg-[#2F6FA5]/5 text-sm text-[#2F6FA5] font-medium font-[family-name:var(--font-inter)]"
              >
                {v}
              </span>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div>
          <h4 className="text-lg font-bold text-[#1F2937] mb-3 font-[family-name:var(--font-poppins)] flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-[#F59E0B]" />
            Key Requirements
          </h4>
          <div className="space-y-2">
            {data.requirements.map((r) => (
              <div
                key={r.label}
                className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-100"
              >
                <span className="text-sm font-medium text-[#475569] font-[family-name:var(--font-inter)]">
                  {r.label}
                </span>
                <span className="text-sm font-semibold text-[#1F2937] font-[family-name:var(--font-inter)]">
                  {r.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right column */}
      <div className="space-y-6">
        {/* Cost Overview */}
        <div>
          <h4 className="text-lg font-bold text-[#1F2937] mb-3 font-[family-name:var(--font-poppins)] flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-[#2F6FA5]" />
            Cost Overview
          </h4>
          <div className="space-y-2">
            {data.costs.map((c) => (
              <div
                key={c.label}
                className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-100"
              >
                <span className="text-sm font-medium text-[#475569] font-[family-name:var(--font-inter)]">
                  {c.label}
                </span>
                <span className="text-sm font-bold text-[#2F6FA5] font-[family-name:var(--font-inter)]">
                  {c.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Processing Time */}
        <div className="bg-[#F59E0B]/10 rounded-xl p-4 border border-[#F59E0B]/20">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-5 h-5 text-[#F59E0B]" />
            <span className="font-semibold text-[#1F2937] text-sm font-[family-name:var(--font-poppins)]">
              Processing Time
            </span>
          </div>
          <p className="text-sm text-[#475569] font-[family-name:var(--font-inter)]">
            {data.processingTime}
          </p>
        </div>

        {/* Success Tips */}
        <div>
          <h4 className="text-lg font-bold text-[#1F2937] mb-3 font-[family-name:var(--font-poppins)] flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-[#F59E0B]" />
            Success Tips
          </h4>
          <div className="space-y-2">
            {data.tips.map((t) => (
              <div key={t} className="flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-[#475569] font-[family-name:var(--font-inter)]">{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Button
          onClick={scrollToContact}
          className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl py-3 shadow-lg hover:shadow-xl transition-all"
        >
          Get {data.name}-Specific Guidance
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}

export default function CountryDetailsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="country-details"
      ref={ref}
      className="py-16 sm:py-20 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">
            Detailed Country Guides
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
            Explore Country{" "}
            <span className="text-[#2F6FA5]">Details & Requirements</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            Comprehensive information about visas, costs, requirements, and tips
            for our top destination countries.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs defaultValue="australia" className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-2 bg-[#F8FAFC] p-2 rounded-xl h-auto mb-8">
              {Object.entries(countries).map(([key, data]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="data-[state=active]:bg-[#2F6FA5] data-[state=active]:text-white rounded-lg px-4 sm:px-6 py-2.5 text-sm font-semibold transition-all font-[family-name:var(--font-inter)]"
                >
                  <span className="mr-2">{data.flag}</span>
                  {data.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(countries).map(([key, data]) => (
              <TabsContent
                key={key}
                value={key}
                className="bg-[#F8FAFC] rounded-2xl p-6 lg:p-8 border border-slate-200"
              >
                <CountryTabContent data={data} />
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
