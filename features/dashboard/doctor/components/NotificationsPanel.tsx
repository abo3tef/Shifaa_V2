"use client";

import { useLocale, useTranslations } from "next-intl";
import { useDoctorNotifications } from "../hooks/useDoctorDashboard";
import type { NotificationStatus } from "../types/doctor.types";
import { isForbidden } from "../utils/isForbidden";

const statusKey: Record<NotificationStatus, string> = {
  UNREAD: "unread",
  READ: "read",
  ARCHIVED: "archived",
};

export function NotificationsPanel() {
  const t = useTranslations("Dashboard.doctor");
  const locale = useLocale();
  const { data, isPending, isError, error } = useDoctorNotifications();

  const dateFormat = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--dark-surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">{t("notificationsTitle")}</h2>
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
          {isForbidden(error) ? t("forbidden") : t("error")}
        </p>
      )}
      {data && data.items.length === 0 && (
        <p className="mt-4 text-sm text-[var(--main-text-muted-color)]">
          {t("noNotifications")}
        </p>
      )}

      {data && data.items.length > 0 && (
        <div className="mt-4 divide-y divide-[var(--border-color)]">
          {data.items.map((notification) => (
            <article key={notification.id} className="py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <b className="text-sm">{notification.title}</b>
                <span className="rounded-full bg-[var(--success)]/15 px-2.5 py-1 text-xs font-bold text-[var(--success-light)]">
                  {t(statusKey[notification.status])}
                </span>
              </div>
              <p className="mt-1 text-sm leading-6">
                {notification.message}
              </p>
              <p className="mt-1 text-xs text-[var(--main-text-muted-color)]">
                {dateFormat.format(new Date(notification.createdAt))}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
