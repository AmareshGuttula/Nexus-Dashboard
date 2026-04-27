"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Settings, User, Bell, Shield, Key, CheckCircle } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("notifications");
  const [saved, setSaved] = useState(false);
  
  // Form States
  const [profile, setProfile] = useState({ name: "Amaresh", email: "amaresh@nexus.dev", role: "Admin" });
  const [notifications, setNotifications] = useState({ email: true, push: false, weekly: true });
  const [apiKeys, setApiKeys] = useState({ weather: "Loaded via ENV", crypto: "Public API", news: "Loaded via ENV" });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    // In a real app, this would dispatch to an API
  };

  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar activeSection="settings" />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00ffd510] flex items-center justify-center">
                <Settings size={20} className="text-accent" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">System Settings</h1>
                <p className="text-sm text-[#555] mt-1">Manage your account preferences and API integrations.</p>
              </div>
            </div>
            
            <button
              onClick={handleSave}
              className="px-6 py-2 rounded-xl bg-accent text-black font-semibold hover:bg-accent/80 transition-all flex items-center gap-2"
            >
              {saved ? <><CheckCircle size={16} /> Saved</> : "Save Changes"}
            </button>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-8">
            {/* Settings Sidebar */}
            <div className="w-full md:w-64 space-y-2">
              {[
                { id: "notifications", label: "Notifications", icon: Bell },
                { id: "security", label: "Security", icon: Shield },
                { id: "api", label: "API Keys", icon: Key },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-[#00ffd510] text-accent font-medium border border-[#00ffd520]"
                      : "text-[#a0a0a0] hover:text-white hover:bg-[#ffffff06] border border-transparent"
                  }`}
                >
                  <tab.icon size={16} />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Settings Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex-1 glass-card p-6 md:p-8"
            >
              {activeTab === "notifications" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-white mb-4">Notification Preferences</h2>
                    <p className="text-sm text-[#a0a0a0] mb-6">Choose what updates you want to receive.</p>
                  </div>

                  <div className="space-y-4">
                    {[
                      { id: "email", label: "Email Alerts", desc: "Receive immediate alerts for system outages." },
                      { id: "push", label: "Push Notifications", desc: "Get browser push notifications for daily reports." },
                      { id: "weekly", label: "Weekly Digest", desc: "A summary of analytics sent every Monday." },
                    ].map((notif) => (
                      <div key={notif.id} className="flex items-center justify-between p-4 rounded-xl border border-[#222] bg-[#111]">
                        <div>
                          <p className="text-sm font-medium text-white">{notif.label}</p>
                          <p className="text-xs text-[#555] mt-1">{notif.desc}</p>
                        </div>
                        <button
                          onClick={() => setNotifications({ ...notifications, [notif.id]: !notifications[notif.id] })}
                          className={`w-12 h-6 rounded-full transition-colors relative ${notifications[notif.id] ? 'bg-accent' : 'bg-[#333]'}`}
                        >
                          <div className={`w-4 h-4 rounded-full bg-black absolute top-1 transition-transform ${notifications[notif.id] ? 'left-7' : 'left-1'}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "api" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-white mb-4">API Configurations</h2>
                    <p className="text-sm text-[#a0a0a0] mb-6">Manage endpoints and keys used by dashboard modules.</p>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs text-[#555] uppercase font-bold tracking-wider">NewsAPI Key</label>
                      <input
                        type="text"
                        value={apiKeys.news}
                        disabled
                        className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl py-3 px-4 text-sm text-[#555] cursor-not-allowed"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs text-[#555] uppercase font-bold tracking-wider">OpenWeatherMap Key</label>
                      <input
                        type="text"
                        value={apiKeys.weather}
                        disabled
                        className="w-full bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl py-3 px-4 text-sm text-[#555] cursor-not-allowed"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "security" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-white mb-4">Security</h2>
                    <p className="text-sm text-[#a0a0a0] mb-6">Manage your password and active sessions.</p>
                  </div>
                  
                  <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 flex items-start gap-4">
                    <Shield className="text-red-400 mt-1" size={20} />
                    <div>
                      <p className="text-sm font-medium text-red-400">Two-Factor Authentication</p>
                      <p className="text-xs text-[#a0a0a0] mt-1 mb-3">2FA is currently disabled. Enable it to secure your account.</p>
                      <button className="text-xs px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors">
                        Enable 2FA
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
