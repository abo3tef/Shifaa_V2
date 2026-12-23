"use client";

import { useEffect } from "react";
import MedicalLoader from "@/components/ui/medical-loader";
import { usePathname, useRouter } from "@/i18n/navigation";
import { getDashboardPath } from "@/features/dashboard/utils/getDashboardPath";
import type { AuthRole } from "@/features/auth/types/auth.types";
import { useStore } from "../store/auth.store";

const requiredRoleByPath: Record<string, AuthRole> = {
  "/patient/dashboard": "PATIENT",
  "/doctor/dashboard": "DOCTOR",
};

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const status = useStore((state) => state.status);
  const role = useStore((state) => state.user?.role);

  const requiredRole = requiredRoleByPath[pathname];

  useEffect(() => {
    if (status === "guest") {
      router.replace("/login");
    } else if (
      status === "authenticated" &&
      requiredRole &&
      role !== requiredRole
    ) {
      router.replace(role ? getDashboardPath(role) : "/");
    }
  }, [status, role, requiredRole, router]);

  if (
    status === "loading" ||
    status === "guest" ||
    !requiredRole ||
    role !== requiredRole
  ) {
    return <MedicalLoader />;
  }

  return <>{children}</>;
}
