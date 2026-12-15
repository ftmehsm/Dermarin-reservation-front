import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { AppointmentTable } from "@/features/admin/shared/appointment-table";
import { Empty, Surface, customerName } from "@/features/admin/shared/admin-ui";
import type { AdminMockState, Customer, Appointment, AppointmentStatus } from "@/types/admin";

export function CustomerProfileDialog({ customer, state, onClose, onEdit, onStatus, onAppointmentEdit }: {
  customer: Customer | null;
  state: AdminMockState;
  onClose: () => void;
  onEdit: () => void;
  onStatus: (appointment: Appointment, status: AppointmentStatus) => void;
  onAppointmentEdit: (appointment: Appointment) => void;
}) {
  const visits = state.appointments.filter((item) => item.customerId === customer?.id).sort((a, b) => b.startAt.localeCompare(a.startAt));
  return <Dialog open={Boolean(customer)} onOpenChange={(open) => !open && onClose()} title={customer ? `پرونده ${customerName(customer)}` : "پرونده مشتری"} description={customer?.phone} className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
    {customer && <div className="space-y-5"><Surface className="bg-[#f8f8f3] shadow-none"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs text-muted-foreground">یادداشت داخلی</p><p className="mt-1 text-sm leading-6">{customer.notes || "یادداشتی ثبت نشده است."}</p></div><Button variant="outline" size="sm" onClick={onEdit}>ویرایش پرونده</Button></div><p className="mt-4 text-xs text-muted-foreground">{visits.length.toLocaleString("fa-IR")} مراجعه در داده‌های دمو</p></Surface><div><h3 className="mb-3 font-semibold">تاریخچه نوبت‌ها</h3>{visits.length ? <AppointmentTable state={state} appointments={visits} onStatus={onStatus} onEdit={onAppointmentEdit} /> : <Empty title="سابقه‌ای ثبت نشده" description="با ثبت نوبت، تاریخچه این مشتری در این بخش نمایش داده می‌شود." />}</div></div>}
  </Dialog>;
}
