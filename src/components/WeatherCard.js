/**
 * NEXUS Dashboard — Weather Card
 * Displays current weather for Hyderabad with icon, temperature, humidity, and wind.
 */

"use client";

import { useEffect, useState, useCallback } from "react";
import { CloudSun, Droplets, Wind, Thermometer } from "lucide-react";
import { motion } from "framer-motion";
import Card from "./Card";
import { fetchWeather } from "@/lib/api";

export default function WeatherCard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchWeather();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Build OpenWeatherMap icon URL
  const iconUrl = data?.weather?.[0]?.icon
    ? `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
    : null;

  return (
    <Card
      title="Weather"
      icon={CloudSun}
      loading={loading}
      error={error}
      onRefresh={load}
    >
      {data && (
        <div className="space-y-4">
          {/* City & Main Temp */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-white">
                {Math.round(data.main?.temp)}°C
              </p>
              <p className="text-sm text-[#a0a0a0]">{data.name}</p>
            </div>
            {iconUrl && (
              <motion.img
                src={iconUrl}
                alt={data.weather[0]?.description || "Weather"}
                width={56}
                height={56}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="drop-shadow-[0_0_8px_rgba(0,255,213,0.2)]"
              />
            )}
          </div>

          {/* Weather Description */}
          <p className="text-sm text-accent capitalize">
            {data.weather?.[0]?.description}
          </p>

          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-xs text-[#a0a0a0]">
              <Droplets size={14} className="text-accent/60" />
              <span>Humidity: {data.main?.humidity}%</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#a0a0a0]">
              <Wind size={14} className="text-accent/60" />
              <span>Wind: {data.wind?.speed} m/s</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#a0a0a0]">
              <Thermometer size={14} className="text-accent/60" />
              <span>Feels: {Math.round(data.main?.feels_like)}°C</span>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
