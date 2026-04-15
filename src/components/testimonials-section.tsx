"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Rafiq Hossain",
    country: "🇨🇦",
    countryName: "Canada",
    service: "Study Abroad",
    rating: 5,
    quote:
      "Home To Abroad made my dream of studying in Canada a reality. Their team guided me through every step — from university selection to visa processing. I'm now pursuing my master's at the University of Toronto!",
  },
  {
    name: "Fatima Akter",
    country: "🇦🇺",
    countryName: "Australia",
    service: "Skilled Migration",
    rating: 5,
    quote:
      "The skilled migration process seemed overwhelming, but Home To Abroad simplified everything. Their transparent approach and constant support gave me confidence. I got my Australian PR in just 10 months!",
  },
  {
    name: "Tanvir Ahmed",
    country: "🇬🇧",
    countryName: "United Kingdom",
    service: "Study Abroad",
    rating: 5,
    quote:
      "I was worried about the UK student visa process, but the Home To Abroad team made it seamless. They helped me secure admission to a top UK university with a scholarship. Truly grateful for their support!",
  },
  {
    name: "Nusrat Jahan",
    country: "🇺🇸",
    countryName: "United States",
    service: "Study Abroad",
    rating: 5,
    quote:
      "From IELTS prep to getting my F1 visa approved, the team was phenomenal. Their genuine care for students is rare. I'm now studying Computer Science in the US with a full scholarship.",
  },
  {
    name: "Kamal Uddin",
    country: "🇲🇾",
    countryName: "Malaysia",
    service: "Study Abroad",
    rating: 5,
    quote:
      "Malaysia was the perfect affordable option for me. Home To Abroad found me an excellent program at a reasonable cost. Their follow-up and support even after reaching Malaysia was outstanding.",
  },
  {
    name: "Amina Begum",
    country: "🇸🇦",
    countryName: "Saudi Arabia",
    service: "Hajj & Umrah",
    rating: 5,
    quote:
      "Performing Hajj was a lifelong dream. Home To Abroad's Hajj package was well-organized, affordable, and spiritually fulfilling. The accommodation near Masjid al-Haram was excellent. Highly recommended!",
  },
];

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const getItemsPerView = () => {
    if (typeof window === "undefined") return 1;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  };

  const itemsPerView = getItemsPerView();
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
            Hear from real Bangladeshis who turned their international dreams
            into reality with our guidance.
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
