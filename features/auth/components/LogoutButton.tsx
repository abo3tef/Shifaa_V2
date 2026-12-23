"use client";

import { useTranslations } from "next-intl";
import { FiLogOut } from "react-icons/fi";
import { useRouter } from "@/i18n/navigation";
import { useLogout } from "../hooks/useLogout";

export function LogoutButton() {
  const t = useTranslations("Dashboard");
  const router = useRouter();
  const logout = useLogout();

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSettled: () => {
        router.replace("/login");
      },
    });
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={logout.isPending}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-4 py-2.5 text-sm font-semibold text-[var(--main-text-color)] transition hover:border-[var(--success)] disabled:cursor-not-allowed disabled:opacity-50"
    >
      <FiLogOut size={16} />
      <span>{t("logout")}</span>
    </button>
  );
}
