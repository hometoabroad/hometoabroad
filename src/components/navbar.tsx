"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Plane, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { useRouter, type Page } from "@/lib/router";
import { Menu, X, GraduationCap, Briefcase, Globe, Compass, Users } from "lucide-react";

const serviceLinks = [
  { label: "Study Abroad", page: "study-abroad" as Page, icon: GraduationCap },
  { label: "Skilled Migration", page: "skilled-migration" as Page, icon: Briefcase },
  { label: "Work Permit", page: "work-permit" as Page, icon: Briefcase },
  { label: "Tourist Visa", page: "tourist-visa" as Page, icon: Compass },
  { label: "Hajj & Umrah", page: "hajj-umrah" as Page, icon: Users },
];

const countryLinks = [
  { label: "🇦🇺 Australia", page: "country-australia" as Page },
  { label: "🇳🇿 New Zealand", page: "country-new-zealand" as Page },
  { label: "🇲🇾 Malaysia", page: "country-malaysia" as Page },
  { label: "🇮🇹 Italy", page: "country-italy" as Page },
  { label: "🇦🇹 Austria", page: "country-austria" as Page },
  { label: "🇨🇿 Czech Republic", page: "country-czech-republic" as Page },
  { label: "🇲🇹 Malta", page: "country-malta" as Page },
  { label: "🇭🇺 Hungary", page: "country-hungary" as Page },
];

