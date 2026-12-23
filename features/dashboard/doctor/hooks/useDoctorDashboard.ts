"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useStore } from "@/features/auth/store/auth.store";
import {
  cancelAppointment,
  confirmAppointment,
  getAppointmentDetails,
  getMyAppointments,
  getMyOnlineVisits,
  getNotifications,
  getUnreadNotificationsCount,
  markAllNotificationsRead,
  markNotificationRead,
  updateAlertStatus,
} from "../api/doctor.api";
import type {
  CancelAppointmentRequest,
  OnlineVisitsQuery,
  UpdateAlertStatusRequest,
} from "../types/doctor.types";

export const doctorQueryKeys = {
  appointments: ["doctor", "appointments"] as const,
  appointmentDetails: (id: number) => ["doctor", "appointments", id] as const,
  notifications: ["doctor", "notifications"] as const,
  unreadCount: ["doctor", "notifications", "unread-count"] as const,
  onlineVisits: ["doctor", "online-visits"] as const,
};

function useDoctorEnabled() {
  return useStore(
    (state) => state.status === "authenticated" && state.user?.role === "DOCTOR",
  );
}

function useInvalidateNotifications() {
  const queryClient = useQueryClient();
  return () => {
    void queryClient.invalidateQueries({ queryKey: doctorQueryKeys.notifications });
    void queryClient.invalidateQueries({ queryKey: doctorQueryKeys.unreadCount });
  };
}

export function useDoctorAppointments(upcoming = true) {
  const enabled = useDoctorEnabled();

  return useQuery({
    queryKey: [...doctorQueryKeys.appointments, { upcoming }] as const,
    queryFn: () => getMyAppointments({ limit: 20, upcoming }),
    enabled,
  });
}

// Strictly on-demand: pass null while the details drawer/modal is closed.
export function useAppointmentDetails(id: number | null) {
  const enabled = useDoctorEnabled();

  return useQuery({
    queryKey:
      id === null
        ? [...doctorQueryKeys.appointments, "details", "closed"] as const
        : doctorQueryKeys.appointmentDetails(id),
    queryFn: () => {
      if (id === null) throw new Error("Missing appointment id");
      return getAppointmentDetails(id);
    },
    enabled: enabled && id !== null,
    retry: false,
  });
}

export function useDoctorNotifications() {
  const enabled = useDoctorEnabled();

  return useQuery({
    queryKey: doctorQueryKeys.notifications,
    queryFn: () => getNotifications({ limit: 20 }),
    enabled,
  });
}

export function useUnreadNotificationsCount() {
  const enabled = useDoctorEnabled();

  return useQuery({
    queryKey: doctorQueryKeys.unreadCount,
    queryFn: getUnreadNotificationsCount,
    enabled,
  });
}

// Response shape is not declared in Swagger; this hook stays unwired in the UI
// until a real JSON sample from /online-visits/my is available.
export function useMyOnlineVisits(params?: OnlineVisitsQuery) {
  const enabled = useDoctorEnabled();

  return useQuery({
    queryKey: [...doctorQueryKeys.onlineVisits, params ?? {}] as const,
    queryFn: () => getMyOnlineVisits(params),
    enabled,
  });
}

export function useConfirmAppointment() {
  const enabled = useDoctorEnabled();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: confirmAppointment,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: doctorQueryKeys.appointments });
    },
  });

  return {
    isPending: mutation.isPending,
    error: mutation.error,
    mutate: (id: number) => {
      if (enabled) mutation.mutate(id);
    },
  };
}

export function useCancelAppointment() {
  const enabled = useDoctorEnabled();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ id, body }: { id: number; body?: CancelAppointmentRequest }) =>
      cancelAppointment(id, body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: doctorQueryKeys.appointments });
    },
  });

  return {
    isPending: mutation.isPending,
    error: mutation.error,
    mutate: (id: number, body?: CancelAppointmentRequest) => {
      if (enabled) mutation.mutate({ id, body });
    },
  };
}

export function useMarkNotificationRead() {
  const enabled = useDoctorEnabled();
  const invalidateNotifications = useInvalidateNotifications();
  const mutation = useMutation({
    mutationFn: markNotificationRead,
    onSuccess: invalidateNotifications,
  });

  return {
    isPending: mutation.isPending,
    error: mutation.error,
    mutate: (id: number) => {
      if (enabled) mutation.mutate(id);
    },
  };
}

export function useMarkAllNotificationsRead() {
  const enabled = useDoctorEnabled();
  const invalidateNotifications = useInvalidateNotifications();
  const mutation = useMutation({
    mutationFn: markAllNotificationsRead,
    onSuccess: invalidateNotifications,
  });

  return {
    isPending: mutation.isPending,
    error: mutation.error,
    mutate: () => {
      if (enabled) mutation.mutate();
    },
  };
}

// Ready for when /alerts/my-patients response shapes are confirmed.
export function useUpdateAlertStatus() {
  const enabled = useDoctorEnabled();
  const mutation = useMutation({
    mutationFn: ({
      id,
      body,
    }: {
      id: number;
      body: UpdateAlertStatusRequest;
    }) => updateAlertStatus(id, body),
  });

  return {
    isPending: mutation.isPending,
    error: mutation.error,
    mutate: (id: number, body: UpdateAlertStatusRequest) => {
      if (enabled) mutation.mutate({ id, body });
    },
  };
}
