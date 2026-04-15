"use client";

import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import SplashScreen from "@/components/splash-screen";
import LeadCapture from "@/components/lead-capture-section";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

function getSessionFlags(): { splashSeen: boolean; leadCaptured: boolean } {
  if (typeof window === "undefined") return { splashSeen: false, leadCaptured: false };
  return {
    splashSeen: sessionStorage.getItem("splashSeen") === "true",
    leadCaptured: sessionStorage.getItem("leadCaptured") === "true",
  };
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const flags = getSessionFlags();
  const [showSplash, setShowSplash] = useState(!flags.splashSeen);
  const [showLeadCapture, setShowLeadCapture] = useState(flags.splashSeen && !flags.leadCaptured);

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
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </>
  );
}
