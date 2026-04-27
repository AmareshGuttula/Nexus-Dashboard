/**
 * NEXUS Dashboard — Home Page
 * Main dashboard grid with all data cards, navbar, and sidebar.
 * Uses client-side rendering for interactive features.
 */

"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import WeatherCard from "@/components/WeatherCard";
import CryptoCard from "@/components/CryptoCard";
import NewsCard from "@/components/NewsCard";
import SystemStatusCard from "@/components/SystemStatusCard";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [refreshKey, setRefreshKey] = useState(0);

  const handleRefreshAll = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId);
    if (sectionId === "dashboard") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-black">
      {/* Sidebar - Desktop Only */}
      <Sidebar activeSection={activeSection} onSectionClick={handleSectionClick} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onRefreshAll={handleRefreshAll} />

        <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
            id="dashboard"
          >
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Dashboard Overview
            </h1>
            <p className="text-sm text-[#555] mt-1">
              Welcome back, Amaresh. Here's what's happening today.
            </p>
          </motion.div>

          {/* Responsive Card Grid */}
          <div
            key={refreshKey}
            className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6"
          >
            <div id="weather" className="h-full">
              <WeatherCard />
            </div>
            <div id="crypto" className="h-full">
              <CryptoCard />
            </div>
            <div id="news" className="h-full">
              <NewsCard />
            </div>
            <div id="system" className="h-full">
              <SystemStatusCard />
            </div>
            
            <div className="hidden 2xl:block opacity-0" />
          </div>
        </main>
      </div>
    </div>
  );
}
