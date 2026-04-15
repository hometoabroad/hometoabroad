"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    detail: "01341-934398",
    subDetail: "Mon-Fri 9AM-6PM",
    link: "tel:+8801341934398",
    color: "#2F6FA5",
  },
  {
    icon: Mail,
    title: "Email Us",
    detail: "info@hometoabroadbd.com",
    subDetail: "Response within 24 hours",
    link: "mailto:info@hometoabroadbd.com",
    color: "#F59E0B",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: "+880 1341-934398",
    subDetail: "Chat with us instantly",
    link: "https://wa.me/8801341934398",
    color: "#25D366",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    detail: "Nikunja-2, Khilkhet",
    subDetail: "Dhaka-1229, Bangladesh",
    link: null,
    color: "#4DA3D9",
  },
];

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: "Message Sent Successfully!",
      description:
        "Thank you for reaching out. Our team will contact you within 24 hours.",
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" ref={ref} className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
            Let&apos;s Start Your{" "}
            <span className="text-[#2F6FA5]">Journey</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            Book your free consultation today. No obligations, no fees — just
            expert guidance to help you make the right decision.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl border border-slate-200 p-6 lg:p-8 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-[#F59E0B]" />
                <span className="text-sm font-semibold text-[#F59E0B] font-[family-name:var(--font-inter)]">
                  Response within 24 hours
                </span>
              </div>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">
                    Thank You!
                  </h3>
                  <p className="text-[#64748b] font-[family-name:var(--font-inter)]">
                    We&apos;ve received your message and will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-[#1F2937] mb-2 font-[family-name:var(--font-inter)]">
                        Full Name *
                      </label>
                      <Input
                        required
                        placeholder="Your full name"
                        className="rounded-lg border-slate-200 focus:border-[#2F6FA5] focus:ring-[#2F6FA5]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#1F2937] mb-2 font-[family-name:var(--font-inter)]">
                        Email Address *
                      </label>
                      <Input
                        required
                        type="email"
                        placeholder="your@email.com"
                        className="rounded-lg border-slate-200 focus:border-[#2F6FA5] focus:ring-[#2F6FA5]/20"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-[#1F2937] mb-2 font-[family-name:var(--font-inter)]">
                        Phone Number *
                      </label>
                      <Input
                        required
                        type="tel"
                        placeholder="01XXX-XXXXXX"
                        className="rounded-lg border-slate-200 focus:border-[#2F6FA5] focus:ring-[#2F6FA5]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-[#1F2937] mb-2 font-[family-name:var(--font-inter)]">
                        Service Interest *
                      </label>
                      <Select required>
                        <SelectTrigger className="rounded-lg border-slate-200 focus:border-[#2F6FA5] focus:ring-[#2F6FA5]/20">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="study-abroad">
                            Study Abroad
                          </SelectItem>
                          <SelectItem value="skilled-migration">
                            Skilled Migration
                          </SelectItem>
                          <SelectItem value="work-permit">
                            Work Permit
                          </SelectItem>
                          <SelectItem value="tourist-visa">
                            Tourist Visa
                          </SelectItem>
                          <SelectItem value="hajj-umrah">
                            Hajj & Umrah
                          </SelectItem>
                          <SelectItem value="citizenship-pr">
                            Citizenship/PR
                          </SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1F2937] mb-2 font-[family-name:var(--font-inter)]">
                      Your Message
                    </label>
                    <Textarea
                      placeholder="Tell us about your goals and how we can help..."
                      rows={4}
                      className="rounded-lg border-slate-200 focus:border-[#2F6FA5] focus:ring-[#2F6FA5]/20 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl py-4 shadow-lg hover:shadow-xl transition-all"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>

                  <p className="text-center text-xs text-[#94a3b8] font-[family-name:var(--font-inter)]">
                    By submitting, you agree to our privacy policy. We never
                    share your data.
                  </p>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((info) => {
              const Icon = info.icon;
              const Wrapper = info.link ? "a" : "div";
              const linkProps = info.link
                ? { href: info.link, target: info.link.startsWith("http") ? "_blank" : undefined, rel: info.link.startsWith("http") ? "noopener noreferrer" : undefined }
                : {};
              return (
                <Wrapper
                  key={info.title}
                  {...(linkProps as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
                  className="block bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${info.color}15` }}
                    >
                      <Icon
                        className="w-6 h-6"
                        style={{ color: info.color }}
                      />
                    </div>
                    <div>
                      <div className="font-bold text-[#1F2937] mb-1 text-sm font-[family-name:var(--font-poppins)]">
                        {info.title}
                      </div>
                      <div className="text-sm text-[#475569] font-[family-name:var(--font-inter)]">
                        {info.detail}
                      </div>
                      <div className="text-xs text-[#94a3b8] mt-0.5 font-[family-name:var(--font-inter)]">
                        {info.subDetail}
                      </div>
                    </div>
                  </div>
                </Wrapper>
              );
            })}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/8801341934398"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold rounded-xl py-4 shadow-lg hover:shadow-xl transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>

            {/* Social Proof */}
            <div className="text-center p-4 bg-white rounded-xl border border-slate-200">
              <p className="text-sm text-[#64748b] font-[family-name:var(--font-inter)]">
                Join <span className="font-bold text-[#2F6FA5]">10,000+</span>{" "}
                people who started their journey with us
              </p>
            </div>
          </motion.div>
        </div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100"
        >
          <div className="flex items-center justify-center py-16 text-[#94a3b8]">
            <div className="text-center">
              <MapPin className="w-10 h-10 mx-auto mb-3 text-[#2F6FA5]/40" />
              <p className="font-semibold text-[#64748b] font-[family-name:var(--font-poppins)]">
                House No: 32, Road No: 15, Nikunja-2, Khilkhet
              </p>
              <p className="text-sm mt-1 font-[family-name:var(--font-inter)]">
                Dhaka-1229, Bangladesh — Visit us for a face-to-face consultation
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
