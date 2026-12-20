import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, Input } from "@/components/ui/input";
import { adminRepository } from "@/features/admin/admin.repository";
import type { AdminState, Appointment, AppointmentStatus } from "@/types/admin";
import { customerName, statusLabels } from "@/features/admin/shared/admin-ui";

export function AppointmentDialog({ open, onOpenChange, state, appointment, onSaved }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  state: AdminState;
  appointment: Appointment | null;
  onSaved: () => void;
}) {
  const [values, setValues] = useState({ customerId: "", serviceId: "", specialistId: "", startAt: "", status: "pending" as AppointmentStatus, customerNote: "" });
  const [error, setError] = useState("");
  useEffect(() => {
    setError("");
    if (appointment) setValues({ customerId: appointment.customerId, serviceId: appointment.serviceId, specialistId: appointment.specialistId, startAt: new Date(appointment.startAt).toISOString().slice(0, 16), status: appointment.status, customerNote: appointment.customerNote ?? "" });
    else setValues({ customerId: "", serviceId: "", specialistId: "", startAt: "", status: "pending", customerNote: "" });
  }, [appointment, open]);
  const save = async (event: FormEvent) => {
    event.preventDefault(); setError("");
    try {
      const service = state.services.find((item) => item.id === values.serviceId);
      if (!service) throw new Error("یک خدمت فعال انتخاب کنید.");
      const start = new Date(values.startAt);
      if (!Number.isFinite(start.getTime())) throw new Error("تاریخ و ساعت را بررسی کنید.");
      const input = { customerId: values.customerId, serviceId: service.id, specialistId: values.specialistId, startAt: start.toISOString(), endAt: new Date(start.getTime() + service.durationMinutes * 60_000).toISOString(), status: values.status, price: service.price, customerNote: values.customerNote };
      if (appointment) {
        if (!(["pending", "confirmed"] as AppointmentStatus[]).includes(appointment.status)) throw new Error("فقط نوبت‌های در انتظار یا تأییدشده قابل ویرایش هستند.");
        const reason = values.status === "cancelled" && values.status !== appointment.status ? window.prompt("دلیل لغو را وارد کنید:") ?? undefined : undefined;
        if (values.status === "cancelled" && values.status !== appointment.status && !reason?.trim()) return;
        await adminRepository.updateAppointment(appointment.id, input);
        if (values.status !== appointment.status) await adminRepository.updateAppointmentStatus(appointment.id, values.status, reason);
      } else await adminRepository.createAppointment(input);
      onOpenChange(false); onSaved();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "ذخیره نوبت انجام نشد."); }
  };
  const service = state.services.find((item) => item.id === values.serviceId);
  const specialists = state.specialists.filter((item) => item.isActive && (!service || service.specialistIds.includes(item.id)));
  const transitions: Record<AppointmentStatus, AppointmentStatus[]> = { pending: ["confirmed", "cancelled"], confirmed: ["completed", "cancelled", "no_show"], completed: [], cancelled: [], no_show: [], expired: [] };
  return <Dialog open={open} onOpenChange={onOpenChange} title={appointment ? "ویرایش نوبت" : "ثبت نوبت جدید"} description="زمان پایان با توجه به مدت خدمت محاسبه می‌شود." className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
    <form onSubmit={save} className="space-y-4">
      <Field label="مشتری"><select required value={values.customerId} onChange={(event) => setValues({ ...values, customerId: event.target.value })} className="h-10 rounded-xl border border-input px-3"><option value="">انتخاب مشتری</option>{state.customers.map((item) => <option value={item.id} key={item.id}>{customerName(item)}</option>)}</select></Field>
      <Field label="خدمت"><select required value={values.serviceId} onChange={(event) => { const selected = state.services.find((item) => item.id === event.target.value); setValues({ ...values, serviceId: event.target.value, specialistId: selected?.specialistIds[0] ?? "" }); }} className="h-10 rounded-xl border border-input px-3"><option value="">انتخاب خدمت</option>{state.services.filter((item) => item.isActive).map((item) => <option key={item.id} value={item.id}>{item.name} · {item.durationMinutes} دقیقه</option>)}</select></Field>
      <Field label="متخصص"><select required value={values.specialistId} onChange={(event) => setValues({ ...values, specialistId: event.target.value })} className="h-10 rounded-xl border border-input px-3"><option value="">انتخاب متخصص</option>{specialists.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></Field>
      <Field label="تاریخ و ساعت"><Input required type="datetime-local" dir="ltr" value={values.startAt} onChange={(event) => setValues({ ...values, startAt: event.target.value })} /></Field>
      {appointment && <Field label="وضعیت"><select value={values.status} onChange={(event) => setValues({ ...values, status: event.target.value as AppointmentStatus })} className="h-10 rounded-xl border border-input px-3">{[appointment.status, ...transitions[appointment.status]].map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}</select></Field>}
      <Field label="یادداشت مشتری"><Input value={values.customerNote} onChange={(event) => setValues({ ...values, customerNote: event.target.value })} /></Field>
      {error && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
      <div className="flex justify-end gap-2"><Button variant="outline" type="button" onClick={() => onOpenChange(false)}>انصراف</Button><Button variant="brand" type="submit">{appointment ? "ذخیره تغییرات" : "ثبت نوبت"}</Button></div>
    </form>
  </Dialog>;
}


