import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AppointmentDialog } from "@/features/admin/appointments/components/appointment-dialog";
import { PageHeading, Surface, Empty, statusLabels } from "@/features/admin/shared/admin-ui";
import { AppointmentTable } from "@/features/admin/shared/appointment-table";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { adminRepository } from "@/features/admin/admin.repository";
import type { Appointment, AppointmentStatus } from "@/types/admin";

export default function AppointmentsPage() {
  const state = useAdminState();
  const [query, setQuery] = useState("");
  const [date, setDate] = useState("");
  const [service, setService] = useState("all");
  const [specialist, setSpecialist] = useState("all");
  const [status, setStatus] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selected, setSelected] = useState<Appointment | null>(null);
  const appointments = useMemo(() => state.appointments.filter((item) => {
    const customer = state.customers.find((entry) => entry.id === item.customerId);
    const nameAndPhone = `${customer?.firstName ?? ""} ${customer?.lastName ?? ""} ${customer?.phone ?? ""}`.toLowerCase();
    return nameAndPhone.includes(query.toLowerCase()) && (!date || item.startAt.slice(0, 10) === date) && (service === "all" || item.serviceId === service) && (specialist === "all" || item.specialistId === specialist) && (status === "all" || item.status === status);
  }).sort((a, b) => a.startAt.localeCompare(b.startAt)), [state, query, date, service, specialist, status]);
  const edit = (appointment: Appointment) => { setSelected(appointment); setDialogOpen(true); };
  const add = () => { setSelected(null); setDialogOpen(true); };
  const changeStatus = async (appointment: Appointment, next: AppointmentStatus) => {
    const reason = next === "cancelled" ? window.prompt("دلیل لغو را وارد کنید:") ?? undefined : undefined;
    if (next === "cancelled" && !reason?.trim()) return;
    try { await adminRepository.updateAppointmentStatus(appointment.id, next, reason); }
    catch (error) { window.alert(error instanceof Error ? error.message : "به‌روزرسانی وضعیت انجام نشد."); }
  };
  return <>
    <PageHeading title="نوبت‌ها" description="درخواست‌ها را بررسی کنید و برنامه مراجعه را به‌روز نگه دارید." action={<Button variant="brand" onClick={add}>+ ثبت نوبت</Button>} />
    <Surface>
      <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <div className="relative sm:col-span-2 xl:col-span-1"><Search size={16} className="absolute right-3 top-3 text-muted-foreground" /><Input className="pr-9" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="نام یا شماره مشتری" /></div>
        <Input type="date" aria-label="فیلتر تاریخ" value={date} onChange={(event) => setDate(event.target.value)} />
        <select value={specialist} onChange={(event) => setSpecialist(event.target.value)} className="h-10 rounded-xl border border-input bg-card px-3"><option value="all">همه متخصصان</option>{state.specialists.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
        <select value={service} onChange={(event) => setService(event.target.value)} className="h-10 rounded-xl border border-input bg-card px-3"><option value="all">همه خدمات</option>{state.services.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
        <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-10 rounded-xl border border-input bg-card px-3"><option value="all">همه وضعیت‌ها</option>{Object.entries(statusLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select>
      </div>
      {appointments.length ? <AppointmentTable state={state} appointments={appointments} onStatus={changeStatus} onEdit={edit} /> : <Empty title="نوبتی پیدا نشد" description="فیلترها را تغییر دهید یا یک نوبت تازه ثبت کنید." action={<Button variant="outline" onClick={add}>ثبت نوبت</Button>} />}
    </Surface>
    <AppointmentDialog open={dialogOpen} onOpenChange={setDialogOpen} state={state} appointment={selected} onSaved={() => {}} />
  </>;
}


