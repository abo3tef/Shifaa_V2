"use client";

import { useTranslations } from "next-intl";

export function PendingSection({ titleKey }: { titleKey: string }) {
  const t = useTranslations("Dashboard.doctor");

  return (
    <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--dark-surface)] p-4 sm:p-5">
      <h2 className="text-xl font-bold">{t(titleKey)}</h2>
      <p className="mt-2 text-sm leading-6 text-[var(--main-text-muted-color)]">
        {t("pendingNote")}
      </p>
      <span className="mt-4 inline-flex rounded-full border border-[var(--border-color)] px-3 py-1 text-xs font-semibold text-[var(--main-text-muted-color)]">
        {t("pendingBadge")}
      </span>
    </section>
  );
}
