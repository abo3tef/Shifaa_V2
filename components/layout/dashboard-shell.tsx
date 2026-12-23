"use client";

import { useTranslations } from "next-intl";
import {
  FiBell,
  FiCalendar,
  FiClipboard,
  FiHome,
  FiPlus,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import { LogoutButton } from "@/features/auth/components/LogoutButton";
import { useStore } from "@/features/auth/store/auth.store";
import { Link } from "@/i18n/navigation";

const navByRole = {
  PATIENT: [
    { href: "#overview", icon: FiHome, label: "overview" },
    { href: "#appointments", icon: FiCalendar, label: "appointmentsNav" },
    { href: "#alerts", icon: FiBell, label: "alertsNav" },
    { href: "#records", icon: FiClipboard, label: "recordsNav" },
  ],
  DOCTOR: [
    { href: "#overview", icon: FiHome, label: "overview" },
    { href: "#patients", icon: FiUsers, label: "patientsNav" },
    { href: "#appointments", icon: FiCalendar, label: "appointmentsNav" },
    { href: "#alerts", icon: FiBell, label: "alertsNav" },
    { href: "#records", icon: FiClipboard, label: "recordsNav" },
  ],
} as const;

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const user = useStore((state) => state.user);
  const role = user?.role;
  const doctorT = useTranslations("Dashboard.doctor");
  const patientT = useTranslations("Dashboard.patient");

  if (role !== "PATIENT" && role !== "DOCTOR") return null;

  const t = role === "DOCTOR" ? doctorT : patientT;
  const firstName = user?.fullName?.trim().split(/\s+/)[0] || t("fallbackName");
  const roleLabel = role === "DOCTOR" ? t("role") : t("patientRole");

  return (
    <div className="flex min-h-screen bg-[var(--bg-color)] text-[var(--main-text-color)]">
      <aside className="hidden w-[248px] shrink-0 flex-col border-e border-[var(--border-color)] bg-[var(--dark-surface)] px-4 py-6 lg:flex">
        <Link
          href="/"
          className="flex items-center justify-between px-3 text-xl font-extrabold"
        >
          <span>{t("brand")}</span>
          <span className="grid size-8 place-items-center rounded-xl bg-[var(--success)] text-white">
            <FiPlus />
          </span>
        </Link>
        <nav className="mt-8 space-y-2" aria-label={t("navigation")}>
          {navByRole[role].map(({ href, icon: Icon, label }, index) => (
            <a
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${index === 0 ? "bg-[var(--dark-surface-raised)] font-bold text-[var(--success)]" : "text-[var(--main-text-muted-color)] hover:bg-[var(--dark-surface-hover)]"}`}
            >
              <Icon size={17} />
              {t(label)}
              {index === 0 && (
                <span className="ms-auto size-2 rounded-full bg-[var(--success)]" />
              )}
            </a>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-[var(--bg-color)] p-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-[var(--success)] to-emerald-200 font-bold text-white">
              {firstName.charAt(0)}
            </span>
            <span className="min-w-0">
              <b className="block truncate text-sm">
                {user?.fullName || t("fallbackName")}
              </b>
              <small className="text-[var(--main-text-muted-color)]">
                {roleLabel}
              </small>
            </span>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-[var(--main-text-muted-color)]">
            <FiShield className="text-[var(--success-light)]" />
            {t("privacyNote")}
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1 px-4 pb-8 pt-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1500px]">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="order-2 flex flex-wrap items-center gap-2 lg:order-1">
              {role === "DOCTOR" ? (
                <a
                  href="#patients"
                  className="rounded-full border border-[var(--border-color)] px-5 py-2.5 text-sm font-semibold hover:border-[var(--success)]"
                >
                  {t("allPatients")}
                </a>
              ) : (
                <button
                  type="button"
                  className="rounded-full border border-[var(--border-color)] px-5 py-2.5 text-sm font-semibold hover:border-[var(--success)]"
                >
                  {t("allPatients")}
                </button>
              )}
              {role === "DOCTOR" ? (
                <a
                  href="#appointments"
                  className="rounded-full bg-[var(--success)] px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-600"
                >
                  <FiPlus className="me-1 inline" />
                  {t("startConsultation")}
                </a>
              ) : (
                <a
                  href="#appointments"
                  className="rounded-full bg-[var(--success)] px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-600"
                >
                  {t("bookAppointment")}
                </a>
              )}
              <LogoutButton />
            </div>
            <div className="order-1 w-full text-end lg:order-2 lg:w-auto">
              <p className="text-sm text-[var(--main-text-muted-color)]">
                {t("welcome")}
              </p>
              <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                {t("greeting", { name: firstName })}
              </h1>
              <p className="mt-1 text-sm text-[var(--main-text-muted-color)]">
                {t("summary")}
              </p>
            </div>
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}
