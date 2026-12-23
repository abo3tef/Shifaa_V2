"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useStore } from "@/features/auth/store/auth.store";
import {
  cancelAppointment,
  confirmAppointment,
  getMyAppointments,
  getNotifications,
  updateAlertStatus,
} from "../api/doctor.api";
import type {
  CancelAppointmentRequest,
  UpdateAlertStatusRequest,
} from "../types/doctor.types";

export const doctorQueryKeys = {
  appointments: ["doctor", "appointments"] as const,
  notifications: ["doctor", "notifications"] as const,
};

function useDoctorEnabled() {
  return useStore(
    (state) => state.status === "authenticated" && state.user?.role === "DOCTOR",
  );
}

export function useDoctorAppointments(upcoming = true) {
  const enabled = useDoctorEnabled();

  return useQuery({
    queryKey: [...doctorQueryKeys.appointments, { upcoming }] as const,
    queryFn: () => getMyAppointments({ limit: 20, upcoming }),
    enabled,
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
