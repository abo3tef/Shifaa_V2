"use client";

import { AppointmentsPanel } from "./AppointmentsPanel";
import { NotificationsPanel } from "./NotificationsPanel";
import { PendingSection } from "./PendingSection";

export function DoctorDashboard() {
  return (
    <div id="overview" className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(320px,1fr)]">
        <AppointmentsPanel />
        <NotificationsPanel />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <PendingSection titleKey="patientsSection" />
        <PendingSection titleKey="visitsSection" />
        <PendingSection titleKey="onlineVisitsSection" />
        <PendingSection titleKey="alertsSection" />
      </div>
    </div>
  );
}
