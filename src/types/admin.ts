
export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no_show";

export type PaymentStatus =
  | "unpaid"
  | "partially_paid"
  | "paid"
  | "refunded";

export type ServiceCategory =
  | "skin"
  | "scalp"
  | "podology";

export interface AppointmentStatusChange {
  status: AppointmentStatus;
  changedAt: string;
  reason?: string;
}

export interface Appointment {
  id: string;
  customerId: string;
  serviceId: string;
  specialistId: string;

  startAt: string;
  endAt: string;

  status: AppointmentStatus;

  price?: number;
  customerNote?: string;
  internalNote?: string;
  cancellationReason?: string;

  statusHistory: AppointmentStatusChange[];

  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  notes?: string;

  createdAt: string;
  updatedAt: string;
}

export interface AdminSpecialist {
  id: string;
  name: string;
  role: string;
  photo?: string;
  bio?: string;
  serviceIds: string[];
  isActive: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface AdminService {
  id: string;
  name: string;
  category: ServiceCategory;
  description?: string;
  durationMinutes: number;
  price?: number;
  specialistIds: string[];
  isActive: boolean;
  onlineBookingEnabled: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  appointmentId: string;
  amount: number;
  paidAmount: number;
  status: PaymentStatus;
  method?: string;

  createdAt: string;
  updatedAt: string;
}

export interface AdminNotification {
  id: string;
  title: string;
  description?: string;
  type: "appointment" | "system";
  isRead: boolean;
  createdAt: string;
}

export interface AdminMockState {
  appointments: Appointment[];
  customers: Customer[];
  specialists: AdminSpecialist[];
  services: AdminService[];
  payments: Payment[];
  notifications: AdminNotification[];
  settings: AdminSettings;
}

export interface AdminSettings {
  clinicName: string;
  phone: string;
  address: string;
  openingTime: string;
  closingTime: string;
  closedDays: string[];
  defaultDurationMinutes: number;
  cancellationPolicy: string;
  onlineBookingEnabled: boolean;
}
