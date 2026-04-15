"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Priya Sharma",
    country: "🇨🇦",
    countryName: "Canada",
    service: "Study Abroad",
    rating: 5,
    quote:
      "Home To Abroad made my dream of studying in Canada a reality. Their team guided me through every step, from university selection to visa processing. I couldn't have done it without them!",
  },
  {
    name: "Ahmed Hassan",
    country: "🇦🇺",
    countryName: "Australia",
    service: "Skilled Migration",
    rating: 5,
    quote:
      "The express entry process seemed overwhelming, but Home To Abroad simplified everything. Their transparent approach and constant support gave me the confidence to succeed. I got my PR in just 8 months!",
  },
  {
    name: "Maria Rodriguez",
    country: "🇬🇧",
    countryName: "United Kingdom",
    service: "Study Abroad",
    rating: 5,
    quote:
      "I was rejected twice before coming to Home To Abroad. They reviewed my entire profile, fixed the gaps, and helped me secure admission to a top UK university with a scholarship. Life-changing!",
  },
  {
    name: "Raj Patel",
    country: "🇺🇸",
    countryName: "United States",
    service: "Study Abroad",
    rating: 5,
    quote:
      "From IELTS prep to getting my F1 visa approved, the team was phenomenal. Their mentorship program kept me on track and their post-arrival support helped me settle in seamlessly.",
  },
  {
    name: "Sophie Chen",
    country: "🇨🇦",
    countryName: "Canada",
    service: "PR & Immigration",
    rating: 5,
    quote:
      "My family and I wanted to move to Canada permanently. Home To Abroad handled our entire PR application with expertise. We are now proud Canadian permanent residents. Thank you!",
  },
  {
    name: "David Okafor",
    country: "🇬🇧",
    countryName: "United Kingdom",
    service: "Skilled Migration",
    rating: 5,
    quote:
      "The personalized mentorship I received was outstanding. My consultant understood my career goals and found the perfect pathway for me. Professional, reliable, and truly caring.",
  },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const itemsPerView = typeof window !== "undefined" && window.innerWidth >= 1024 ? 3 : typeof window !== "undefined" && window.innerWidth >= 640 ? 2 : 1;

  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => Math.min(prev + 1, maxIndex));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => Math.max(prev - 1, 0));
  }, []);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [maxIndex]);

  return (
    <section
      id="testimonials"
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
          <span className="inline-block text-sm font-semibold text-[#F59E0B] uppercase tracking-wider mb-3 font-[family-name:var(--font-inter)]">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1F2937] mb-4 font-[family-name:var(--font-poppins)]">
            Success Stories From{" "}
            <span className="text-[#2F6FA5]">Our Clients</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
            Hear from real people who turned their international dreams into
            reality with our guidance.
          </p>
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Navigation Buttons */}
          <div className="flex items-center justify-end gap-2 mb-6">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              disabled={current === 0}
              className="rounded-full border-[#2F6FA5]/30 text-[#2F6FA5] hover:bg-[#2F6FA5] hover:text-white disabled:opacity-30"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              disabled={current === maxIndex}
              className="rounded-full border-[#2F6FA5]/30 text-[#2F6FA5] hover:bg-[#2F6FA5] hover:text-white disabled:opacity-30"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Cards */}
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: `-${current * (100 / itemsPerView + 1.5)}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="flex-shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 lg:p-8 h-full flex flex-col hover:shadow-lg transition-shadow">
                    {/* Quote Icon */}
                    <Quote className="w-8 h-8 text-[#2F6FA5]/20 mb-4" />

                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-[#475569] text-sm leading-relaxed mb-6 flex-1 font-[family-name:var(--font-inter)]">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                      <div className="w-10 h-10 rounded-full bg-[#2F6FA5] flex items-center justify-center text-white font-bold text-sm font-[family-name:var(--font-poppins)]">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-[#1F2937] text-sm font-[family-name:var(--font-inter)]">
                          {testimonial.name}
                        </div>
                        <div className="text-xs text-[#64748b] font-[family-name:var(--font-inter)]">
                          {testimonial.country} {testimonial.countryName} · {testimonial.service}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > current ? 1 : -1);
                  setCurrent(i);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === current
                    ? "bg-[#2F6FA5] w-8"
                    : "bg-[#2F6FA5]/20 hover:bg-[#2F6FA5]/40"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
