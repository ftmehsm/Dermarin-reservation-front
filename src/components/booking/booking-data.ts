
import type { SlotValue } from "@/components/calendar/slot-picker";

export const BOOKING_STEPS = [
  { label: "انتخاب خدمت" },
  { label: "انتخاب پزشک و زمان" },
  { label: "اطلاعات مراجعه‌کننده" },
];

export type BookingFormData = {
  serviceId: string;
  doctorId: string;
  slot: SlotValue;
  name: string;
  phone: string;
  note: string;
};

export const INITIAL_BOOKING_DATA: BookingFormData = {
  serviceId: "",
  doctorId: "",
  slot: null,
  name: "",
  phone: "",
  note: "",
};
