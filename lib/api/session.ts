import axios from "axios";
import { useStore } from "@/features/auth/store/auth.store";
import type { ClientAuthResponse } from "@/features/auth/types/auth.types";

const REFRESH_LOCK_NAME = "shifaa-refresh";

let refreshRequest: Promise<ClientAuthResponse> | null = null;

function performRefresh(): Promise<ClientAuthResponse> {
  return axios
    .post<ClientAuthResponse>("/api/auth/refresh")
    .then(({ data }) => {
      useStore.getState().setCredentials(data.user, data.accessToken);
      return data;
    })
    .catch((error: unknown) => {
      useStore.getState().clearCredentials();
      throw error;
    });
}

// Single-flight refresh shared by the axios interceptor and the app bootstrap.
// navigator.locks serializes refreshes across tabs; fall back if unavailable.
export function refreshSession(): Promise<ClientAuthResponse> {
  if (!refreshRequest) {
    const canUseLocks =
      typeof navigator !== "undefined" &&
      typeof navigator.locks?.request === "function";
    const request: Promise<ClientAuthResponse> = canUseLocks
      ? navigator.locks
          .request(REFRESH_LOCK_NAME, () => performRefresh())
          .then((result) => result)
      : performRefresh();

    refreshRequest = request.finally(() => {
      refreshRequest = null;
    });
  }
  return refreshRequest;
}
