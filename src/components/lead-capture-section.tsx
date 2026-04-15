"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { X, Send, Sparkles } from "lucide-react";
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

interface LeadCaptureProps {
  onClose: () => void;
}

const serviceOptions = [
  { value: "study-abroad", label: "Study Abroad" },
  { value: "skilled-migration", label: "Skilled Migration" },
  { value: "work-permit", label: "Work Permit" },
  { value: "tourist-visa", label: "Tourist Visa" },
  { value: "hajj-umrah", label: "Hajj & Umrah" },
  { value: "citizenship-pr", label: "Citizenship/PR" },
];

const countryOptions = [
  { value: "australia", label: "Australia" },
  { value: "new-zealand", label: "New Zealand" },
  { value: "canada", label: "Canada" },
  { value: "uk", label: "United Kingdom" },
  { value: "usa", label: "United States" },
  { value: "italy", label: "Italy" },
  { value: "austria", label: "Austria" },
  { value: "czech-republic", label: "Czech Republic" },
  { value: "scotland", label: "Scotland" },
  { value: "malaysia", label: "Malaysia" },
];

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const cardVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: { opacity: 0, y: 100, transition: { duration: 0.3 } },
};

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.08, duration: 0.4 },
  }),
};

export default function LeadCapture({ onClose }: LeadCaptureProps) {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: "Thank you! 🎉",
      description:
        "We've received your information. Our team will contact you within 24 hours with a personalized plan.",
    });
    setTimeout(() => {
      onClose();
    }, 2500);
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
      />

      {/* Card */}
      <motion.div
        className="fixed inset-x-0 bottom-0 z-[91] sm:inset-auto sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-lg sm:w-full"
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <div className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] overflow-y-auto">
          {/* Header gradient */}
          <div
            className="relative px-6 pt-6 pb-8 rounded-t-3xl sm:rounded-t-3xl"
            style={{
              background:
                "linear-gradient(135deg, #2F6FA5 0%, #4DA3D9 50%, #2F6FA5 100%)",
            }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#F59E0B]/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-white font-[family-name:var(--font-poppins)]">
                  Let&apos;s Find Your Perfect Path Abroad
                </h2>
                <p className="text-sm text-white/80 font-[family-name:var(--font-inter)]">
                  Tell us about yourself and we&apos;ll create a personalized plan
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-7 h-7 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-[#1F2937] mb-2 font-[family-name:var(--font-poppins)]">
                  Your Journey Starts Now!
                </h3>
                <p className="text-sm text-[#64748b] font-[family-name:var(--font-inter)]">
                  Our consultant will reach out to you shortly.
                </p>
              </motion.div>
            ) : (
              <>
                {/* Full Name */}
                <motion.div
                  custom={0}
                  variants={fieldVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <label className="block text-sm font-semibold text-[#1F2937] mb-1.5 font-[family-name:var(--font-inter)]">
                    Full Name *
                  </label>
                  <Input
                    required
                    placeholder="Enter your full name"
                    className="rounded-lg border-slate-200 focus:border-[#2F6FA5] focus:ring-[#2F6FA5]/20"
                  />
                </motion.div>

                {/* Email */}
                <motion.div
                  custom={1}
                  variants={fieldVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <label className="block text-sm font-semibold text-[#1F2937] mb-1.5 font-[family-name:var(--font-inter)]">
                    Email Address *
                  </label>
                  <Input
                    required
                    type="email"
                    placeholder="your@email.com"
                    className="rounded-lg border-slate-200 focus:border-[#2F6FA5] focus:ring-[#2F6FA5]/20"
                  />
                </motion.div>

                {/* Phone */}
                <motion.div
                  custom={2}
                  variants={fieldVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <label className="block text-sm font-semibold text-[#1F2937] mb-1.5 font-[family-name:var(--font-inter)]">
                    Phone Number *
                  </label>
                  <Input
                    required
                    type="tel"
                    placeholder="01XXX-XXXXXX"
                    className="rounded-lg border-slate-200 focus:border-[#2F6FA5] focus:ring-[#2F6FA5]/20"
                  />
                </motion.div>

                {/* Service & Country */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    custom={3}
                    variants={fieldVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <label className="block text-sm font-semibold text-[#1F2937] mb-1.5 font-[family-name:var(--font-inter)]">
                      Service Interest *
                    </label>
                    <Select required>
                      <SelectTrigger className="rounded-lg border-slate-200 focus:border-[#2F6FA5] focus:ring-[#2F6FA5]/20">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {serviceOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </motion.div>

                  <motion.div
                    custom={4}
                    variants={fieldVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <label className="block text-sm font-semibold text-[#1F2937] mb-1.5 font-[family-name:var(--font-inter)]">
                      Preferred Country
                    </label>
                    <Select>
                      <SelectTrigger className="rounded-lg border-slate-200 focus:border-[#2F6FA5] focus:ring-[#2F6FA5]/20">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        {countryOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </motion.div>
                </div>

                {/* Message */}
                <motion.div
                  custom={5}
                  variants={fieldVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <label className="block text-sm font-semibold text-[#1F2937] mb-1.5 font-[family-name:var(--font-inter)]">
                    Message{" "}
                    <span className="text-[#94a3b8] font-normal">(optional)</span>
                  </label>
                  <Textarea
                    placeholder="Tell us about your goals..."
                    rows={3}
                    className="rounded-lg border-slate-200 focus:border-[#2F6FA5] focus:ring-[#2F6FA5]/20 resize-none"
                  />
                </motion.div>

                {/* CTA Button */}
                <motion.div
                  custom={6}
                  variants={fieldVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <Button
                    type="submit"
                    className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold rounded-xl py-3.5 shadow-lg hover:shadow-xl transition-all text-base"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Get My Free Consultation
                  </Button>
                </motion.div>

                {/* Skip */}
                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-sm text-[#94a3b8] hover:text-[#64748b] transition-colors font-[family-name:var(--font-inter)]"
                  >
                    Skip for now
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </motion.div>
    </>
  );
}
