// Types here mirror only schemas declared in Swagger (https://artsoraback.tech/docs-json).

export type AppointmentType = "IN_PERSON" | "VIDEO" | "CHAT";

export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED"
  | "COMPLETED"
  | "NO_SHOW";

// Swagger: AppointmentEntity
export type Appointment = {
  id: number;
  patientId: number;
  doctorId: number;
  date: string;
  startTime: string;
  endTime: string;
  type: AppointmentType;
  status: AppointmentStatus;
  reason?: unknown;
  notes?: unknown;
  bookedById?: unknown;
  createdAt: string;
  updatedAt: string;
};

// Swagger: "Paginated { items, total, page, limit }"
export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  limit: number;
};

export type NotificationType =
  | "APPOINTMENT"
  | "MEDICATION_REMINDER"
  | "ALERT"
  | "EMERGENCY"
  | "CHAT"
  | "SYSTEM";

export type NotificationStatus = "UNREAD" | "READ" | "ARCHIVED";

// Swagger: NotificationEntity
export type AppNotification = {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  status: NotificationStatus;
  data?: unknown;
  readAt?: unknown;
  createdAt: string;
};

// Swagger: CancelAppointmentDto
export type CancelAppointmentRequest = { reason?: string };

// Swagger: UpdateAlertStatusDto
export type AlertStatus = "NEW" | "ACKNOWLEDGED" | "RESOLVED" | "DISMISSED";

export type UpdateAlertStatusRequest = { status: AlertStatus };

// Swagger: GET /notifications/unread-count example { count: 3 }
export type UnreadNotificationsCount = { count: number };

// Swagger: MessageResponseDto
export type MessageResponse = { message: string };

// Swagger: GET /online-visits/my query parameters (response has no schema yet).
export type OnlineVisitStatus =
  | "SCHEDULED"
  | "ACTIVE"
  | "COMPLETED"
  | "CANCELLED";

export type OnlineVisitsQuery = {
  page?: number;
  limit?: number;
  status?: OnlineVisitStatus;
};
