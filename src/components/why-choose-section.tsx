"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Users,
  ShieldCheck,
  TrendingUp,
  Award,
  HeadphonesIcon,
  Heart,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Personalized Mentorship",
    description:
      "1-on-1 guidance tailored to your unique goals, profile, and aspirations from experienced mentors.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Process",
    description:
      "No hidden fees, no surprises. Clear timelines, honest assessments, and upfront pricing at every step.",
  },
  {
    icon: TrendingUp,
    title: "95% Success Rate",
    description:
      "Our proven track record of 95% visa approval rate gives you confidence in your application.",
  },
  {
    icon: Award,
    title: "Licensed Consultants",
    description:
      "Certified immigration professionals with in-depth knowledge of visa regulations across 15+ countries.",
  },
  {
    icon: HeadphonesIcon,
    title: "End-to-End Support",
    description:
      "From your first consultation call to landing abroad, we are with you at every single step.",
  },
  {
    icon: Heart,
    title: "Post-Arrival Assistance",
    description:
      "Settling-in support in your new country including accommodation, banking, and community connections.",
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
