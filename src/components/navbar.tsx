"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Plane, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Menu, X, GraduationCap, Briefcase, Globe, Compass, Users } from "lucide-react";

const serviceLinks = [
  { label: "Study Abroad", href: "/study-abroad", icon: GraduationCap },
  { label: "Skilled Migration", href: "/skilled-migration", icon: Briefcase },
  { label: "Work Permit", href: "/work-permit", icon: Briefcase },
  { label: "Tourist Visa", href: "/tourist-visa", icon: Compass },
  { label: "Hajj & Umrah", href: "/hajj-umrah", icon: Users },
];

const servicePaths = ["/study-abroad", "/skilled-migration", "/work-permit", "/tourist-visa", "/hajj-umrah"];

const countryLinks = [
  { label: "Australia", flag: "\u{1F1E6}\u{1F1FA}", href: "/countries/australia" },
  { label: "New Zealand", flag: "\u{1F1F3}\u{1F1FF}", href: "/countries/new-zealand" },
  { label: "Malaysia", flag: "\u{1F1F2}\u{1F1FE}", href: "/countries/malaysia" },
  { label: "Italy", flag: "\u{1F1EE}\u{1F1F9}", href: "/countries/italy" },
  { label: "Austria", flag: "\u{1F1E6}\u{1F1F9}", href: "/countries/austria" },
  { label: "Czech Republic", flag: "\u{1F1E8}\u{1F1FF}", href: "/countries/czech-republic" },
  { label: "Malta", flag: "\u{1F1F2}\u{1F1F9}", href: "/countries/malta" },
  { label: "Hungary", flag: "\u{1F1ED}\u{1F1FA}", href: "/countries/hungary" },
];

export default function Navbar() {
  const pathname = usePathname();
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

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setCountriesOpen(false);
  }, [pathname]);

  const isHomePage = pathname === "/";

  const navBtnClass = (isActive: boolean) =>
    `px-3 xl:px-4 py-2 rounded-lg text-sm font-medium transition-colors font-[family-name:var(--font-inter)] ${
      isActive
        ? scrolled ? "text-[#2F6FA5] bg-[#2F6FA5]/10" : "text-white bg-white/15"
        : scrolled ? "text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5" : "text-white/90 hover:text-white hover:bg-white/10"
    }`;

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
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-11 lg:h-14 w-auto flex-shrink-0">
              <img
                src="/images/logo-vertical.png"
                alt="Home To Abroad"
                className="h-full w-auto object-contain"
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className={navBtnClass(pathname === "/")}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div
              onMouseEnter={handleServicesEnter}
              onMouseLeave={handleServicesLeave}
              className="relative"
            >
              <button className={navBtnClass(servicePaths.some((p) => pathname.startsWith(p)))}>
                Services
                <ChevronDown className={`w-4 h-4 transition-transform ml-1 ${servicesOpen ? "rotate-180" : ""}`} />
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
                        <Link
                          key={link.href}
                          href={link.href}
                          className={`flex items-center gap-3 w-full px-4 py-3 text-left text-sm transition-colors font-[family-name:var(--font-inter)] ${
                            pathname === link.href
                              ? "bg-[#2F6FA5]/10 text-[#2F6FA5] font-semibold"
                              : "text-[#1F2937] hover:bg-[#F8FAFC] hover:text-[#2F6FA5]"
                          }`}
                        >
                          <Icon className="w-4 h-4 flex-shrink-0" />
                          {link.label}
                        </Link>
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
              <button className={navBtnClass(pathname.startsWith("/countries"))}>
                Countries
                <ChevronDown className={`w-4 h-4 transition-transform ml-1 ${countriesOpen ? "rotate-180" : ""}`} />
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
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`flex items-center gap-2 w-full px-4 py-2.5 text-left text-sm transition-colors font-[family-name:var(--font-inter)] ${
                          pathname === link.href
                            ? "bg-[#2F6FA5]/10 text-[#2F6FA5] font-semibold"
                            : "text-[#1F2937] hover:bg-[#F8FAFC] hover:text-[#2F6FA5]"
                        }`}
                      >
                        <span className="text-base">{link.flag}</span>
                        <span>{link.label}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/about"
              className={navBtnClass(pathname === "/about")}
            >
              About Us
            </Link>

            <Link
              href="/contact"
              className={navBtnClass(pathname === "/contact")}
            >
              Contact
            </Link>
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
            <Link href="/contact">
              <Button className="bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold rounded-lg px-5 py-2.5 shadow-md hover:shadow-lg transition-all">
                <Plane className="w-4 h-4 mr-2" />
                Book Free Consultation
              </Button>
            </Link>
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
                  <Link href="/" onClick={() => setOpen(false)}>
                    <div className="h-9 w-auto">
                      <img src="/images/logo-vertical.png" alt="Home To Abroad" className="h-full w-auto object-contain" />
                    </div>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                <div className="flex-1 py-4 overflow-y-auto">
                  <Link href="/" onClick={() => setOpen(false)} className={`flex items-center w-full px-6 py-3.5 text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5 transition-colors text-base font-medium font-[family-name:var(--font-inter)] ${pathname === "/" ? "text-[#2F6FA5] bg-[#2F6FA5]/5 font-semibold" : ""}`}>
                    Home
                  </Link>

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
                              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`flex items-center gap-3 w-full pl-10 pr-6 py-2.5 text-sm transition-colors font-[family-name:var(--font-inter)] ${pathname === link.href ? "text-[#2F6FA5] bg-[#2F6FA5]/5 font-semibold" : "text-[#64748b] hover:text-[#2F6FA5]"}`}>
                                <Icon className="w-4 h-4" />
                                {link.label}
                              </Link>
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
                            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`flex items-center gap-2 w-full pl-10 pr-6 py-2.5 text-sm transition-colors font-[family-name:var(--font-inter)] ${pathname === link.href ? "text-[#2F6FA5] bg-[#2F6FA5]/5 font-semibold" : "text-[#64748b] hover:text-[#2F6FA5]"}`}>
                              <span>{link.flag}</span>
                              <span>{link.label}</span>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="border-t border-slate-100">
                    <Link href="/about" onClick={() => setOpen(false)} className={`flex items-center w-full px-6 py-3.5 text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5 transition-colors text-base font-medium font-[family-name:var(--font-inter)] ${pathname === "/about" ? "text-[#2F6FA5] bg-[#2F6FA5]/5 font-semibold" : ""}`}>
                      About Us
                    </Link>
                  </div>
                  <div className="border-t border-slate-100">
                    <Link href="/contact" onClick={() => setOpen(false)} className={`flex items-center w-full px-6 py-3.5 text-[#1F2937] hover:text-[#2F6FA5] hover:bg-[#2F6FA5]/5 transition-colors text-base font-medium font-[family-name:var(--font-inter)] ${pathname === "/contact" ? "text-[#2F6FA5] bg-[#2F6FA5]/5 font-semibold" : ""}`}>
                      Contact
                    </Link>
                  </div>
                </div>

                <div className="p-4 border-t space-y-3">
                  <a href="tel:+8801341934398" className="flex items-center gap-2 text-sm text-[#2F6FA5] font-medium px-2">
                    <Phone className="w-4 h-4" /> 01341-934398
                  </a>
                  <Link href="/contact" onClick={() => setOpen(false)}>
                    <Button className="w-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold rounded-lg py-3">
                      <Plane className="w-4 h-4 mr-2" /> Book Free Consultation
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
