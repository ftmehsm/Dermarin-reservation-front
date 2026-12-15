import { ArrowLeft, CalendarPlus } from "lucide-react";
import { Link } from "react-router";
import type { AdminMockState, Appointment } from "@/types/admin";
import { customerName, Empty, StatusBadge } from "@/features/admin/shared/admin-ui";

export function DailyAgenda({ state, onEdit }: { state: AdminMockState; onEdit: (appointment: Appointment) => void }) {
  const today = new Date();
  const entries = state.appointments.filter((item) => new Date(item.startAt).toDateString() === today.toDateString()).sort((a, b) => a.startAt.localeCompare(b.startAt));
  return <section className="rounded-2xl border border-[#e6e8df] bg-white p-5 sm:p-6">
    <div className="mb-5 flex items-start justify-between gap-4"><div><h3 className="text-lg font-semibold">برنامه امروز</h3><p className="mt-1 text-xs text-muted-foreground">به ترتیب زمان مراجعه</p></div><Link to="/admin/appointments" className="flex items-center gap-1 text-xs font-semibold text-[#626c4d]">همه نوبت‌ها <ArrowLeft size={14} /></Link></div>
    {entries.length ? <div className="relative space-y-2 before:absolute before:bottom-4 before:right-[3.1rem] before:top-4 before:w-px before:bg-[#e6e8df]">{entries.map((item) => {
      const customer = state.customers.find((entry) => entry.id === item.customerId);
      const service = state.services.find((entry) => entry.id === item.serviceId);
      const specialist = state.specialists.find((entry) => entry.id === item.specialistId);
      const time = new Intl.DateTimeFormat("fa-IR", { timeStyle: "short" }).format(new Date(item.startAt));
      return <button key={item.id} type="button" onClick={() => onEdit(item)} className="group relative z-10 grid w-full grid-cols-[2.4rem_1.5rem_1fr_auto] items-center gap-3 rounded-xl px-1 py-3 text-right transition-colors hover:bg-[#f8f8f3] sm:grid-cols-[3.2rem_1.5rem_1fr_auto]">
        <span className="text-xs font-medium tabular-nums text-muted-foreground">{time}</span><span className={`flex size-5 items-center justify-center rounded-full border-4 border-white ${item.status === "pending" ? "bg-[#d19b69]" : item.status === "cancelled" ? "bg-[#c8766b]" : "bg-[#98a66e]"}`} />
        <span className="min-w-0"><span className="block truncate text-sm font-semibold">{customerName(customer)}</span><span className="mt-0.5 block truncate text-xs text-muted-foreground">{service?.name ?? "خدمت حذف‌شده"} {specialist ? `، ${specialist.name}` : ""}</span></span><StatusBadge status={item.status} />
      </button>;
    })}</div> : <Empty title="امروز نوبتی ندارید" description="برای شروع روز، یک نوبت جدید ثبت کنید." action={<Link className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground" to="/admin/appointments"><CalendarPlus size={16} /> ثبت نوبت</Link>} />}
  </section>;
}
