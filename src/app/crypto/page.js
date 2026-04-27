"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, TrendingUp, TrendingDown, Activity } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export default function CryptoMarketPage() {
  const [coins, setCoins] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMarket = useCallback(async (isRefresh = false) => {
    if (!isRefresh) setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr&order=market_cap_desc&per_page=20&page=1&sparkline=false");
      if (!response.ok) throw new Error("Failed to load market data");
      const data = await response.json();
      setCoins(data);
    } catch (err) {
      setError(err.message);
    } finally {
      if (!isRefresh) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMarket();
    const intervalId = setInterval(() => {
      fetchMarket(true);
    }, 15000); // Poll every 15s to respect rate limits
    return () => clearInterval(intervalId);
  }, [fetchMarket]);

  const filteredCoins = coins.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.symbol.toLowerCase().includes(search.toLowerCase()));

  const formatPrice = (value) => {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: value < 1 ? 4 : 0 }).format(value);
  };

  const formatMarketCap = (value) => {
    if (value >= 1e12) return `₹${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `₹${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e7) return `₹${(value / 1e7).toFixed(2)}Cr`;
    return `₹${value.toLocaleString("en-IN")}`;
  };

  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar activeSection="crypto-market" />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onRefreshAll={() => fetchMarket(false)} />
        <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00ffd510] flex items-center justify-center">
                <Activity size={20} className="text-accent" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Crypto Market</h1>
                <p className="text-sm text-[#555] mt-1">Live prices, 24h trends, and market caps for top cryptocurrencies.</p>
              </div>
            </div>

            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#555]" size={18} />
              <input
                type="text"
                placeholder="Search assets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#111] border border-[#222] rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </motion.div>

          {loading && coins.length === 0 ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
            </div>
          ) : error && coins.length === 0 ? (
            <div className="flex items-center justify-center h-64 flex-col gap-4">
              <p className="text-red-400">Unable to load crypto market: {error}</p>
              <button onClick={() => fetchMarket(false)} className="px-4 py-2 border border-red-400/20 rounded-xl text-red-400 hover:bg-red-400/10">Retry</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredCoins.map((coin, i) => {
                const isPositive = coin.price_change_percentage_24h >= 0;
                return (
                  <motion.div
                    key={coin.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass-card flex items-center p-4 hover:bg-[#ffffff06] transition-colors group"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 rounded-full bg-[#111] overflow-hidden flex items-center justify-center border border-[#222] group-hover:border-accent/30 transition-colors">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={coin.image} alt={coin.name} className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold flex items-center gap-2">
                          {coin.name}
                          <span className="text-[10px] uppercase bg-[#222] text-[#888] px-2 py-0.5 rounded-full">{coin.symbol}</span>
                        </h3>
                        <p className="text-xs text-[#555] mt-0.5">MCap: {formatMarketCap(coin.market_cap)}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-white font-bold tracking-wide">{formatPrice(coin.current_price)}</p>
                      <div className={`flex items-center justify-end gap-1 text-xs font-medium mt-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                        {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        <span>{Math.abs(coin.price_change_percentage_24h || 0).toFixed(2)}%</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              {filteredCoins.length === 0 && (
                <div className="col-span-1 lg:col-span-2 text-center py-12 text-[#555]">
                  No coins matched your search.
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
