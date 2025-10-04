import axios from "axios";

// Centralized Axios instance for Littleland frontend
// Update baseURL if your backend host/port changes
export const api = axios.create({
  baseURL: `${import.meta.env.VITE_BASE_URL}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: interceptors for future auth/error handling
// api.interceptors.response.use(
//   (response) => response,
//   (error) => Promise.reject(error)
// );

export default api;


