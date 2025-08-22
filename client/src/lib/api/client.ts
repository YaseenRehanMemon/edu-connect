import axios from "axios";

export const http = axios.create({
  baseURL: "/api",
  timeout: 10000,
});

// Add response interceptor for error handling
http.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  }
);
