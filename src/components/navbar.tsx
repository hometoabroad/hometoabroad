"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Plane } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Study Abroad", href: "#study-abroad" },
  { label: "Migration", href: "#migration" },
  { label: "Mentorship", href: "#mentorship" },
  { label: "Countries", href: "#countries" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home");
            }}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
              <img
                src="/images/logo.png"
                alt="Home To Abroad"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-bold text-base lg:text-lg leading-tight font-[family-name:var(--font-poppins)] ${
                  scrolled ? "text-[#2F6FA5]" : "text-white"
                }`}
              >
                Home To Abroad
              </span>
              <span
                className={`text-[10px] lg:text-xs leading-tight ${
                  scrolled ? "text-[#64748b]" : "text-white/70"
                }`}
              >
                Migration & Education Experts
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`px-3 xl:px-4 py-2 rounded-lg text-sm font-medium transition-colors font-[family-name:var(--font-inter)] ${
                  scrolled
                    ? "text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+1234567890"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                scrolled ? "text-[#2F6FA5]" : "text-white"
              }`}
            >
              <Phone className="w-4 h-4" />
              <span>+1 (234) 567-890</span>
            </a>
            <Button
              onClick={() => handleNavClick("#contact")}
              className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold rounded-lg px-5 py-2.5 shadow-md hover:shadow-lg transition-all"
            >
              <Plane className="w-4 h-4 mr-2" />
              Book Free Consultation
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={`lg:hidden ${scrolled ? "text-[#1F2937]" : "text-white"}`}
              >
                <Menu className="w-6 h-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-white p-0">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col h-full">
                {/* Mobile header */}
                <div className="flex items-center justify-between p-4 border-b">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg overflow-hidden">
                      <img
                        src="/images/logo.png"
                        alt="Home To Abroad"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="font-bold text-[#2F6FA5] text-lg font-[family-name:var(--font-poppins)]">
                      Home To Abroad
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setOpen(false)}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* Mobile nav links */}
                <div className="flex-1 py-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="flex items-center px-6 py-3.5 text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5 transition-colors text-base font-medium font-[family-name:var(--font-inter)]"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>

                {/* Mobile CTA */}
                <div className="p-4 border-t space-y-3">
                  <a
                    href="tel:+1234567890"
                    className="flex items-center gap-2 text-sm text-[#2F6FA5] font-medium px-2"
                  >
                    <Phone className="w-4 h-4" />
                    +1 (234) 567-890
                  </a>
                  <Button
                    onClick={() => handleNavClick("#contact")}
                    className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold rounded-lg py-3"
                  >
                    <Plane className="w-4 h-4 mr-2" />
                    Book Free Consultation
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
