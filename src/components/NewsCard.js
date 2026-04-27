/**
 * NEXUS Dashboard — News Card
 * Displays top 5 Indian headlines with clickable links and scroll animation.
 */

"use client";

import { useEffect, useState, useCallback } from "react";
import { Newspaper, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import Card from "./Card";

export default function NewsCard() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/news');
      if (!response.ok) {
        throw new Error('Failed to fetch');
      }
      const data = await response.json();
      setNews(data.articles || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <Card
      title="Trending Latest News"
      icon={Newspaper}
      onRefresh={load}
    >
      <div className="space-y-1 max-h-[260px] overflow-y-auto pr-1">
        {loading ? (
          <p className="text-sm text-[#555] text-center py-4">
            Loading news...
          </p>
        ) : error ? (
          <div className="flex flex-col items-center gap-3 py-4">
            <p className="text-sm text-red-400/80 text-center">
              Unable to load news
            </p>
            <button
              onClick={load}
              className="text-xs px-4 py-2 rounded-xl border border-red-400/20 text-red-400 hover:bg-red-400/10 transition-colors duration-200"
            >
              Retry
            </button>
          </div>
        ) : news.length === 0 ? (
          <p className="text-sm text-[#555] text-center py-4">
            No news available
          </p>
        ) : (
          news.map((article, i) => (
            <motion.a
              key={i}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, duration: 0.3 }}
              className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#ffffff06] transition-colors duration-200 group"
            >
              <div className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-md bg-[#00ffd508] flex items-center justify-center text-[10px] font-bold text-accent/60">
                {i + 1}
              </div>
              <div className="flex flex-col flex-1 gap-1">
                <p className="text-sm text-[#c0c0c0] leading-relaxed group-hover:text-white transition-colors duration-200 line-clamp-2">
                  {article.title}
                </p>
                <div className="flex items-center gap-2 text-[10px] text-[#777]">
                  <span>{article.source?.name}</span>
                  <span>•</span>
                  <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                </div>
              </div>
              <ExternalLink
                size={12}
                className="flex-shrink-0 mt-1 text-[#555] group-hover:text-accent transition-colors duration-200"
              />
            </motion.a>
          ))
        )}
      </div>
    </Card>
  );
}
