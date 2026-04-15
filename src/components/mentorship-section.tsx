"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Users,
  Target,
  LayoutDashboard,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stages = [
  {
    icon: Users,
    title: "Profile Evaluation",
    description:
      "We analyze your education, work experience, language proficiency, and career goals to build a comprehensive profile.",
  },
  {
    icon: Target,
    title: "Goal Setting & Planning",
    description:
      "Together, we define clear milestones and create a personalized roadmap aligned with your dream destination.",
  },
  {
    icon: LayoutDashboard,
    title: "Application Tracking",
    description:
      "Stay updated with a real-time dashboard tracking every stage of your application, documents, and deadlines.",
  },
  {
    icon: MessageCircle,
    title: "1-on-1 Support Sessions",
    description:
      "Weekly calls with your dedicated mentor for guidance, document review, interview preparation, and motivation.",
  },
];

const keyFeatures = [
  { icon: Star, text: "Dedicated personal mentor assigned to you" },
  { icon: Clock, text: "Weekly progress calls and check-ins" },
  { icon: CheckCircle2, text: "Complete document review & optimization" },
  { icon: MessageCircle, text: "Interview preparation & mock sessions" },
];

export default function MentorshipSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="mentorship"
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
            Mentorship Program
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
            Personalized Mentorship —{" "}
            <span className="text-[#2F6FA5]">Your Success Partner</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            Our dedicated mentors work closely with you to ensure every aspect of
            your application is polished and optimized for success.
          </p>
        </motion.div>

        {/* 4-Stage Process */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Connector */}
                {index < stages.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] border-t-2 border-dashed border-[#2F6FA5]/30" />
                )}

                <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl hover:border-[#2F6FA5]/20 transition-all duration-300 h-full">
                  {/* Stage number */}
                  <div className="text-xs font-bold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">
                    Stage {index + 1}
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-[#2F6FA5]/10 flex items-center justify-center mb-4 group-hover:bg-[#2F6FA5] transition-colors duration-300">
                    <Icon className="w-7 h-7 text-[#2F6FA5] group-hover:text-white transition-colors duration-300" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">
                    {stage.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)]">
                    {stage.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Key Features + Image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/images/mentorship.png"
                alt="Mentorship program"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Mock dashboard overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute -bottom-6 right-4 bg-white rounded-xl shadow-xl p-4 max-w-[240px] border border-slate-100"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-xs font-semibold text-[#1F2937] font-[family-name:var(--font-inter)]">
                  Application Progress
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-[family-name:var(--font-inter)]">
                  <span className="text-[#64748b]">Documents</span>
                  <span className="text-green-600 font-semibold">100%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100">
                  <div className="h-full w-full rounded-full bg-green-500" />
                </div>
                <div className="flex items-center justify-between text-xs font-[family-name:var(--font-inter)]">
                  <span className="text-[#64748b]">IELTS Prep</span>
                  <span className="text-[#2F6FA5] font-semibold">80%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100">
                  <div className="h-full w-4/5 rounded-full bg-[#2F6FA5]" />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Key Features */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold text-[#1F2937] mb-6 font-[family-name:var(--font-poppins)]">
              What Makes Our Mentorship Different
            </h3>
            <div className="space-y-4 mb-8">
              {keyFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.text}
                    className="flex items-center gap-4 p-4 bg-white rounded-xl border border-slate-200 hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#F59E0B]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#F59E0B]" />
                    </div>
                    <span className="text-[#475569] font-medium font-[family-name:var(--font-inter)]">
                      {feature.text}
                    </span>
                  </div>
                );
              })}
            </div>

            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all"
            >
              Get Your Personal Mentor
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
