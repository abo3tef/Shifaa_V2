"use client";

import { useEffect } from "react";
import { refreshSession } from "@/lib/api/session";
import { useStore } from "../store/auth.store";

const LEGACY_AUTH_STORAGE_KEY = "auth-storage";

export function SessionBootstrap() {
  useEffect(() => {
    try {
      window.localStorage.removeItem(LEGACY_AUTH_STORAGE_KEY);
    } catch {
      // Storage may be unavailable in private browsing.
    }

    if (useStore.getState().status !== "loading") return;

    refreshSession().catch(() => {
      // refreshSession clears credentials -> guest.
    });
  }, []);

  return null;
}
