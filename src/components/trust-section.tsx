"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { GraduationCap, TrendingUp, Globe, Clock, BadgeCheck } from "lucide-react";

const stats = [
  { icon: GraduationCap, value: 10000, suffix: "+", label: "Students Placed" },
  { icon: TrendingUp, value: 95, suffix: "%", label: "Success Rate" },
  { icon: Globe, value: 15, suffix: "+", label: "Countries" },
  { icon: Clock, value: 8, suffix: "+", label: "Years Experience" },
];

const certifications = [
  { name: "ICCRC Licensed", abbr: "ICCRC" },
  { name: "MARA Registered", abbr: "MARA" },
  { name: "ICEF Certified", abbr: "ICEF" },
  { name: "ISO 9001:2015", abbr: "ISO" },
  { name: "CICC Member", abbr: "CICC" },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function TrustSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="trust"
      ref={ref}
      className="py-16 sm:py-20 lg:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
            Trusted by Thousands{" "}
            <span className="text-[#2F6FA5]">Worldwide</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            Our proven track record speaks for itself. Join thousands who have
            successfully started their global journey with us.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-12 lg:mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-slate-100 hover:shadow-lg transition-shadow group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#2F6FA5]/10 group-hover:bg-[#2F6FA5]/20 transition-colors mb-4">
                  <Icon className="w-7 h-7 text-[#2F6FA5]" />
                </div>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2F6FA5] mb-2 font-[family-name:var(--font-poppins)]">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm sm:text-base text-[#64748b] font-medium font-[family-name:var(--font-inter)]">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <BadgeCheck className="w-5 h-5 text-[#F59E0B]" />
            <span className="text-sm font-semibold text-[#64748b] uppercase tracking-wider font-[family-name:var(--font-inter)]">
              Certified & Licensed
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.abbr}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-[#2F6FA5]/30 hover:shadow-md transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-[#2F6FA5]/10 flex items-center justify-center">
                  <BadgeCheck className="w-4 h-4 text-[#2F6FA5]" />
                </div>
                <span className="text-sm font-semibold text-[#1F2937] font-[family-name:var(--font-inter)]">
                  {cert.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
