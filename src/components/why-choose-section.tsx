"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Globe,
  ShieldCheck,
  TrendingUp,
  Award,
  HeadphonesIcon,
  Heart,
  Layers,
} from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Global Reach",
    description:
      "Access top universities, immigration programs, and travel services across 10+ countries on 4 continents.",
  },
  {
    icon: Heart,
    title: "Personalized Solutions",
    description:
      "Tailored advice for your unique goals — whether it's studying abroad, skilled migration, work permits, or Hajj & Umrah.",
  },
  {
    icon: Award,
    title: "Proven Expertise",
    description:
      "Successful applications backed by years of experience, deep industry knowledge, and a 95% visa success rate.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency & Integrity",
    description:
      "No hidden fees, no surprises. Clear timelines, honest assessments, and upfront pricing at every step.",
  },
  {
    icon: Layers,
    title: "One-Stop Destination",
    description:
      "Education, visas, migration, work permits, tourist visas, and Hajj & Umrah — all under one trusted brand.",
  },
  {
    icon: HeadphonesIcon,
    title: "Comprehensive Support",
    description:
      "From your first consultation call to settling abroad, we are with you at every single step of the journey.",
  },
];

export default function WhyChooseSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="why-choose"
      ref={ref}
      className="py-16 sm:py-20 lg:py-24 bg-[#F0F7FD]"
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
            Our Advantages
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
            Why Choose{" "}
            <span className="text-[#2F6FA5]">Home To Abroad</span>?
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            We go above and beyond to ensure your journey abroad is seamless,
            stress-free, and successful.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-6 lg:p-8 border border-slate-100 hover:shadow-xl hover:border-[#2F6FA5]/20 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#2F6FA5]/10 flex items-center justify-center mb-5 group-hover:bg-[#2F6FA5] group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-7 h-7 text-[#2F6FA5] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">
                  {feature.title}
                </h3>
                <p className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
