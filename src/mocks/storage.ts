import type { AdminMockState, AppointmentStatus } from "@/types/admin";

const STORAGE_KEY = "dermarin.admin.mock.v1";
const emptySettings = {
  clinicName: "",
  phone: "",
  address: "",
  openingTime: "09:00",
  closingTime: "18:00",
  closedDays: ["جمعه"],
  defaultDurationMinutes: 60,
  cancellationPolicy: "",
  onlineBookingEnabled: false,
};

function demoState(): AdminMockState {
  const now = new Date();
  const stamp = (dayOffset: number, hour: number) => {
    const date = new Date(now);
    date.setDate(now.getDate() + dayOffset);
    date.setHours(hour, 0, 0, 0);
    return date.toISOString();
  };
  const customers = [
    ["c1", "مریم", "دمو", "09000000001"],
    ["c2", "نگار", "آزمایشی", "09000000002"],
    ["c3", "سارا", "دمو", "09000000003"],
    ["c4", "الهام", "آزمایشی", "09000000004"],
  ].map(([id, firstName, lastName, phone]) => ({ id, firstName, lastName, phone, notes: "اطلاعات نمونه برای نمایش پنل", createdAt: stamp(-20, 10), updatedAt: stamp(-1, 10) }));
  const services = [
    { id: "s1", name: "فیشیال و پاکسازی پوست", category: "skin" as const, description: "خدمت نمونه دمو", durationMinutes: 60, price: 850000, specialistIds: ["sp1", "sp2"], isActive: true, onlineBookingEnabled: true },
    { id: "s2", name: "مراقبت پوست سر و مو", category: "scalp" as const, description: "خدمت نمونه دمو", durationMinutes: 45, price: 650000, specialistIds: ["sp2"], isActive: true, onlineBookingEnabled: true },
    { id: "s3", name: "مشاوره و آنالیز پوست", category: "skin" as const, description: "خدمت نمونه دمو", durationMinutes: 30, specialistIds: ["sp1"], isActive: true, onlineBookingEnabled: false },
  ].map((item) => ({ ...item, createdAt: stamp(-30, 9), updatedAt: stamp(-1, 9) }));
  const specialists = [
    { id: "sp1", name: "کارشناس نمونه ۱", role: "کارشناس مراقبت پوست", serviceIds: ["s1", "s3"], isActive: true },
    { id: "sp2", name: "کارشناس نمونه ۲", role: "کارشناس پوست و مو", serviceIds: ["s1", "s2"], isActive: true },
  ].map((item) => ({ ...item, bio: "پروفایل آزمایشی؛ اطلاعات واقعی ثبت نشده است.", createdAt: stamp(-30, 9), updatedAt: stamp(-1, 9) }));
  const appts: [string, string, string, number, AppointmentStatus, number][] = [
    ["a1", "c1", "s1", 10, "confirmed", 9],
    ["a2", "c2", "s2", 12, "pending", 10],
    ["a3", "c3", "s3", 14, "confirmed", 11],
    ["a4", "c4", "s1", 0, "completed", 13],
    ["a5", "c2", "s3", -1, "cancelled", 15],
    ["a6", "c1", "s2", 2, "pending", 15],
    ["a7", "c3", "s1", 3, "confirmed", 16],
  ];
  const appointments = appts.map(([id, customerId, serviceId, day, status, hour]) => {
    const service = services.find((item) => item.id === serviceId)!;
    const start = new Date(stamp(day, hour));
    const end = new Date(start.getTime() + service.durationMinutes * 60_000);
    return { id, customerId, serviceId, specialistId: service.specialistIds[0], startAt: start.toISOString(), endAt: end.toISOString(), status, price: service.price, statusHistory: [{ status, changedAt: stamp(day, hour - 1) }], customerNote: "داده نمایشی", createdAt: stamp(day - 3, 10), updatedAt: stamp(day, hour - 1) };
  });
  const payments = appointments.filter((item) => item.status === "completed").map((appointment) => ({ id: `p-${appointment.id}`, appointmentId: appointment.id, amount: appointment.price ?? 0, paidAmount: appointment.price ?? 0, status: "paid" as const, method: "کارت‌خوان دمو", createdAt: appointment.updatedAt, updatedAt: appointment.updatedAt }));
  return {
    appointments, customers, specialists, services, payments,
    notifications: [
      { id: "n1", title: "درخواست نوبت جدید", description: "یک درخواست نمونه در انتظار تأیید است.", type: "appointment", isRead: false, createdAt: stamp(0, 8) },
      { id: "n2", title: "یادآوری دمو", description: "این اعلان برای نمایش رابط کاربری ایجاد شده است.", type: "system", isRead: true, createdAt: stamp(-1, 12) },
    ],
    settings: { ...emptySettings },
  };
}

export const EMPTY_ADMIN_STATE: AdminMockState = demoState();
function isAdminMockState(value: unknown): value is AdminMockState {
  if (!value || typeof value !== "object") return false;
  const state = value as Record<string, unknown>;
  return ["appointments", "customers", "specialists", "services", "payments", "notifications"].every((key) => Array.isArray(state[key])) && typeof state.settings === "object";
}
function notify() { if (typeof window !== "undefined") window.dispatchEvent(new Event("dermarin-admin-change")); }
export function getAdminMockState(): AdminMockState {
  if (typeof window === "undefined") return EMPTY_ADMIN_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(EMPTY_ADMIN_STATE)); return EMPTY_ADMIN_STATE; }
    const parsed: unknown = JSON.parse(raw);
    if (!isAdminMockState(parsed)) { resetAdminMockState(); return EMPTY_ADMIN_STATE; }
    return parsed;
  } catch { return EMPTY_ADMIN_STATE; }
}
export function saveAdminMockState(state: AdminMockState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  notify();
}
export function updateAdminMockState(updater: (current: AdminMockState) => AdminMockState): AdminMockState {
  const updated = updater(getAdminMockState()); saveAdminMockState(updated); return updated;
}
export function resetAdminMockState(): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(demoState())); notify();
}
