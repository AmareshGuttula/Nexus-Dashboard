/**
 * NEXUS Dashboard — API Service Layer
 * Centralized API calls with Axios for all dashboard data sources.
 */

import axios from "axios";

// ===== Axios Instance =====
const api = axios.create({
  timeout: 10000,
});

/**
 * Fetch current weather data for a given city.
 * @param {string} city - City name (default: "Hyderabad")
 * @returns {Promise<Object>} Weather data
 */
export async function fetchWeather(city = "Hyderabad") {
  const { data } = await api.get(`/api/weather?city=${encodeURIComponent(city)}`);
  return data;
}

/**
 * Fetch cryptocurrency prices from CoinGecko.
 * @returns {Promise<Object>} Price data for Bitcoin and Ethereum in INR
 */
export async function fetchCrypto() {
  const { data } = await api.get(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=inr"
  );
  return data;
}

/**
 * Fetch top headlines from NewsAPI.
 * @returns {Promise<Array>} Array of news articles
 */
export async function fetchNews() {
  const { data } = await api.get('/api/news');
  return data.articles || [];
}

/**
 * Fetch a random user profile from RandomUser API.
 * @returns {Promise<Object>} User profile data
 */
export async function fetchUser() {
  const { data } = await api.get("https://randomuser.me/api/");
  return data.results?.[0] || null;
}
