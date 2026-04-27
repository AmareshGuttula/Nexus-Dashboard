/**
 * NEXUS Dashboard — Card Component
 * Reusable glass card wrapper with title, icon, refresh, loading, and error states.
 */

"use client";

import { motion } from "framer-motion";
import { RefreshCw, AlertCircle } from "lucide-react";
import Loader from "./Loader";

export default function Card({
  title,
  icon: Icon,
  children,
  onRefresh,
  loading = false,
  error = null,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`glass-card h-full p-6 flex flex-col gap-4 ${className}`}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="w-9 h-9 rounded-xl bg-[#00ffd510] flex items-center justify-center">
              <Icon size={18} className="text-accent" />
            </div>
          )}
          <h3 className="text-sm font-semibold tracking-wide uppercase text-muted">
            {title}
          </h3>
        </div>

        {onRefresh && (
          <button
            onClick={onRefresh}
            disabled={loading}
            className="p-2 rounded-xl hover:bg-[#ffffff08] transition-colors duration-200 group disabled:opacity-30"
            aria-label={`Refresh ${title}`}
          >
            <RefreshCw
              size={15}
              className={`text-muted group-hover:text-accent transition-colors duration-200 ${
                loading ? "animate-spin" : ""
              }`}
            />
          </button>
        )}
      </div>

      {/* Card Body */}
      <div className="flex-1">
        {loading ? (
          <Loader size={28} />
        ) : error ? (
          <div className="flex flex-col items-center gap-3 py-4">
            <AlertCircle size={24} className="text-red-400" />
            <p className="text-sm text-red-400/80 text-center">
              Unable to load data
            </p>
            {onRefresh && (
              <button
                onClick={onRefresh}
                className="text-xs px-4 py-2 rounded-xl border border-red-400/20 text-red-400 hover:bg-red-400/10 transition-colors duration-200"
              >
                Retry
              </button>
            )}
          </div>
        ) : (
          children
        )}
      </div>
    </motion.div>
  );
}
