"use client";

import { useTranslations } from "next-intl";
import { isForbidden, isNotFoundError } from "../utils/httpErrors";

export function useRequestErrorLabel() {
  const t = useTranslations("Dashboard.doctor");

  return (error: unknown) => {
    if (isForbidden(error)) return t("forbidden");
    if (isNotFoundError(error)) return t("notFound");
    return t("error");
  };
}
