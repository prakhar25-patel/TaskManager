// src/config/api.js
import axios from "axios";

// In production, use same domain. In development, use VITE_API_BASE_URL
const API_BASE_URL = 
  import.meta.env.MODE === 'production' 
    ? '/api'
    : (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api");

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;