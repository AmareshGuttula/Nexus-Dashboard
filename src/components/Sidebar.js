/**
 * NEXUS Dashboard — Sidebar Component
 * Fixed side navigation with glassmorphism and accent highlights.
 */

"use client";

import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  Settings,
  Compass,
  CloudLightning,
  TrendingUp
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar({ activeSection, onSectionClick }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "explorer", label: "News Explorer", icon: Compass, href: "/explorer" },
    { id: "weather-radar", label: "Weather Radar", icon: CloudLightning, href: "/weather" },
    { id: "crypto-market", label: "Crypto Market", icon: TrendingUp, href: "/crypto" },
  ];

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="hidden lg:flex flex-col w-64 h-screen sticky top-0 bg-black border-r border-[#1a1a1a] py-8 px-6 z-40"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
        <span className="text-xl font-bold tracking-[0.2em] text-white">
          NEXUS
        </span>
      </div>

      {/* Main Menu */}
      <div className="flex-1 space-y-2">
        <p className="text-[10px] font-bold text-[#555] uppercase tracking-widest mb-4 px-2">
          Dashboard Sections
        </p>
        {menuItems.map((item) => {
          const isActive = activeSection === item.id || pathname === item.href;
          const className = `flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 group ${
            isActive
              ? "bg-[#00ffd510] text-accent font-medium" 
              : "text-[#a0a0a0] hover:text-white hover:bg-[#ffffff06]"
          }`;

          if (item.href) {
            return (
              <Link key={item.id} href={item.href} className={className}>
                <item.icon size={18} className={isActive ? "text-accent" : "text-[#555] group-hover:text-accent"} />
                {item.label}
              </Link>
            );
          }

          if (isHome && onSectionClick) {
            return (
              <button
                key={item.id}
                onClick={() => onSectionClick(item.id)}
                className={className}
              >
                <item.icon size={18} className={isActive ? "text-accent" : "text-[#555] group-hover:text-accent"} />
                {item.label}
              </button>
            );
          }

          return (
            <Link key={item.id} href={item.id === "dashboard" ? "/" : `/#${item.id}`} className={className}>
              <item.icon size={18} className={isActive ? "text-accent" : "text-[#555] group-hover:text-accent"} />
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* System Settings */}
      <div className="mt-auto pt-8 border-t border-[#1a1a1a]">
        <Link
          href="/settings"
          className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 group ${
            pathname === "/settings"
              ? "bg-[#00ffd510] text-accent font-medium" 
              : "text-[#a0a0a0] hover:text-white hover:bg-[#ffffff06]"
          }`}
        >
          <Settings size={18} className={pathname === "/settings" ? "text-accent" : "text-[#555] group-hover:text-accent"} />
          Settings
        </Link>
      </div>
    </motion.aside>
  );
}
