"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  useCancelAppointment,
  useConfirmAppointment,
  useDoctorAppointments,
} from "../hooks/useDoctorDashboard";
import { useRequestErrorLabel } from "../hooks/useRequestErrorLabel";
import type { AppointmentStatus } from "../types/doctor.types";
import { AppointmentDetailsDrawer } from "./AppointmentDetailsDrawer";

const statusKey: Record<AppointmentStatus, string> = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  CANCELLED: "cancelled",
  COMPLETED: "completed",
  NO_SHOW: "noShow",
};

export function AppointmentsPanel() {
  const t = useTranslations("Dashboard.doctor");
  const locale = useLocale();
  const errorLabel = useRequestErrorLabel();
  const { data, isPending, isError, error } = useDoctorAppointments();
  const confirm = useConfirmAppointment();
  const cancel = useCancelAppointment();
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<number | null>(
    null,
  );

  const dateFormat = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
  });
  const timeFormat = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section
      id="appointments"
      className="rounded-3xl border border-[var(--border-color)] bg-[var(--dark-surface)] p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">{t("appointmentsTitle")}</h2>
        {data && (
          <span className="text-xs text-[var(--main-text-muted-color)]">
            {data.total}
          </span>
        )}
      </div>

      {isPending && (
        <p role="status" className="mt-4 text-sm text-[var(--main-text-muted-color)]">
          {t("loading")}
        </p>
      )}
      {isError && (
        <p role="alert" className="mt-4 text-sm">
          {errorLabel(error)}
        </p>
      )}
      {(confirm.error || cancel.error) && (
        <p role="alert" className="mt-4 text-sm">
          {t("actionError")} {errorLabel(confirm.error ?? cancel.error)}
        </p>
      )}
      {data && data.items.length === 0 && (
        <p className="mt-4 text-sm text-[var(--main-text-muted-color)]">
          {t("noAppointments")}
        </p>
      )}

      {data && data.items.length > 0 && (
        <div className="mt-4 space-y-2">
          {data.items.map((appointment) => (
            <article
              key={appointment.id}
              className="flex flex-wrap items-center gap-3 rounded-2xl bg-[var(--bg-color)] p-3"
            >
              <span className="min-w-0 flex-1">
                <b className="block text-sm">
                  {t("patient")} #{appointment.patientId}
                </b>
                <span className="text-xs text-[var(--main-text-muted-color)]">
                  {dateFormat.format(new Date(appointment.date))} ·{" "}
                  {timeFormat.format(new Date(appointment.startTime))} –{" "}
                  {timeFormat.format(new Date(appointment.endTime))}
                </span>
              </span>
              <span className="rounded-full bg-[var(--success)]/15 px-2.5 py-1 text-xs font-bold text-[var(--success-light)]">
                {t(statusKey[appointment.status])}
              </span>
              <button
                type="button"
                onClick={() => setSelectedAppointmentId(appointment.id)}
                className="rounded-full border border-[var(--border-color)] px-3 py-1.5 text-xs font-semibold"
              >
                {t("details")}
              </button>
              {appointment.status === "PENDING" && (
                <span className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={confirm.isPending || cancel.isPending}
                    onClick={() => confirm.mutate(appointment.id)}
                    className="rounded-full bg-[var(--success)] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-50"
                  >
                    {t("confirm")}
                  </button>
                  <button
                    type="button"
                    disabled={confirm.isPending || cancel.isPending}
                    onClick={() => cancel.mutate(appointment.id)}
                    className="rounded-full border border-[var(--border-color)] px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
                  >
                    {t("cancel")}
                  </button>
                </span>
              )}
            </article>
          ))}
        </div>
      )}

      <AppointmentDetailsDrawer
        appointmentId={selectedAppointmentId}
        onClose={() => setSelectedAppointmentId(null)}
      />
    </section>
  );
}
