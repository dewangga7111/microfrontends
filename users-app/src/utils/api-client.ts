import { showErrorToast } from "@/utils/common";
import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = `API error: ${error.response?.data || error.message}`;
    console.error(message);
    showErrorToast(message);
    return Promise.reject(error);
  }
);
