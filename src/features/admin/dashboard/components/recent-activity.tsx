import { ArrowLeft, CircleCheck, CircleX, Plus } from "lucide-react";
import { Link } from "react-router";
import type { AdminMockState } from "@/types/admin";
import { customerName } from "@/features/admin/shared/admin-ui";

export function RecentActivity({ state }: { state: AdminMockState }) {
  const rows = state.appointments.flatMap((appointment) => appointment.statusHistory.map((event) => ({ appointment, event }))).sort((a, b) => b.event.changedAt.localeCompare(a.event.changedAt)).slice(0, 4);
  return <section className="rounded-2xl border border-[#e6e8df] bg-white p-5 sm:p-6">
    <div className="mb-4 flex items-center justify-between"><h3 className="font-semibold">تازه‌های کلینیک</h3><Link to="/admin/appointments" className="text-xs font-semibold text-[#596445]">سوابق <ArrowLeft className="inline size-3.5" /></Link></div>
    {rows.length ? <ul className="space-y-4">{rows.map(({ appointment, event }, index) => { const Icon = event.status === "completed" || event.status === "confirmed" ? CircleCheck : event.status === "cancelled" ? CircleX : Plus; return <li key={`${appointment.id}-${index}`} className="flex items-start gap-3"><span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f2f3ed] text-[#697452]"><Icon size={14} /></span><div className="min-w-0"><p className="text-sm leading-6">{customerName(state.customers.find((item) => item.id === appointment.customerId))} · {event.status === "pending" ? "نوبت ثبت کرد" : event.status === "confirmed" ? "نوبت تأیید شد" : event.status === "completed" ? "مراجعه تکمیل شد" : event.status === "cancelled" ? "نوبت لغو شد" : "عدم مراجعه ثبت شد"}</p><p className="text-xs text-muted-foreground">{new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(event.changedAt))}</p></div></li>; })}</ul> : <p className="text-sm text-muted-foreground">فعالیتی برای نمایش نیست.</p>}
  </section>;
}
