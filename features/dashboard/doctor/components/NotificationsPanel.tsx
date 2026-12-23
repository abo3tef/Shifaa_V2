"use client";

import { useLocale, useTranslations } from "next-intl";
import {
  useDoctorNotifications,
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useUnreadNotificationsCount,
} from "../hooks/useDoctorDashboard";
import { useRequestErrorLabel } from "../hooks/useRequestErrorLabel";
import type { NotificationStatus } from "../types/doctor.types";

const statusKey: Record<NotificationStatus, string> = {
  UNREAD: "unread",
  READ: "read",
  ARCHIVED: "archived",
};

export function NotificationsPanel() {
  const t = useTranslations("Dashboard.doctor");
  const locale = useLocale();
  const errorLabel = useRequestErrorLabel();
  const { data, isPending, isError, error } = useDoctorNotifications();
  const unreadCount = useUnreadNotificationsCount();
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();

  const dateFormat = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  const unread = unreadCount.data?.count ?? 0;
  const actionError = markRead.error ?? markAllRead.error;

  return (
    <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--dark-surface)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">{t("notificationsTitle")}</h2>
        <div className="flex items-center gap-2">
          {unreadCount.data && unread > 0 && (
            <span
              aria-label={t("unreadBadge", { count: unread })}
              className="rounded-full bg-[var(--success)] px-2.5 py-1 text-xs font-bold text-white"
            >
              {unread}
            </span>
          )}
          {data && (
            <span className="text-xs text-[var(--main-text-muted-color)]">
              {data.total}
            </span>
          )}
          {unread > 0 && (
            <button
              type="button"
              disabled={markAllRead.isPending || markRead.isPending}
              onClick={() => markAllRead.mutate()}
              className="rounded-full border border-[var(--border-color)] px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
            >
              {t("markAllRead")}
            </button>
          )}
        </div>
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
      {unreadCount.isError && (
        <p role="alert" className="mt-2 text-xs">
          {errorLabel(unreadCount.error)}
        </p>
      )}
      {actionError && (
        <p role="alert" className="mt-4 text-sm">
          {t("actionError")} {errorLabel(actionError)}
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
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[var(--success)]/15 px-2.5 py-1 text-xs font-bold text-[var(--success-light)]">
                    {t(statusKey[notification.status])}
                  </span>
                  {notification.status === "UNREAD" && (
                    <button
                      type="button"
                      disabled={markRead.isPending || markAllRead.isPending}
                      onClick={() => markRead.mutate(notification.id)}
                      className="rounded-full border border-[var(--border-color)] px-3 py-1 text-xs font-semibold disabled:opacity-50"
                    >
                      {t("markRead")}
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-1 text-sm leading-6">{notification.message}</p>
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
