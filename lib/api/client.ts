import axios, {
  type InternalAxiosRequestConfig,
} from "axios";
import { useStore } from "@/features/auth/store/auth.store";
import { refreshSession } from "./session";

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _authRetry?: boolean;
};

export const apiClient = axios.create({
  baseURL: "/api",
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const accessToken = useStore.getState().accessToken;
  if (accessToken) {
    config.headers.set("Authorization", `Bearer ${accessToken}`);
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const request = error.config as RetryableRequestConfig | undefined;
    const excludedPaths = [
      "/auth/login",
      "/auth/register",
      "/auth/verify-email",
      "/auth/social/firebase",
      "/auth/refresh",
      "/auth/logout",
      "/auth/resend-verification",
      "/auth/forgot-password",
      "/auth/reset-password",
    ];

    if (
      !request ||
      request._authRetry ||
      excludedPaths.some((path) => request.url?.includes(path))
    ) {
      return Promise.reject(error);
    }

    request._authRetry = true;

    try {
      await refreshSession();
      const accessToken = useStore.getState().accessToken;
      if (!accessToken) return Promise.reject(error);
      request.headers.set("Authorization", `Bearer ${accessToken}`);
      return apiClient(request);
    } catch (refreshError) {
      return Promise.reject(refreshError);
    }
  },
);
