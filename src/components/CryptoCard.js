/**
 * NEXUS Dashboard — Crypto Card
 * Displays real-time Bitcoin and Ethereum prices in INR with pulse animation on updates.
 */

"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { Bitcoin } from "lucide-react";
import Card from "./Card";

export default function CryptoCard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pulse, setPulse] = useState(false);
  const prevData = useRef(null);

  const load = useCallback(async (isAutoRefresh = false) => {
    if (!isAutoRefresh) setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=inr");
      if (!response.ok) {
        throw new Error("Failed to fetch");
      }
      const result = await response.json();
      
      if (
        prevData.current &&
        (prevData.current.bitcoin?.inr !== result.bitcoin?.inr ||
          prevData.current.ethereum?.inr !== result.ethereum?.inr ||
          prevData.current.solana?.inr !== result.solana?.inr)
      ) {
        setPulse(true);
        setTimeout(() => setPulse(false), 1500);
      }
      prevData.current = result;
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      if (!isAutoRefresh) setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const intervalId = setInterval(() => {
      load(true);
    }, 60000);
    return () => clearInterval(intervalId);
  }, [load]);

  const formatPrice = (value) => {
    if (!value) return "—";
    return `₹${value.toLocaleString("en-IN")}`;
  };

  return (
    <Card
      title="Crypto"
      icon={Bitcoin}
      onRefresh={() => load(false)}
    >
      {loading && !data ? (
        <p className="text-sm text-[#555] text-center py-4">Loading live crypto prices...</p>
      ) : error && !data ? (
        <div className="flex flex-col items-center gap-3 py-4">
          <p className="text-sm text-red-400/80 text-center">Unable to load crypto prices</p>
          <button
            onClick={() => load(false)}
            className="text-xs px-4 py-2 rounded-xl border border-red-400/20 text-red-400 hover:bg-red-400/10 transition-colors duration-200"
          >
            Retry
          </button>
        </div>
      ) : data ? (
        <div className="space-y-4">
          {/* Bitcoin */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#ffffff04] border border-[#1a1a1a]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#f7931a15] flex items-center justify-center">
                <span className="text-[#f7931a] text-sm font-bold">₿</span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">Bitcoin</p>
                <p className="text-xs text-[#555]">BTC</p>
              </div>
            </div>
            <p className={`text-base font-semibold text-white ${pulse ? "value-pulse" : ""}`}>
              {formatPrice(data.bitcoin?.inr)}
            </p>
          </div>

          {/* Ethereum */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#ffffff04] border border-[#1a1a1a]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#627eea15] flex items-center justify-center">
                <span className="text-[#627eea] text-sm font-bold">Ξ</span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">Ethereum</p>
                <p className="text-xs text-[#555]">ETH</p>
              </div>
            </div>
            <p className={`text-base font-semibold text-white ${pulse ? "value-pulse" : ""}`}>
              {formatPrice(data.ethereum?.inr)}
            </p>
          </div>

          {/* Solana */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#ffffff04] border border-[#1a1a1a]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#14f19515] flex items-center justify-center">
                <span className="text-[#14f195] text-sm font-bold">◎</span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">Solana</p>
                <p className="text-xs text-[#555]">SOL</p>
              </div>
            </div>
            <p className={`text-base font-semibold text-white ${pulse ? "value-pulse" : ""}`}>
              {formatPrice(data.solana?.inr)}
            </p>
          </div>
        </div>
      ) : null}
    </Card>
  );
}
