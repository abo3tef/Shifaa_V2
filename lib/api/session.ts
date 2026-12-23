import axios from "axios";
import { useStore } from "@/features/auth/store/auth.store";
import type { ClientAuthResponse } from "@/features/auth/types/auth.types";

let refreshRequest: Promise<ClientAuthResponse> | null = null;

// Single-flight refresh shared by the axios interceptor and the app bootstrap.
export function refreshSession(): Promise<ClientAuthResponse> {
  if (!refreshRequest) {
    refreshRequest = axios
      .post<ClientAuthResponse>("/api/auth/refresh")
      .then(({ data }) => {
        useStore.getState().setCredentials(data.user, data.accessToken);
        return data;
      })
      .catch((error: unknown) => {
        useStore.getState().clearCredentials();
        throw error;
      })
      .finally(() => {
        refreshRequest = null;
      });
  }
  return refreshRequest;
}
