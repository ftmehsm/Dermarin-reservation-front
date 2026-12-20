import { useEffect, useState } from "react";
import { ArrowUpLeft, CalendarClock, CircleCheck, Clock3, UsersRound } from "lucide-react";
import { Link } from "react-router";
import type { AdminState } from "@/types/admin";
import { apiRequest } from "@/lib/api";

type DashboardMetrics = { appointments: number; pending: number; recordedPaymentsToman: number; unreadNotifications: number };
const tehranDate = (date: Date) => { const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date); const value = Object.fromEntries(parts.map((part) => [part.type, part.value])); return `${value.year}-${value.month}-${value.day}`; };

export function ClinicPulse({ state }: { state: AdminState }) {
  const today = new Date();
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  useEffect(() => { let active = true; const day = tehranDate(new Date()); apiRequest<DashboardMetrics>(`/admin/dashboard?from=${day}&to=${day}`).then((value) => { if (active) setMetrics(value); }).catch(() => undefined); return () => { active = false; }; }, []);
  const todays = state.appointments.filter((item) => new Date(item.startAt).toDateString() === today.toDateString());
  const todayCount = metrics?.appointments ?? todays.length;
  const waiting = metrics?.pending ?? state.appointments.filter((item) => item.status === "pending").length;
  const confirmed = todays.filter((item) => item.status === "confirmed").length;
  const completion = todays.length ? Math.round(todays.filter((item) => item.status === "completed").length / todays.length * 100) : 0;
  return <section className="relative isolate overflow-hidden rounded-[1.65rem] bg-[#394331] px-6 py-7 text-[#f7f6ec] sm:px-8 sm:py-9">
    <div aria-hidden="true" className="absolute -left-12 -top-20 -z-10 size-72 rounded-full border border-white/10"><span className="absolute inset-8 rounded-full border border-white/10" /><span className="absolute inset-16 rounded-full border border-white/10" /></div>
    <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
      <div><p className="text-sm text-[#d3d8c2]">{new Intl.DateTimeFormat("fa-IR", { weekday: "long", day: "numeric", month: "long" }).format(today)}</p><h2 className="mt-3 max-w-xl text-3xl font-semibold leading-[1.5] text-[#f7f6ec] sm:text-4xl">امروز کلینیک چه ریتمی دارد؟</h2><p className="mt-3 max-w-lg text-sm leading-7 text-[#d3d8c2]">برنامه روز و کارهای نیازمند رسیدگی را یک‌جا ببینید. این نمای کلی فقط از داده‌های ثبت‌شده محاسبه شده است.</p><div className="mt-6 flex flex-wrap gap-3"><Link to="/admin/appointments" className="inline-flex items-center gap-2 rounded-full bg-[#f7f6ec] px-4 py-2.5 text-sm font-semibold text-[#394331] transition hover:bg-white">رفتن به برنامه روز <ArrowUpLeft size={16} /></Link><Link to="/admin/calendar" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm text-white transition hover:bg-white/10"><CalendarClock size={16} /> تقویم کاری</Link></div></div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15">
        <div className="bg-[#394331] p-4 sm:p-5"><p className="text-xs text-[#d3d8c2]">نوبت‌های امروز</p><p className="mt-2 text-4xl font-semibold tabular-nums">{todayCount.toLocaleString("fa-IR")}</p><p className="mt-2 flex items-center gap-1.5 text-xs text-[#d3d8c2]"><Clock3 size={14} /> {waiting.toLocaleString("fa-IR")} درخواست در انتظار</p></div>
        <div className="bg-[#394331] p-4 sm:p-5"><p className="text-xs text-[#d3d8c2]">تأییدشده امروز</p><p className="mt-2 text-4xl font-semibold tabular-nums">{confirmed.toLocaleString("fa-IR")}</p><p className="mt-2 flex items-center gap-1.5 text-xs text-[#d3d8c2]"><CircleCheck size={14} /> از {todayCount.toLocaleString("fa-IR")} نوبت</p></div>
        <div className="col-span-2 flex items-center justify-between bg-[#394331] px-4 py-3.5 sm:px-5"><span className="flex items-center gap-2 text-xs text-[#d3d8c2]"><UsersRound size={15} /> مشتریان ثبت‌شده</span><strong className="text-lg">{state.customers.length.toLocaleString("fa-IR")}</strong><span className="h-1.5 w-24 overflow-hidden rounded-full bg-white/15"><span className="block h-full rounded-full bg-[#c4d29e]" style={{ width: `${completion}%` }} /></span><span className="text-xs">{completion.toLocaleString("fa-IR")}٪ تکمیل امروز</span></div>
      </div>
    </div>
  </section>;
}


