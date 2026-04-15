"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Award,
  Heart,
  Shield,
  Briefcase,
  User,
} from "lucide-react";

const credentials = [
  {
    icon: Briefcase,
    text: "Extensive Experience",
  },
  {
    icon: Heart,
    text: "Integrity-Driven Leadership",
  },
  {
    icon: User,
    text: "Personal Commitment to Every Client",
  },
  {
    icon: Award,
    text: "Industry Expertise",
  },
];

export default function FounderSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="founder" ref={ref} className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">
            Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
            Meet Our <span className="text-[#2F6FA5]">Founder</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            The vision and leadership behind Home To Abroad&apos;s success.
          </p>
        </motion.div>

        {/* Founder Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-[#F8FAFC] rounded-3xl border-l-4 border-[#2F6FA5] overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="grid md:grid-cols-3 gap-0">
              {/* Photo Placeholder */}
              <div className="relative bg-gradient-to-br from-[#2F6FA5] to-[#1a4a7a] flex items-center justify-center min-h-[280px] md:min-h-full">
                {/* Professional gradient silhouette */}
                <div className="text-center">
                  <div className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full bg-white/10 border-4 border-white/20 flex items-center justify-center mb-4">
                    <User className="w-16 h-16 md:w-20 md:h-20 text-white/50" />
                  </div>
                </div>
                {/* Decorative circles */}
                <div className="absolute top-4 left-4 w-20 h-20 rounded-full bg-white/5" />
                <div className="absolute bottom-8 right-8 w-16 h-16 rounded-full bg-white/5" />
              </div>

              {/* Content */}
              <div className="md:col-span-2 p-8 lg:p-10">
                <div className="mb-2">
                  <h3 className="text-2xl lg:text-3xl font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">
                    Shahriar Mahmud
                  </h3>
                  <p className="text-[#2F6FA5] font-semibold font-[family-name:var(--font-inter)]">
                    Founder &amp; Owner | Head Consultant – Migration Process
                  </p>
                </div>

                <div className="w-16 h-1 bg-[#F59E0B] rounded-full my-5" />

                <p className="text-[#475569] leading-relaxed mb-8 font-[family-name:var(--font-inter)]">
                  With extensive experience in international education and
                  migration consultancy, Mr. Mahmud leads Home To Abroad with
                  integrity, passion, and a commitment to client success. His
                  deep understanding of immigration policies across multiple
                  countries has helped thousands of Bangladeshi students and
                  professionals achieve their dreams of studying, working, and
                  living abroad.
                </p>

                {/* Credentials */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {credentials.map((credential) => {
                    const Icon = credential.icon;
                    return (
                      <div
                        key={credential.text}
                        className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-slate-100"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[#2F6FA5]/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-[#2F6FA5]" />
                        </div>
                        <span className="text-sm font-semibold text-[#1F2937] font-[family-name:var(--font-inter)]">
                          {credential.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
