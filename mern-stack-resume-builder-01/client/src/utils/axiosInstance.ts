import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { BASE_URL } from "./apiPaths";
import joinString from "./joinString";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const accessToken = localStorage.getItem("token");

    if (accessToken) {
      // ✅ correct way: use `set` when Axios v1+ headers is `AxiosHeaders`
      config.headers.set("Authorization", joinString("Bearer ", accessToken));
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      const { status } = error.response;

      if (status === 401) {
        localStorage.removeItem("token");
        setTimeout(() => (window.location.href = "/"), 500);
      } else if (status === 403) {
        console.warn(
          "Forbidden: You do not have permission to access this resource."
        );
      } else if (status >= 500) {
        console.error("Server error, please try again later.");
      }
    } else if (error.code === "ECONNABORTED") {
      console.error("Request timed out, please try again.");
    } else {
      console.error("Network error, please check your connection.");
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