export default function Navbar() {
  const { navigate, currentPage } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [countriesOpen, setCountriesOpen] = useState(false);
  const servicesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countriesTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when navigating
  const handleNavigate = (page: Page) => {
    navigate(page);
    setOpen(false);
    setServicesOpen(false);
    setCountriesOpen(false);
  };

  const handleServicesEnter = () => {
    if (servicesTimeoutRef.current) clearTimeout(servicesTimeoutRef.current);
    setServicesOpen(true);
    setCountriesOpen(false);
  };

  const handleServicesLeave = () => {
    servicesTimeoutRef.current = setTimeout(() => setServicesOpen(false), 200);
  };

  const handleCountriesEnter = () => {
    if (countriesTimeoutRef.current) clearTimeout(countriesTimeoutRef.current);
    setCountriesOpen(true);
    setServicesOpen(false);
  };

  const handleCountriesLeave = () => {
    countriesTimeoutRef.current = setTimeout(() => setCountriesOpen(false), 200);
  };

  const isHomePage = currentPage === "home";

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
          <button
            onClick={() => handleNavigate("home")}
            className="flex items-center gap-2 group"
          >
            <div className="h-11 lg:h-14 w-auto flex-shrink-0">
              <img
                src="/images/logo-vertical.png"
                alt="Home To Abroad"
                className="h-full w-auto object-contain"
              />
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            <button
              onClick={() => handleNavigate("home")}
              className={`px-3 xl:px-4 py-2 rounded-lg text-sm font-medium transition-colors font-[family-name:var(--font-inter)] ${
                currentPage === "home"
                  ? scrolled ? "text-[#2F6FA5] bg-[#2F6FA5]/10" : "text-white bg-white/15"
                  : scrolled ? "text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5" : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              Home
            </button>

            {/* Services Dropdown */}
            <div
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
              className="relative"
            >
              <button className={`flex items-center gap-1 px-3 xl:px-4 py-2 rounded-lg text-sm font-medium transition-colors font-[family-name:var(--font-inter)] ${
                ["study-abroad", "skilled-migration", "work-permit", "tourist-visa", "hajj-umrah"].includes(currentPage)
                  ? scrolled ? "text-[#2F6FA5] bg-[#2F6FA5]/10" : "text-white bg-white/15"
                  : scrolled ? "text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5" : "text-white/90 hover:text-white hover:bg-white/10"
              }`}>
                Services
                <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={handleServicesEnter}
                    onMouseLeave={handleServicesLeave}
                    className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden"
                  >
                    {serviceLinks.map((link) => {
                      const Icon = link.icon;
                      return (
                        <button
                          key={link.page}
                          onClick={() => handleNavigate(link.page)}
                          className={`flex items-center gap-3 w-full px-4 py-3 text-left text-sm transition-colors font-[family-name:var(--font-inter)] ${
                            currentPage === link.page
                              ? "bg-[#2F6FA5]/10 text-[#2F6FA5] font-semibold"
                              : "text-[#1F2937] hover:bg-[#F8FAFC] hover:text-[#2F6FA5]"
                          }`}
                        >
                          <Icon className="w-4 h-4 flex-shrink-0" />
                          {link.label}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Countries Dropdown */}
            <div
              onMouseEnter={handleCountriesEnter}
              onMouseLeave={handleCountriesLeave}
              className="relative"
            >
              <button className={`flex items-center gap-1 px-3 xl:px-4 py-2 rounded-lg text-sm font-medium transition-colors font-[family-name:var(--font-inter)] ${
                currentPage.startsWith("country-")
                  ? scrolled ? "text-[#2F6FA5] bg-[#2F6FA5]/10" : "text-white bg-white/15"
                  : scrolled ? "text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5" : "text-white/90 hover:text-white hover:bg-white/10"
              }`}>
                Countries
                <ChevronDown className={`w-4 h-4 transition-transform ${countriesOpen ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {countriesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    onMouseEnter={handleCountriesEnter}
                    onMouseLeave={handleCountriesLeave}
                    className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden"
                  >
                    {countryLinks.map((link) => (
                      <button
                        key={link.page}
                        onClick={() => handleNavigate(link.page)}
                        className={`flex items-center gap-2 w-full px-4 py-2.5 text-left text-sm transition-colors font-[family-name:var(--font-inter)] ${
                          currentPage === link.page
                            ? "bg-[#2F6FA5]/10 text-[#2F6FA5] font-semibold"
                            : "text-[#1F2937] hover:bg-[#F8FAFC] hover:text-[#2F6FA5]"
                        }`}
                      >
                        <span className="text-base">{link.label.split(" ")[0]}</span>
                        <span>{link.label.split(" ").slice(1).join(" ")}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => handleNavigate("about")}
              className={`px-3 xl:px-4 py-2 rounded-lg text-sm font-medium transition-colors font-[family-name:var(--font-inter)] ${
                currentPage === "about"
                  ? scrolled ? "text-[#2F6FA5] bg-[#2F6FA5]/10" : "text-white bg-white/15"
                  : scrolled ? "text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5" : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              About Us
            </button>

            <button
              onClick={() => handleNavigate("contact")}
              className={`px-3 xl:px-4 py-2 rounded-lg text-sm font-medium transition-colors font-[family-name:var(--font-inter)] ${
                currentPage === "contact"
                  ? scrolled ? "text-[#2F6FA5] bg-[#2F6FA5]/10" : "text-white bg-white/15"
                  : scrolled ? "text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5" : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              Contact
            </button>
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+8801341934398"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                scrolled ? "text-[#2F6FA5]" : "text-white"
              }`}
            >
              <Phone className="w-4 h-4" />
              <span>01341-934398</span>
            </a>
            <Button
              onClick={() => handleNavigate("contact")}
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
                <div className="flex items-center justify-between p-4 border-b">
                  <div className="h-9 w-auto">
                    <img src="/images/logo-vertical.png" alt="Home To Abroad" className="h-full w-auto object-contain" />
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                <div className="flex-1 py-4 overflow-y-auto">
                  <button onClick={() => handleNavigate("home")} className={`flex items-center w-full px-6 py-3.5 text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5 transition-colors text-base font-medium font-[family-name:var(--font-inter)] ${currentPage === "home" ? "text-[#2F6FA5] bg-[#2F6FA5]/5 font-semibold" : ""}`}>
                    Home
                  </button>

                  {/* Services */}
                  <div className="border-t border-slate-100">
                    <button onClick={() => setServicesOpen(!servicesOpen)} className="flex items-center justify-between w-full px-6 py-3.5 text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5 transition-colors text-base font-medium font-[family-name:var(--font-inter)]">
                      Services
                      <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                          {serviceLinks.map((link) => {
                            const Icon = link.icon;
                            return (
                              <button key={link.page} onClick={() => handleNavigate(link.page)} className={`flex items-center gap-3 w-full pl-10 pr-6 py-2.5 text-sm transition-colors font-[family-name:var(--font-inter)] ${currentPage === link.page ? "text-[#2F6FA5] bg-[#2F6FA5]/5 font-semibold" : "text-[#64748b] hover:text-[#2F6FA5]"}`}>
                                <Icon className="w-4 h-4" />
                                {link.label}
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Countries */}
                  <div className="border-t border-slate-100">
                    <button onClick={() => setCountriesOpen(!countriesOpen)} className="flex items-center justify-between w-full px-6 py-3.5 text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5 transition-colors text-base font-medium font-[family-name:var(--font-inter)]">
                      Countries
                      <ChevronDown className={`w-4 h-4 transition-transform ${countriesOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {countriesOpen && (
                        <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                          {countryLinks.map((link) => (
                            <button key={link.page} onClick={() => handleNavigate(link.page)} className={`flex items-center gap-2 w-full pl-10 pr-6 py-2.5 text-sm transition-colors font-[family-name:var(--font-inter)] ${currentPage === link.page ? "text-[#2F6FA5] bg-[#2F6FA5]/5 font-semibold" : "text-[#64748b] hover:text-[#2F6FA5]"}`}>
                              <span>{link.label.split(" ")[0]}</span>
                              <span>{link.label.split(" ").slice(1).join(" ")}</span>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="border-t border-slate-100">
                    <button onClick={() => handleNavigate("about")} className={`flex items-center w-full px-6 py-3.5 text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5 transition-colors text-base font-medium font-[family-name:var(--font-inter)] ${currentPage === "about" ? "text-[#2F6FA5] bg-[#2F6FA5]/5 font-semibold" : ""}`}>
                      About Us
                    </button>
                  </div>
                  <div className="border-t border-slate-100">
                    <button onClick={() => handleNavigate("contact")} className={`flex items-center w-full px-6 py-3.5 text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5 transition-colors text-base font-medium font-[family-name:var(--font-inter)] ${currentPage === "contact" ? "text-[#2F6FA5] bg-[#2F6FA5]/5 font-semibold" : ""}`}>
                      Contact
                    </button>
                  </div>
                </div>

                <div className="p-4 border-t space-y-3">
                  <a href="tel:+8801341934398" className="flex items-center gap-2 text-sm text-[#2F6FA5] font-medium px-2">
                    <Phone className="w-4 h-4" /> 01341-934398
                  </a>
                  <Button onClick={() => handleNavigate("contact")} className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold rounded-lg py-3">
                    <Plane className="w-4 h-4 mr-2" /> Book Free Consultation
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
