/**
 * NEXUS Dashboard — Navbar Component
 * Sticky glassmorphism navigation bar with blur background and accent highlights.
 */

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LayoutDashboard, RefreshCw, Settings, Menu, X, Compass, CloudLightning, TrendingUp } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Navbar({ onRefreshAll }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
    { label: "Refresh", icon: RefreshCw, onClick: onRefreshAll },
    { label: "Settings", icon: Settings, onClick: () => router.push("/settings") },
  ];

  const mobileNavItems = [
    { label: "Dashboard", icon: LayoutDashboard, onClick: () => { router.push("/"); window.scrollTo({ top: 0, behavior: "smooth" }); } },
    { label: "News Explorer", icon: Compass, onClick: () => router.push("/explorer") },
    { label: "Weather Radar", icon: CloudLightning, onClick: () => router.push("/weather") },
    { label: "Crypto Market", icon: TrendingUp, onClick: () => router.push("/crypto") },
    { isDivider: true },
    { label: "Refresh", icon: RefreshCw, onClick: onRefreshAll },
    { label: "Settings", icon: Settings, onClick: () => router.push("/settings") },
  ];

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full backdrop-blur-xl bg-black/60 border-b border-[#1a1a1a]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Mobile Only */}
          <div className="flex items-center gap-2 lg:hidden">
            <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
            <span className="text-lg font-bold tracking-[0.2em] text-white">
              NEXUS
            </span>
          </div>

          {/* Search Placeholder / Spacer for Desktop */}
          <div className="hidden lg:flex flex-1 items-center max-w-md">
            <div className="w-full h-10 px-4 rounded-xl bg-[#ffffff06] border border-[#1a1a1a] flex items-center text-xs text-[#555]">
              Search dashboard...
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={item.onClick}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-[#a0a0a0] hover:text-accent hover:bg-[#ffffff06] transition-all duration-200"
              >
                <item.icon size={15} />
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-[#ffffff08] text-[#a0a0a0] transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4 border-t border-[#1a1a1a]"
          >
            {mobileNavItems.map((item, i) => {
              if (item.isDivider) {
                return <div key={`divider-${i}`} className="h-px bg-[#1a1a1a] my-2 mx-4" />;
              }
              return (
                <button
                  key={item.label}
                  onClick={() => {
                    item.onClick?.();
                    setMenuOpen(false);
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-[#a0a0a0] hover:text-accent hover:bg-[#ffffff06] transition-all duration-200"
                >
                  <item.icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
