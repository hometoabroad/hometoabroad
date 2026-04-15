"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PageHero from "./page-hero";
import {
  Star,
  CheckCircle,
  Shield,
  Users,
  Plane,
  MapPin,
  Heart,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const packages = [
  {
    title: "Economy Hajj Package",
    description: "Affordable package with all essential services for a blessed Hajj experience.",
    features: ["Visa processing", "Shared accommodation", "Airport transfers", "Guide assistance", "Basic meal plan", "Ziyarat (holy sites tour)"],
  },
  {
    title: "Premium Hajj Package",
    description: "Comfortable package with enhanced services and better accommodation near Haram.",
    features: ["Visa processing", "Hotel near Haram (3-star)", "Airport transfers", "Experienced guide", "Full meal plan", "Ziyarat tours", "Pre-Hajj orientation", "Travel insurance"],
  },
  {
    title: "VIP Hajj Package",
    description: "Luxury package with 5-star accommodation and premium services for maximum comfort.",
    features: ["Priority visa processing", "5-star hotel near Haram", "Private airport transfers", "Dedicated guide", "Premium meal plan", "VIP Ziyarat tours", "24/7 support", "Travel insurance", "Pre-Hajj seminar"],
  },
];

const servicesIncluded = [
  { icon: Shield, title: "Government Approved", description: "All packages are approved by the Government of Bangladesh Ministry of Religious Affairs." },
  { icon: Plane, title: "Flight Arrangements", description: "Direct flights from Dhaka to Jeddah/Madinah with reputable airlines." },
  { icon: MapPin, title: "Accommodation", description: "Hotels and apartments carefully selected for proximity to Masjid al-Haram and Masjid al-Nabawi." },
  { icon: Heart, title: "Health & Safety", description: "Comprehensive health support including first aid, doctor access, and travel insurance." },
];

const umrahInfo = [
  "Umrah can be performed any time of the year (except Hajj season)",
  "Processing time: 7-14 days for visa approval",
  "We offer group packages (15+ people) and individual packages",
  "Ramadan Umrah packages available with special pricing",
  "Family packages with child-friendly arrangements",
];

export default function HajjUmrahPage() {
  return (
    <div>
      <PageHero
        title="Hajj & Umrah Services"
        subtitle="Complete Hajj and Umrah packages with visa processing, accommodation, travel, and experienced guidance."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Hajj & Umrah" },
        ]}
        gradient="from-[#1a5c2a] to-[#2d8a4e]"
      />

      {/* Packages */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Packages</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Hajj <span className="text-[#2F6FA5]">Packages</span>
            </h2>
            <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
              Choose the package that fits your budget and preferences. All packages include essential Hajj services.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div key={pkg.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow">
                {index === 2 && (
                  <div className="bg-[#F59E0B] text-white text-center text-sm font-bold py-1.5 font-[family-name:var(--font-inter)]">Most Popular</div>
                )}
                <div className="p-6 lg:p-8">
                  <h3 className="text-xl font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">{pkg.title}</h3>
                  <p className="text-sm text-[#64748b] mb-5 font-[family-name:var(--font-inter)]">{pkg.description}</p>
                  <ul className="space-y-2.5">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-[#475569] font-[family-name:var(--font-inter)]">
                        <CheckCircle className="w-4 h-4 text-[#16A34A] flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact">
                    <Button className="w-full mt-6 bg-[#2F6FA5] hover:bg-[#1a5c8a] text-white font-bold rounded-xl py-3 transition-all">
                      Book This Package
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Included */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">What We Provide</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
              Services <span className="text-[#2F6FA5]">Included</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesIncluded.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="bg-white rounded-xl p-6 border border-slate-200 text-center hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-[#16A34A]/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-[#16A34A]" />
                  </div>
                  <h3 className="text-base font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">{service.title}</h3>
                  <p className="text-sm text-[#64748b] leading-relaxed font-[family-name:var(--font-inter)]">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Umrah Info */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">Umrah</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1F2937] mb-6 font-[family-name:var(--font-poppins)]">
                Umrah <span className="text-[#2F6FA5]">Packages</span>
              </h2>
              <p className="text-[#475569] leading-relaxed mb-6 font-[family-name:var(--font-inter)]">
                Perform the blessed journey of Umrah with our comprehensive packages. We handle everything from visa processing to accommodation, so you can focus entirely on your spiritual journey.
              </p>
              <ul className="space-y-3">
                {umrahInfo.map((info, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-[#475569] font-[family-name:var(--font-inter)]">
                    <CheckCircle className="w-4 h-4 text-[#16A34A] flex-shrink-0 mt-0.5" />
                    {info}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} className="bg-gradient-to-br from-[#1a5c2a] to-[#2d8a4e] rounded-2xl p-8 text-white">
              <Star className="w-10 h-10 text-[#F59E0B] mb-4" />
              <h3 className="text-2xl font-bold mb-4 font-[family-name:var(--font-poppins)]">Government Approved</h3>
              <p className="text-white/80 leading-relaxed mb-4 font-[family-name:var(--font-inter)]">
                All our Hajj and Umrah packages are approved by the Government of Bangladesh, Ministry of Religious Affairs. We comply with all regulations and requirements for a safe and blessed pilgrimage experience.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#F59E0B]" />
                  <span className="text-sm font-medium font-[family-name:var(--font-inter)]">Licensed Hajj Agency</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#F59E0B]" />
                  <span className="text-sm font-medium font-[family-name:var(--font-inter)]">10,000+ Pilgrims Served</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#F59E0B]" />
                  <span className="text-sm font-medium font-[family-name:var(--font-inter)]">24/7 On-Ground Support</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-r from-[#1a5c2a] to-[#2d8a4e]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <Star className="w-12 h-12 text-[#F59E0B] mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 font-[family-name:var(--font-poppins)]">Ready for Your Sacred Journey?</h2>
            <p className="text-lg text-white/80 mb-8 font-[family-name:var(--font-inter)]">Contact us today to book your Hajj or Umrah package. Limited slots available — secure yours now for a blessed experience.</p>
            <Link href="/contact">
              <Button size="lg" className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all">
                Book Your Package <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
