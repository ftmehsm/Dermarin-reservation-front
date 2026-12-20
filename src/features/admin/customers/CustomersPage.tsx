import { Pencil, Archive } from "lucide-react";
import { IconAction } from "@/components/ui/icon-action";
import { useMemo, useState } from "react";
import { Plus, Search, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CustomerDialog } from "@/features/admin/customers/components/customer-dialog";
import { CustomerProfileDialog } from "@/features/admin/customers/components/customer-profile-dialog";
import { AppointmentDialog } from "@/features/admin/appointments/components/appointment-dialog";
import { Empty, PageHeading, Surface, customerName, dateText } from "@/features/admin/shared/admin-ui";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { adminRepository } from "@/features/admin/admin.repository";
import type { Appointment, AppointmentStatus, Customer } from "@/types/admin";

export default function CustomersPage() {
  const state = useAdminState();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [profile, setProfile] = useState<Customer | null>(null);
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const customers = useMemo(() => state.customers.filter((customer) => `${customer.firstName} ${customer.lastName} ${customer.phone}`.toLowerCase().includes(query.toLowerCase())), [state.customers, query]);
  const add = () => { setEditing(null); setOpen(true); };
  const edit = (customer: Customer) => { setEditing(customer); setOpen(true); };
  const remove = async (customer: Customer) => { if (window.confirm(`پرونده ${customerName(customer)} بایگانی شود؟`)) { try { await adminRepository.deleteCustomer(customer.id); } catch (reason) { window.alert(reason instanceof Error ? reason.message : "بایگانی انجام نشد."); } } };
  const status = async (appointment: Appointment, next: AppointmentStatus) => { const reason = next === "cancelled" ? window.prompt("دلیل لغو را وارد کنید:") ?? undefined : undefined; if (next === "cancelled" && !reason?.trim()) return; try { await adminRepository.updateAppointmentStatus(appointment.id, next, reason); } catch (error) { window.alert(error instanceof Error ? error.message : "به‌روزرسانی وضعیت انجام نشد."); } };
  return <>
    <PageHeading title="مشتریان" description="پرونده‌های مشتریان، سوابق مراجعه و یادداشت‌ها." action={<Button variant="brand" onClick={add}><Plus /> پرونده جدید</Button>} />
    <Surface>
      <div className="relative mb-5 max-w-sm"><Search size={16} className="absolute right-3 top-3 text-muted-foreground" /><Input className="pr-9" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجوی نام یا موبایل" /></div>
      {customers.length ? <Table><TableHeader><TableRow><TableHead>نام مشتری</TableHead><TableHead>موبایل</TableHead><TableHead>مراجعه‌ها</TableHead><TableHead>آخرین مراجعه</TableHead><TableHead>یادداشت</TableHead><TableHead>پرونده</TableHead></TableRow></TableHeader><TableBody>{customers.map((customer) => { const visits = state.appointments.filter((item) => item.customerId === customer.id); const last = [...visits].sort((a, b) => b.startAt.localeCompare(a.startAt))[0]; return <TableRow key={customer.id}><TableCell className="font-medium">{customerName(customer)}</TableCell><TableCell dir="ltr" className="text-right">{customer.phone}</TableCell><TableCell>{visits.length.toLocaleString("fa-IR")}</TableCell><TableCell>{last ? dateText(last.startAt) : "—"}</TableCell><TableCell className="max-w-48 truncate">{customer.notes || "—"}</TableCell><TableCell><div className="flex gap-1"><IconAction icon={UserRound} label="پرونده" onClick={() => setProfile(customer)} /><IconAction icon={Pencil} label="ویرایش" onClick={() => edit(customer)} /><IconAction icon={Archive} label="بایگانی" className="text-destructive" onClick={() => remove(customer)} /></div></TableCell></TableRow>; })}</TableBody></Table> : <Empty title="مشتری‌ای پیدا نشد" description="جست‌وجو را تغییر دهید یا یک پرونده جدید بسازید." action={<Button variant="outline" onClick={add}>افزودن مشتری</Button>} />}
    </Surface>
    <CustomerDialog open={open} onOpenChange={setOpen} customer={editing} />
    <CustomerProfileDialog customer={profile} state={state} onClose={() => setProfile(null)} onEdit={() => { if (profile) edit(profile); setProfile(null); }} onStatus={status} onAppointmentEdit={(item) => { setAppointment(item); setProfile(null); }} />
    <AppointmentDialog open={Boolean(appointment)} onOpenChange={(open) => !open && setAppointment(null)} state={state} appointment={appointment} onSaved={() => setAppointment(null)} />
  </>;
}


