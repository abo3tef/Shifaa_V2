import { apiClient } from "@/lib/api/client";
import type {
  Appointment,
  AppointmentStatus,
  AppNotification,
  CancelAppointmentRequest,
  MessageResponse,
  OnlineVisitsQuery,
  Paginated,
  UnreadNotificationsCount,
  UpdateAlertStatusRequest,
} from "../types/doctor.types";

export async function getMyAppointments(params?: {
  page?: number;
  limit?: number;
  status?: AppointmentStatus;
  upcoming?: boolean;
}): Promise<Paginated<Appointment>> {
  const response = await apiClient.get<Paginated<Appointment>>(
    "/appointments/my",
    { params },
  );
  return response.data;
}

export async function confirmAppointment(id: number): Promise<Appointment> {
  const response = await apiClient.patch<Appointment>(
    `/appointments/${id}/confirm`,
  );
  return response.data;
}

export async function cancelAppointment(
  id: number,
  body: CancelAppointmentRequest = {},
): Promise<Appointment> {
  const response = await apiClient.patch<Appointment>(
    `/appointments/${id}/cancel`,
    body,
  );
  return response.data;
}

export async function getNotifications(params?: {
  page?: number;
  limit?: number;
  unread?: boolean;
}): Promise<Paginated<AppNotification>> {
  const response = await apiClient.get<Paginated<AppNotification>>(
    "/notifications",
    { params },
  );
  return response.data;
}

export async function getAppointmentDetails(id: number): Promise<Appointment> {
  const response = await apiClient.get<Appointment>(`/appointments/${id}`);
  return response.data;
}

export async function getUnreadNotificationsCount(): Promise<UnreadNotificationsCount> {
  const response = await apiClient.get<UnreadNotificationsCount>(
    "/notifications/unread-count",
  );
  return response.data;
}

export async function markNotificationRead(id: number): Promise<AppNotification> {
  const response = await apiClient.patch<AppNotification>(
    `/notifications/${id}/read`,
  );
  return response.data;
}

export async function markAllNotificationsRead(): Promise<MessageResponse> {
  const response = await apiClient.patch<MessageResponse>(
    "/notifications/read-all",
  );
  return response.data;
}

// No response type is declared in Swagger; keep unknown until a real JSON sample is available.
export async function getMyOnlineVisits(params?: OnlineVisitsQuery): Promise<unknown> {
  const response = await apiClient.get<unknown>("/online-visits/my", { params });
  return response.data;
}

export async function updateAlertStatus(
  id: number,
  body: UpdateAlertStatusRequest,
): Promise<void> {
  await apiClient.patch(`/alerts/${id}/status`, body);
}
