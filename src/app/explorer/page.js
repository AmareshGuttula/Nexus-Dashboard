"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, Compass } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

const CATEGORIES = ["business", "entertainment", "general", "health", "science", "sports", "technology"];

export default function ExplorerPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [category, setCategory] = useState("technology");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchNews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        country: 'us',
        pageSize: '12',
        category: category,
      });
      if (debouncedSearch) {
        params.append('q', debouncedSearch);
      }
      const response = await fetch(`/api/news/search?${params.toString()}`);
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      setArticles(data.articles || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [category, debouncedSearch]);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar activeSection="explorer" />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onRefreshAll={fetchNews} />
        <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00ffd510] flex items-center justify-center">
                <Compass size={20} className="text-accent" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">News Explorer</h1>
                <p className="text-sm text-[#555] mt-1">Discover the latest headlines globally with advanced filters.</p>
              </div>
            </div>
          </motion.div>

          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#555]" size={18} />
              <input
                type="text"
                placeholder="Search headlines..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-[#111] border border-[#222] rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm capitalize whitespace-nowrap transition-colors ${
                    category === cat ? "bg-[#00ffd520] text-accent font-medium border border-accent/20" : "bg-[#111] text-[#a0a0a0] hover:bg-[#222] hover:text-white border border-transparent"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-64 flex-col gap-4">
              <p className="text-red-400">Unable to load news: {error}</p>
              <button onClick={fetchNews} className="px-4 py-2 border border-red-400/20 rounded-xl text-red-400 hover:bg-red-400/10">Retry</button>
            </div>
          ) : articles.length === 0 ? (
            <div className="flex items-center justify-center h-64">
              <p className="text-[#555]">No news found for your query.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {articles.map((article, i) => (
                <motion.a
                  key={i}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card flex flex-col p-5 hover:border-accent/30 transition-all duration-300 group cursor-pointer"
                >
                  {article.urlToImage && (
                    <div className="w-full h-40 mb-4 rounded-lg overflow-hidden bg-[#111]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={article.urlToImage} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="text-white font-medium line-clamp-3 mb-2 group-hover:text-accent transition-colors">{article.title}</h3>
                    {article.description && <p className="text-[#a0a0a0] text-xs line-clamp-2 mb-4">{article.description}</p>}
                  </div>
                  <div className="mt-auto pt-4 border-t border-[#ffffff10] flex items-center justify-between">
                    <span className="text-[10px] text-[#555] font-medium truncate max-w-[120px]">{article.source?.name}</span>
                    <span className="text-[10px] text-[#555]">{new Date(article.publishedAt).toLocaleDateString()}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
