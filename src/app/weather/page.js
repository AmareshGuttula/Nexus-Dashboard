"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, CloudLightning, Droplets, Wind, Thermometer, Calendar } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export default function WeatherRadarPage() {
  const [city, setCity] = useState("Hyderabad");
  const [searchInput, setSearchInput] = useState("");
  
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeatherData = useCallback(async (targetCity) => {
    setLoading(true);
    setError(null);
    try {
      // Fetch current weather
      const currentRes = await fetch(`/api/weather?city=${encodeURIComponent(targetCity)}&type=weather`);
      if (!currentRes.ok) {
        const errorData = await currentRes.json().catch(() => ({}));
        throw new Error(errorData.error || "City not found or API error");
      }
      const currentData = await currentRes.json();
      
      // Fetch 5-day forecast
      const forecastRes = await fetch(`/api/weather?city=${encodeURIComponent(targetCity)}&type=forecast`);
      let forecastData = null;
      if (forecastRes.ok) {
        forecastData = await forecastRes.json();
      }

      setCurrentWeather(currentData);
      
      // Filter forecast to get one reading per day (e.g., at 12:00:00)
      if (forecastData) {
        const daily = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));
        setForecast(daily);
      } else {
        setForecast([]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeatherData(city);
  }, [fetchWeatherData, city]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setCity(searchInput.trim());
      setSearchInput("");
    }
  };

  const getIconUrl = (icon) => `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar activeSection="weather-radar" />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onRefreshAll={() => fetchWeatherData(city)} />
        <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#00ffd510] flex items-center justify-center">
                <CloudLightning size={20} className="text-accent" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Weather Radar</h1>
                <p className="text-sm text-[#555] mt-1">Live weather conditions and 5-day forecast globally.</p>
              </div>
            </div>

            <form onSubmit={handleSearch} className="relative w-full md:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#555]" size={18} />
              <input
                type="text"
                placeholder="Search city..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full bg-[#111] border border-[#222] rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-accent transition-colors"
              />
            </form>
          </motion.div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-64 flex-col gap-4">
              <p className="text-red-400">Unable to load weather: {error}</p>
              <button onClick={() => fetchWeatherData(city)} className="px-4 py-2 border border-red-400/20 rounded-xl text-red-400 hover:bg-red-400/10">Retry</button>
            </div>
          ) : currentWeather && (
            <div className="space-y-6">
              {/* Main Weather Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-8 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
              >
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="flex items-center gap-6 z-10">
                  {currentWeather.weather?.[0]?.icon && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img 
                      src={getIconUrl(currentWeather.weather[0].icon)} 
                      alt="Weather Icon" 
                      className="w-32 h-32 drop-shadow-[0_0_15px_rgba(0,255,213,0.3)]"
                    />
                  )}
                  <div>
                    <h2 className="text-5xl font-bold text-white mb-2">
                      {Math.round(currentWeather.main.temp)}°C
                    </h2>
                    <p className="text-xl text-[#a0a0a0]">{currentWeather.name}, {currentWeather.sys.country}</p>
                    <p className="text-accent capitalize mt-1 text-sm">{currentWeather.weather?.[0]?.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 z-10 w-full md:w-auto">
                  <div className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                    <Thermometer size={20} className="text-accent mb-2" />
                    <p className="text-[#a0a0a0] text-xs mb-1">Feels Like</p>
                    <p className="text-white font-medium">{Math.round(currentWeather.main.feels_like)}°C</p>
                  </div>
                  <div className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                    <Droplets size={20} className="text-accent mb-2" />
                    <p className="text-[#a0a0a0] text-xs mb-1">Humidity</p>
                    <p className="text-white font-medium">{currentWeather.main.humidity}%</p>
                  </div>
                  <div className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                    <Wind size={20} className="text-accent mb-2" />
                    <p className="text-[#a0a0a0] text-xs mb-1">Wind Speed</p>
                    <p className="text-white font-medium">{currentWeather.wind.speed} m/s</p>
                  </div>
                  <div className="glass-card p-4 rounded-2xl flex flex-col items-center justify-center text-center">
                    <CloudLightning size={20} className="text-accent mb-2" />
                    <p className="text-[#a0a0a0] text-xs mb-1">Pressure</p>
                    <p className="text-white font-medium">{currentWeather.main.pressure} hPa</p>
                  </div>
                </div>
              </motion.div>

              {/* 5-Day Forecast Grid */}
              {forecast && forecast.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar size={16} className="text-[#a0a0a0]" />
                    <h3 className="text-[#a0a0a0] text-sm font-medium uppercase tracking-widest">5-Day Forecast</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    {forecast.map((day, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-5 flex flex-col items-center justify-center text-center hover:border-accent/30 transition-colors"
                      >
                        <p className="text-[#a0a0a0] text-xs mb-2">
                          {new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </p>
                        {day.weather?.[0]?.icon && (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img 
                            src={getIconUrl(day.weather[0].icon)} 
                            alt="Weather Icon" 
                            className="w-16 h-16 drop-shadow-[0_0_8px_rgba(0,255,213,0.2)] mb-2"
                          />
                        )}
                        <p className="text-white font-bold text-lg mb-1">{Math.round(day.main.temp)}°C</p>
                        <p className="text-accent/60 text-[10px] capitalize">{day.weather?.[0]?.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
