"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/splash-screen";
import LeadCapture from "@/components/lead-capture-section";
import { RouterProvider, useRouter, type Page } from "@/lib/router";
import Navbar from "@/components/navbar";
import HomePage from "@/components/pages/home-page";
import StudyAbroadPage from "@/components/pages/study-abroad-page";
import SkilledMigrationPage from "@/components/pages/skilled-migration-page";
import WorkPermitPage from "@/components/pages/work-permit-page";
import TouristVisaPage from "@/components/pages/tourist-visa-page";
import HajjUmrahPage from "@/components/pages/hajj-umrah-page";
import AboutPage from "@/components/pages/about-page";
import ContactPage from "@/components/pages/contact-page";
import CountryPage from "@/components/pages/country-page";
import Footer from "@/components/footer";
import React from "react";

function AppContent() {
  const { currentPage } = useRouter();

  const pages: Record<string, React.ReactNode> = {
    home: <HomePage />,
    "study-abroad": <StudyAbroadPage />,
    "skilled-migration": <SkilledMigrationPage />,
    "work-permit": <WorkPermitPage />,
    "tourist-visa": <TouristVisaPage />,
    "hajj-umrah": <HajjUmrahPage />,
    about: <AboutPage />,
    contact: <ContactPage />,
    "country-malta": <CountryPage country="malta" />,
    "country-new-zealand": <CountryPage country="new-zealand" />,
    "country-hungary": <CountryPage country="hungary" />,
    "country-australia": <CountryPage country="australia" />,
    "country-italy": <CountryPage country="italy" />,
    "country-austria": <CountryPage country="austria" />,
    "country-czech-republic": <CountryPage country="czech-republic" />,
    "country-malaysia": <CountryPage country="malaysia" />,
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <div key={currentPage}>
            {pages[currentPage] || <HomePage />}
          </div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

function getSessionFlags(): { splashSeen: boolean; leadCaptured: boolean } {
  if (typeof window === "undefined") return { splashSeen: false, leadCaptured: false };
  return {
    splashSeen: sessionStorage.getItem("splashSeen") === "true",
    leadCaptured: sessionStorage.getItem("leadCaptured") === "true",
  };
}

export default function Home() {
  const flags = getSessionFlags();

  const [showSplash, setShowSplash] = useState(!flags.splashSeen);
  const [showLeadCapture, setShowLeadCapture] = useState(
    flags.splashSeen && !flags.leadCaptured
  );

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
    const leadCaptured = sessionStorage.getItem("leadCaptured");
    if (!leadCaptured) {
      setTimeout(() => setShowLeadCapture(true), 500);
    }
  }, []);

  const handleLeadCaptureClose = useCallback(() => {
    setShowLeadCapture(false);
    sessionStorage.setItem("leadCaptured", "true");
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>
      <AnimatePresence>
        {showLeadCapture && <LeadCapture onClose={handleLeadCaptureClose} />}
      </AnimatePresence>
      <RouterProvider>
        <AppContent />
      </RouterProvider>
    </>
  );
}
