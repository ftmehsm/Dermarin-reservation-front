import { formatJalali } from "@/lib/jalali";
import { formatTime } from "@/lib/calendar-utils";
import { faNumber } from "@/lib/utils";
import type { PublicService } from "@/lib/public-catalog";
import type { Specialist } from "@/components/specialists/specialists-data";
import type { BookingFormData } from "./booking-data";

type Props = {
  booking: BookingFormData;
  currentStep: number;
  services: PublicService[];
  specialists: Specialist[];
};

export function BookingSummary({ booking, currentStep, services, specialists }: Props) {
  const service = services.find((item) => item.id === booking.serviceId);

  const doctor = specialists.find((item) => item.id === booking.doctorId);

  const rows = [
    {
      label: "خدمت",
      value: service?.name ?? "انتخاب نشده",
    },
    {
      label: "متخصص",
      value: currentStep >= 1 ? (doctor?.name ?? "انتخاب نشده") : "—",
    },
    {
      label: "روز مراجعه",
      value: booking.slot
        ? formatJalali(booking.slot.start, { weekday: true })
        : "—",
    },
    {
      label: "ساعت مراجعه",
      value: booking.slot ? formatTime(booking.slot.start) : "—",
    },
  ];

  return (
    <aside className="h-fit rounded-3xl border border-border bg-card p-5 sm:p-6 lg:sticky lg:top-28">
      <h2 className="text-lg font-bold">خلاصه نوبت</h2>

      <dl className="mt-5 space-y-4">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-start justify-between gap-4 border-b border-dashed border-border pb-3 text-sm"
          >
            <dt className="shrink-0 text-muted-foreground">{row.label}</dt>
            <dd className="text-end font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-sm text-muted-foreground">هزینه تقریبی</span>

        <span className="font-bold">
          {service ? service.priceToman == null ? "پس از مشاوره" : `${faNumber(service.priceToman)} تومان` : "—"}
        </span>
      </div>

      <p className="mt-5 rounded-2xl bg-secondary/60 p-4 text-xs leading-7 text-muted-foreground">
        مبلغ نهایی خدمات پس از بررسی نیاز پوست و انتخاب روش مناسب در کلینیک مشخص
        می‌شود.
      </p>
    </aside>
  );
}
