/**
 * NEXUS Dashboard — System Status Card
 * Live system info: date, time, browser, and online/offline status.
 * Updates every second. Uses `mounted` flag to prevent hydration mismatch
 * since Date output differs between server and client.
 */

"use client";

import { useEffect, useState } from "react";
import { Monitor, Clock, Globe, Wifi, WifiOff } from "lucide-react";
import { motion } from "framer-motion";
import Card from "./Card";

export default function SystemStatusCard() {
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState(new Date());
  const [online, setOnline] = useState(true);
  const [browser, setBrowser] = useState("");

  // Mark as mounted to avoid hydration mismatch with dynamic date/time
  useEffect(() => {
    setMounted(true);
  }, []);

  // Tick every second
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Online/offline listeners
  useEffect(() => {
    setOnline(navigator.onLine);
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  // Detect browser info once
  useEffect(() => {
    setBrowser(navigator.userAgent.split(" ").slice(-1)[0] || "Unknown");
  }, []);

  const dateStr = mounted
    ? now.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  const timeStr = mounted
    ? now.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      })
    : "—";

  const statusItems = [
    {
      icon: Clock,
      label: "Time",
      value: timeStr,
    },
    {
      icon: Globe,
      label: "Date",
      value: dateStr,
    },
    {
      icon: Monitor,
      label: "Browser",
      value: mounted ? browser : "—",
    },
  ];

  return (
    <Card title="System Status" icon={Monitor}>
      <div className="space-y-3">
        {/* Online Status Badge */}
        <div className="flex items-center gap-2 p-3 rounded-xl bg-[#ffffff04] border border-[#1a1a1a]">
          {mounted && online ? (
            <Wifi size={14} className="text-green-400 status-online" />
          ) : mounted && !online ? (
            <WifiOff size={14} className="text-red-400" />
          ) : (
            <Wifi size={14} className="text-[#555]" />
          )}
          <span
            className={`text-sm font-medium ${
              !mounted
                ? "text-[#555]"
                : online
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {!mounted ? "—" : online ? "Online" : "Offline"}
          </span>
          <div
            className={`ml-auto w-2 h-2 rounded-full ${
              !mounted
                ? "bg-[#555]"
                : online
                ? "bg-green-400 status-online"
                : "bg-red-400"
            }`}
          />
        </div>

        {/* Info Rows */}
        {statusItems.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            className="flex items-center gap-3 text-sm"
          >
            <item.icon size={14} className="text-accent/50 flex-shrink-0" />
            <span className="text-[#555] w-16">{item.label}</span>
            <span className="text-[#c0c0c0] truncate">{item.value}</span>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}
