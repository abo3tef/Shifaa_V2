import { useMutation } from "@tanstack/react-query";
import { logout } from "../api/auth.api";
import { useStore } from "../store/auth.store";

export function useLogout() {
  const clearCredentials = useStore((state) => state.clearCredentials);

  return useMutation({
    mutationFn: () => logout(),
    onSettled: () => clearCredentials(),
  });
}
