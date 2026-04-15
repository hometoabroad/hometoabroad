"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  ArrowRight,
  Plane,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, type Page } from "@/lib/router";

const services = [
  { label: "Study Abroad Programs", page: "study-abroad" as Page },
  { label: "Skilled Migration", page: "skilled-migration" as Page },
  { label: "Work Permit", page: "work-permit" as Page },
  { label: "Tourist Visa Support", page: "tourist-visa" as Page },
  { label: "Hajj & Umrah", page: "hajj-umrah" as Page },
];

const destinations = [
  { label: "Australia", page: "country-australia" as Page },
  { label: "New Zealand", page: "country-new-zealand" as Page },
  { label: "Malaysia", page: "country-malaysia" as Page },
  { label: "Italy", page: "country-italy" as Page },
  { label: "Austria", page: "country-austria" as Page },
  { label: "Czech Republic", page: "country-czech-republic" as Page },
  { label: "Malta", page: "country-malta" as Page },
  { label: "Hungary", page: "country-hungary" as Page },
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [email, setEmail] = useState("");
  const { navigate } = useRouter();

  return (
    <footer ref={ref} className="bg-[#1a2f4e] text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row items-center justify-between gap-6"
          >
            <div className="text-center lg:text-left">
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2 font-[family-name:var(--font-poppins)]">
                Stay Updated with Latest Immigration News
              </h3>
              <p className="text-sm text-white/60 font-[family-name:var(--font-inter)]">
                Get tips, updates, and exclusive offers delivered to your inbox.
              </p>
            </div>
            <div className="flex w-full max-w-md gap-3">
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/40 rounded-lg focus:border-[#F59E0B] focus:ring-[#F59E0B]/20"
              />
              <Button className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold rounded-lg px-5 flex-shrink-0">
                Subscribe
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* About Column */}
          <div>
            <button onClick={() => navigate("home")} className="mb-5">
              <img src="/images/logo-main.png" alt="Home To Abroad" className="h-28 w-auto object-contain" />
            </button>
            <p className="text-sm text-white/60 leading-relaxed mb-6 font-[family-name:var(--font-inter)]">
              Your trusted partner for international education, migration, and travel from Bangladesh. We help you go from home to abroad with confidence.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a key={social.label} href={social.href} aria-label={social.label} className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:bg-[#2F6FA5] hover:text-white transition-all">
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-bold text-white mb-5 font-[family-name:var(--font-poppins)]">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.page}>
                  <button onClick={() => navigate(service.page)} className="text-sm text-white/60 hover:text-[#F59E0B] transition-colors font-[family-name:var(--font-inter)]">
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations Column */}
          <div>
            <h4 className="font-bold text-white mb-5 font-[family-name:var(--font-poppins)]">Destinations</h4>
            <ul className="space-y-3">
              {destinations.map((dest) => (
                <li key={dest.page}>
                  <button onClick={() => navigate(dest.page)} className="text-sm text-white/60 hover:text-[#F59E0B] transition-colors font-[family-name:var(--font-inter)]">
                    {dest.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-bold text-white mb-5 font-[family-name:var(--font-poppins)]">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-white/60 font-[family-name:var(--font-inter)]">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#F59E0B]" />
                House No: 32, Road No: 15, Nikunja-2, Khilkhet, Dhaka-1229
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60 font-[family-name:var(--font-inter)]">
                <Phone className="w-4 h-4 flex-shrink-0 text-[#F59E0B]" />
                <a href="tel:+8801341934398" className="hover:text-[#F59E0B] transition-colors">01341-934398</a>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60 font-[family-name:var(--font-inter)]">
                <Mail className="w-4 h-4 flex-shrink-0 text-[#F59E0B]" />
                <a href="mailto:hometoabroadbd@gmail.com" className="hover:text-[#F59E0B] transition-colors">hometoabroadbd@gmail.com</a>
              </li>
              <li className="pt-2">
                <Button onClick={() => navigate("contact")} size="sm" className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold rounded-lg text-sm">
                  <Plane className="w-4 h-4 mr-2" /> Book Consultation
                </Button>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/40 font-[family-name:var(--font-inter)] text-center sm:text-left">
              &copy; {new Date().getFullYear()} Home To Abroad. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-xs text-white/40 hover:text-white/60 transition-colors font-[family-name:var(--font-inter)]">Privacy Policy</a>
              <a href="#" className="text-xs text-white/40 hover:text-white/60 transition-colors font-[family-name:var(--font-inter)]">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
