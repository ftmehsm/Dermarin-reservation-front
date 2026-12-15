import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, List, Plus } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { AppointmentDialog } from "@/features/admin/appointments/components/appointment-dialog";
import { Empty, PageHeading, StatusBadge } from "@/features/admin/shared/admin-ui";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import type { Appointment } from "@/types/admin";

export default function CalendarPage() {
  const state = useAdminState();
  const [offset, setOffset] = useState(0);
  const [view, setView] = useState<"week" | "day">("week");
  const [selectedDay, setSelectedDay] = useState(0);
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const days = useMemo(() => {
    const start = new Date(today);
    start.setDate(start.getDate() - ((start.getDay() + 1) % 7) + offset * 7);
    return Array.from({ length: 7 }, (_, index) => { const date = new Date(start); date.setDate(start.getDate() + index); return date; });
  }, [offset]);
  const openAppointment = (item: Appointment) => { setAppointment(item); setDialogOpen(true); };
  const dayItems = (date: Date) => state.appointments.filter((item) => new Date(item.startAt).toDateString() === date.toDateString()).sort((a, b) => a.startAt.localeCompare(b.startAt));
  const heading = `${new Intl.DateTimeFormat("fa-IR", { day: "numeric", month: "long" }).format(days[0])} تا ${new Intl.DateTimeFormat("fa-IR", { day: "numeric", month: "long" }).format(days[6])}`;
  return <>
    <PageHeading title="تقویم کاری" description="برنامه نوبت‌ها را در نمای هفتگی یا روزانه مرور کنید." action={<Link to="/admin/appointments" className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground"><Plus size={16} /> ثبت نوبت</Link>} />
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-2"><Button variant="outline" size="icon" aria-label="هفته قبل" onClick={() => setOffset((value) => value - 1)}><ChevronRight /></Button><Button variant="outline" size="sm" onClick={() => setOffset(0)}>این هفته</Button><Button variant="outline" size="icon" aria-label="هفته بعد" onClick={() => setOffset((value) => value + 1)}><ChevronLeft /></Button><span className="mr-2 text-sm font-semibold">{heading}</span></div><div className="flex rounded-full bg-[#eeefe7] p-1"><button onClick={() => setView("week")} className={`rounded-full px-4 py-1.5 text-sm ${view === "week" ? "bg-white shadow-sm" : "text-muted-foreground"}`}>هفته</button><button onClick={() => setView("day")} className={`rounded-full px-4 py-1.5 text-sm ${view === "day" ? "bg-white shadow-sm" : "text-muted-foreground"}`}><List className="ml-1 inline size-4" />روز</button></div></div>
    {view === "week" ? <div className="overflow-x-auto rounded-2xl border border-[#e6e8df] bg-white"><div className="grid min-w-[980px] grid-cols-7 divide-x divide-x-reverse divide-[#e9eae3]">{days.map((day, index) => { const items = dayItems(day); const isToday = day.toDateString() === today.toDateString(); return <section key={day.toISOString()} className="min-h-[450px] p-3"><button onClick={() => { setSelectedDay(index); setView("day"); }} className={`mb-3 w-full rounded-xl px-2 py-3 text-center ${isToday ? "bg-[#e9eddf] text-[#48553a]" : "hover:bg-[#f6f7f2]"}`}><span className="block text-xs text-muted-foreground">{new Intl.DateTimeFormat("fa-IR", { weekday: "short" }).format(day)}</span><strong className="mt-1 block text-xl">{new Intl.DateTimeFormat("fa-IR", { day: "numeric" }).format(day)}</strong></button><div className="space-y-2">{items.map((item) => <button key={item.id} onClick={() => openAppointment(item)} className="w-full rounded-xl border border-[#e7e8df] border-r-[3px] border-r-[#98a66e] bg-[#fafaf7] p-2 text-right hover:bg-[#f0f2e9]"><span className="text-xs font-semibold">{new Intl.DateTimeFormat("fa-IR", { timeStyle: "short" }).format(new Date(item.startAt))}</span><span className="mt-1 block truncate text-xs">{state.customers.find((entry) => entry.id === item.customerId)?.firstName ?? "مشتری"}</span><span className="mt-1 block truncate text-[10px] text-muted-foreground">{state.services.find((entry) => entry.id === item.serviceId)?.name}</span></button>)}</div>{!items.length && <p className="py-4 text-center text-xs text-muted-foreground">خالی</p>}</section>; })}</div></div> : <section className="rounded-2xl border border-[#e6e8df] bg-white p-5"><div className="mb-4 flex gap-2 overflow-x-auto">{days.map((day, index) => <button key={day.toISOString()} onClick={() => setSelectedDay(index)} className={`shrink-0 rounded-full px-3 py-2 text-xs ${selectedDay === index ? "bg-[#394331] text-white" : "bg-[#f1f2eb]"}`}>{new Intl.DateTimeFormat("fa-IR", { weekday: "short", day: "numeric" }).format(day)}</button>)}</div>{dayItems(days[selectedDay]).length ? <div className="divide-y divide-border">{dayItems(days[selectedDay]).map((item) => <button key={item.id} onClick={() => openAppointment(item)} className="flex w-full items-center justify-between gap-4 py-4 text-right"><div><strong>{state.customers.find((entry) => entry.id === item.customerId)?.firstName} {state.customers.find((entry) => entry.id === item.customerId)?.lastName}</strong><p className="mt-1 text-xs text-muted-foreground">{state.services.find((entry) => entry.id === item.serviceId)?.name}</p></div><div className="text-left"><p>{new Intl.DateTimeFormat("fa-IR", { timeStyle: "short" }).format(new Date(item.startAt))}</p><StatusBadge status={item.status} /></div></button>)}</div> : <Empty title="در این روز نوبتی نیست" description="روز دیگری را انتخاب کنید یا یک نوبت ثبت کنید." />}</section>}
    <AppointmentDialog open={dialogOpen} onOpenChange={setDialogOpen} state={state} appointment={appointment} onSaved={() => {}} />
  </>;
}
