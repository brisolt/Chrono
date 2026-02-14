import axios from "axios";
import Cookies from "js-cookie";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000",
  timeout: Number(process.env.NEXT_PUBLIC_API_TIMEOUT) || 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor: handle 401 and 429
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove("chrono_token");
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
    }

    if (error.response?.status === 429) {
      const retryAfter = error.response.headers["retry-after"];
      const delay = retryAfter ? parseInt(retryAfter, 10) : 30;
      if (typeof window !== "undefined") {
        import("sonner").then(({ toast }) => {
          toast.warning("Too many requests", {
            description: `Please wait ${delay} seconds before trying again.`,
          });
        });
      }
    }

    return Promise.reject(error);
  }
);

// Dev-only logging
if (process.env.NEXT_PUBLIC_ENVIRONMENT === "DEV") {
  apiClient.interceptors.request.use((config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`, config.data);
    return config;
  });

  apiClient.interceptors.response.use(
    (response) => {
      console.log(`[API] Response ${response.status}`, response.data);
      return response;
    },
    (error) => {
      console.error(`[API] Error`, error.response?.status, error.response?.data);
      return Promise.reject(error);
    }
  );
}

export default apiClient;
