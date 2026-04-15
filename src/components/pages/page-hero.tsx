"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/lib/router";

interface PageHeroProps {
  title: string;
  subtitle: string;
  breadcrumbs: { label: string; page?: string }[];
  gradient?: string;
}

export default function PageHero({
  title,
  subtitle,
  breadcrumbs,
  gradient = "from-[#2F6FA5] to-[#1a4a7a]",
}: PageHeroProps) {
  const { navigate } = useRouter();

  return (
    <section className={`relative bg-gradient-to-r ${gradient} py-16 sm:py-20 lg:py-28 overflow-hidden`}>
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Breadcrumb */}
          <nav className="mb-6" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-white/70 font-[family-name:var(--font-inter)]">
              {breadcrumbs.map((crumb, index) => (
                <li key={index} className="flex items-center gap-2">
                  {index > 0 && <span className="text-white/40">/</span>}
                  {crumb.page ? (
                    <button
                      onClick={() => navigate(crumb.page as any)}
                      className="hover:text-white transition-colors"
                    >
                      {crumb.label}
                    </button>
                  ) : (
                    <span className="text-white font-medium">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 font-[family-name:var(--font-poppins)] leading-tight">
            {title}
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-3xl font-[family-name:var(--font-inter)]">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
