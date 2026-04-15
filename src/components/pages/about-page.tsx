"use client";

import { motion } from "framer-motion";
import { useRouter } from "@/lib/router";
import PageHero from "./page-hero";
import {
  Globe,
  ShieldCheck,
  Award,
  Heart,
  Layers,
  HeadphonesIcon,
  User,
  ArrowRight,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const uspFeatures = [
  { icon: Globe, title: "Global Reach", description: "Access top universities, immigration programs, and travel services across 8 countries." },
  { icon: Heart, title: "Personalized Solutions", description: "Tailored advice for your unique goals — study abroad, migration, work permits, or Hajj & Umrah." },
  { icon: Award, title: "Proven Expertise", description: "Successful applications backed by years of experience and a 95% visa success rate." },
  { icon: ShieldCheck, title: "Transparency & Integrity", description: "No hidden fees, no surprises. Clear timelines, honest assessments, and upfront pricing." },
  { icon: Layers, title: "One-Stop Destination", description: "Education, visas, migration, work permits, tourist visas, and Hajj & Umrah — all under one roof." },
  { icon: HeadphonesIcon, title: "Comprehensive Support", description: "From your first consultation to settling abroad, we are with you at every single step." },
];

const founderCredentials = [
  { icon: Briefcase, text: "Extensive Experience" },
  { icon: Heart, text: "Integrity-Driven Leadership" },
  { icon: User, text: "Personal Commitment to Every Client" },
  { icon: Award, text: "Industry Expertise" },
];

const commitmentItems = [
  "We never overpromise — we set realistic expectations and deliver results.",
  "Every client receives a personalized roadmap tailored to their profile.",
  "We stay updated on immigration policy changes across all our destination countries.",
  "Our support continues beyond visa approval — we help you settle and thrive abroad.",
  "We invest in our team's training to ensure the highest quality of service.",
];

export default function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHero
        title="About Home To Abroad"
        subtitle="Your trusted partner for international education, migration, and travel from Bangladesh."
        breadcrumbs={[
          { label: "Home", page: "home" },
          { label: "About Us" },
        ]}
        gradient="from-[#2F6FA5] to-[#4DA3D9]"
      />

      {/* Our Story */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Our Story</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-6 font-[family-name:var(--font-poppins)]">
                Building Bridges <span className="text-[#2F6FA5]">Across Borders</span>
              </h2>
              <p className="text-[#475569] leading-relaxed mb-4 font-[family-name:var(--font-inter)]">
                Home To Abroad was founded with a clear mission: to make international education, migration, and travel accessible to everyone in Bangladesh. We understand the challenges and uncertainties that come with planning to go abroad, and we are here to guide you every step of the way.
              </p>
              <p className="text-[#475569] leading-relaxed font-[family-name:var(--font-inter)]">
                Over the years, we have helped thousands of students, professionals, and families achieve their dreams of studying, working, and living abroad. Our commitment to transparency, integrity, and personalized service sets us apart in the industry.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { number: "10,000+", label: "Clients Served" },
                  { number: "95%", label: "Success Rate" },
                  { number: "8+", label: "Years Experience" },
                  { number: "8", label: "Countries" },
                ].map((stat, i) => (
                  <div key={i} className="bg-[#F8FAFC] rounded-xl p-6 border border-slate-100 text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-[#2F6FA5] font-[family-name:var(--font-poppins)]">{stat.number}</div>
                    <div className="text-sm text-[#64748b] mt-1 font-[family-name:var(--font-inter)]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F0F7FD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12 lg:mb-16">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Our Advantages</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Why Choose <span className="text-[#2F6FA5]">Home To Abroad</span>?
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {uspFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }} className="group bg-white rounded-2xl p-6 lg:p-8 border border-slate-100 hover:shadow-xl hover:border-[#2F6FA5]/20 transition-all duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-[#2F6FA5]/10 flex items-center justify-center mb-5 group-hover:bg-[#2F6FA5] group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-7 h-7 text-[#2F6FA5] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">{feature.title}</h3>
                  <p className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)]">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet Our Founder */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Leadership</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Meet Our <span className="text-[#2F6FA5]">Founder</span>
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="max-w-4xl mx-auto">
            <div className="bg-[#F8FAFC] rounded-3xl border-l-4 border-[#2F6FA5] overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="grid md:grid-cols-3 gap-0">
                <div className="relative bg-gradient-to-br from-[#2F6FA5] to-[#1a4a7a] flex items-center justify-center min-h-[280px] md:min-h-full">
                  <div className="text-center">
                    <div className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full bg-white/10 border-4 border-white/20 flex items-center justify-center mb-4">
                      <User className="w-16 h-16 md:w-20 md:h-20 text-white/50" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 w-20 h-20 rounded-full bg-white/5" />
                  <div className="absolute bottom-8 right-8 w-16 h-16 rounded-full bg-white/5" />
                </div>
                <div className="md:col-span-2 p-8 lg:p-10">
                  <h3 className="text-2xl lg:text-3xl font-bold text-[#1F2937] font-[family-name:var(--font-poppins)]">Shahriar Mahmud</h3>
                  <p className="text-[#2F6FA5] font-semibold font-[family-name:var(--font-inter)]">Founder &amp; Owner | Head Consultant – Migration Process</p>
                  <div className="w-16 h-1 bg-[#F59E0B] rounded-full my-5" />
                  <p className="text-[#475569] leading-relaxed mb-6 font-[family-name:var(--font-inter)]">
                    With extensive experience in international education and migration consultancy, Mr. Mahmud leads Home To Abroad with integrity, passion, and a commitment to client success. His deep understanding of immigration policies across multiple countries has helped thousands of Bangladeshi students and professionals achieve their dreams.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {founderCredentials.map((credential) => {
                      const Icon = credential.icon;
                      return (
                        <div key={credential.text} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-slate-100">
                          <div className="w-9 h-9 rounded-lg bg-[#2F6FA5]/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-4 h-4 text-[#2F6FA5]" />
                          </div>
                          <span className="text-sm font-semibold text-[#1F2937] font-[family-name:var(--font-inter)]">{credential.text}</span>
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

      {/* Our Commitment */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
              <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Our Promise</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
                Our <span className="text-[#2F6FA5]">Commitment</span> to You
              </h2>
            </motion.div>
            <div className="space-y-4">
              {commitmentItems.map((item, index) => (
                <motion.div key={index} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: index * 0.1 }} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-100">
                  <ShieldCheck className="w-5 h-5 text-[#2F6FA5] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[#475569] font-[family-name:var(--font-inter)]">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-[#2F6FA5] to-[#4DA3D9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-[family-name:var(--font-poppins)]">Ready to Start Your Journey?</h2>
            <p className="text-lg text-white/80 mb-8 font-[family-name:var(--font-inter)]">Get in touch with us for a free consultation. We are here to help you every step of the way.</p>
            <Button onClick={() => navigate("contact")} size="lg" className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all">
              Contact Us <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
