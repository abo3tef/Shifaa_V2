"use client";

import { useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useAppointmentDetails } from "../hooks/useDoctorDashboard";
import { useRequestErrorLabel } from "../hooks/useRequestErrorLabel";
import type { AppointmentStatus, AppointmentType } from "../types/doctor.types";

const statusKey: Record<AppointmentStatus, string> = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  CANCELLED: "cancelled",
  COMPLETED: "completed",
  NO_SHOW: "noShow",
};

const typeKey: Record<AppointmentType, string> = {
  IN_PERSON: "inPerson",
  VIDEO: "video",
  CHAT: "chat",
};

type AppointmentDetailsDrawerProps = {
  appointmentId: number | null;
  onClose: () => void;
};

export function AppointmentDetailsDrawer({
  appointmentId,
  onClose,
}: AppointmentDetailsDrawerProps) {
  const t = useTranslations("Dashboard.doctor");
  const locale = useLocale();
  const errorLabel = useRequestErrorLabel();
  const { data, isPending, isFetching, isError, error, refetch } =
    useAppointmentDetails(appointmentId);

  useEffect(() => {
    if (appointmentId === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [appointmentId, onClose]);

  if (appointmentId === null) return null;

  const dateFormat = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
  });
  const timeFormat = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60">
      <button
        type="button"
        aria-label={t("close")}
        onClick={onClose}
        className="flex-1 cursor-default"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t("appointmentDetails")}
        className="h-full w-full max-w-md overflow-y-auto border-s border-[var(--border-color)] bg-[var(--dark-surface)] p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold">{t("appointmentDetails")}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border-color)] px-3 py-1 text-xs font-semibold"
          >
            {t("close")}
          </button>
        </div>

        {isPending && (
          <p role="status" className="mt-5 text-sm text-[var(--main-text-muted-color)]">
            {t("loading")}
          </p>
        )}
        {isError && (
          <div role="alert" className="mt-5 space-y-3 text-sm">
            <p>{errorLabel(error)}</p>
            <button
              type="button"
              disabled={isFetching}
              onClick={() => void refetch()}
              className="rounded-full border border-[var(--border-color)] px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
            >
              {t("retry")}
            </button>
          </div>
        )}
        {data && (
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--main-text-muted-color)]">{t("patient")}</dt>
              <dd>#{data.patientId}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--main-text-muted-color)]">{t("doctor")}</dt>
              <dd>#{data.doctorId}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--main-text-muted-color)]">{t("date")}</dt>
              <dd>{dateFormat.format(new Date(data.date))}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--main-text-muted-color)]">{t("startTime")}</dt>
              <dd>{timeFormat.format(new Date(data.startTime))}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--main-text-muted-color)]">{t("endTime")}</dt>
              <dd>{timeFormat.format(new Date(data.endTime))}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--main-text-muted-color)]">{t("type")}</dt>
              <dd>{t(typeKey[data.type])}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--main-text-muted-color)]">{t("statusLabel")}</dt>
              <dd>{t(statusKey[data.status])}</dd>
            </div>
            {typeof data.reason === "string" && (
              <div>
                <dt className="text-[var(--main-text-muted-color)]">{t("reason")}</dt>
                <dd className="mt-1 leading-6">{data.reason}</dd>
              </div>
            )}
            {typeof data.notes === "string" && (
              <div>
                <dt className="text-[var(--main-text-muted-color)]">{t("notes")}</dt>
                <dd className="mt-1 leading-6">{data.notes}</dd>
              </div>
            )}
          </dl>
        )}
      </aside>
    </div>
  );
}
