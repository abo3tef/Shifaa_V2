import { create } from "zustand";
import type { AuthUser } from "../types/auth.types";

export type SessionStatus = "loading" | "authenticated" | "guest";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  status: SessionStatus;
  setCredentials: (user: AuthUser, accessToken: string) => void;
  clearCredentials: () => void;
}

export const useStore = create<AuthState>()((set) => ({
  user: null,
  accessToken: null,
  status: "loading",
  setCredentials: (user, accessToken) =>
    set({ user, accessToken, status: "authenticated" }),
  clearCredentials: () =>
    set({ user: null, accessToken: null, status: "guest" }),
}));
