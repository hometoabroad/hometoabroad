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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const services = [
  "Study Abroad",
  "Skilled Migration",
  "PR & Immigration",
  "Mentorship Program",
  "IELTS Preparation",
  "Scholarship Guidance",
];

const destinations = [
  "Canada",
  "United Kingdom",
  "Australia",
  "United States",
  "New Zealand",
  "Germany",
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

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToHome = () => {
    const el = document.querySelector("#home");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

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
            <button
              onClick={scrollToHome}
              className="flex items-center gap-2 mb-5"
            >
              <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-white/10 p-1">
                <img
                  src="/images/logo.png"
                  alt="Home To Abroad"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-left">
                <span className="font-bold text-lg text-white font-[family-name:var(--font-poppins)]">
                  Home To Abroad
                </span>
              </div>
            </button>
            <p className="text-sm text-white/60 leading-relaxed mb-6 font-[family-name:var(--font-inter)]">
              Your trusted partner for international education and migration.
              We&apos;ve helped 10,000+ students and professionals achieve their
              global dreams since 2016.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:bg-[#2F6FA5] hover:text-white transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-bold text-white mb-5 font-[family-name:var(--font-poppins)]">
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToContact();
                    }}
                    className="text-sm text-white/60 hover:text-[#F59E0B] transition-colors font-[family-name:var(--font-inter)]"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations Column */}
          <div>
            <h4 className="font-bold text-white mb-5 font-[family-name:var(--font-poppins)]">
              Destinations
            </h4>
            <ul className="space-y-3">
              {destinations.map((dest) => (
                <li key={dest}>
                  <a
                    href="#countries"
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.querySelector("#countries");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm text-white/60 hover:text-[#F59E0B] transition-colors font-[family-name:var(--font-inter)]"
                  >
                    {dest}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-bold text-white mb-5 font-[family-name:var(--font-poppins)]">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="text-sm text-white/60 font-[family-name:var(--font-inter)]">
                123 Immigration Street
              </li>
              <li className="text-sm text-white/60 font-[family-name:var(--font-inter)]">
                Toronto, ON M5V 3A8, Canada
              </li>
              <li className="text-sm text-white/60 font-[family-name:var(--font-inter)]">
                <a
                  href="tel:+1234567890"
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="text-sm text-white/60 font-[family-name:var(--font-inter)]">
                <a
                  href="mailto:hello@hometoabroad.com"
                  className="hover:text-[#F59E0B] transition-colors"
                >
                  hello@hometoabroad.com
                </a>
              </li>
              <li className="pt-2">
                <Button
                  onClick={scrollToContact}
                  size="sm"
                  className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold rounded-lg text-sm"
                >
                  <Plane className="w-4 h-4 mr-2" />
                  Book Consultation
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
              © {new Date().getFullYear()} Home To Abroad. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="text-xs text-white/40 hover:text-white/60 transition-colors font-[family-name:var(--font-inter)]"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-xs text-white/40 hover:text-white/60 transition-colors font-[family-name:var(--font-inter)]"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
