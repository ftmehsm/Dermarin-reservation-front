import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, Input } from "@/components/ui/input";
import { adminRepository } from "@/features/admin/admin.repository";
import type { AdminState, AdminService } from "@/types/admin";

export function ServiceDialog({ open, onOpenChange, state, service }: { open: boolean; onOpenChange: (open: boolean) => void; state: AdminState; service: AdminService | null }) {
  const [values, setValues] = useState({ name: "", category: "skin" as AdminService["category"], description: "", durationMinutes: "60", price: "", isActive: true, onlineBookingEnabled: false, specialistIds: [] as string[] });
  const [error, setError] = useState("");
  useEffect(() => {
    setError("");
    setValues(service ? { name: service.name, category: service.category, description: service.description ?? "", durationMinutes: String(service.durationMinutes), price: service.price === undefined ? "" : String(service.price), isActive: service.isActive, onlineBookingEnabled: service.onlineBookingEnabled, specialistIds: service.specialistIds } : { name: "", category: "skin", description: "", durationMinutes: "60", price: "", isActive: true, onlineBookingEnabled: false, specialistIds: state.specialists.filter((item) => item.isActive).map((item) => item.id) });
  }, [service, open]);
  const save = async (event: FormEvent) => {
    event.preventDefault(); setError("");
    try {
      const input = { ...values, name: values.name.trim(), durationMinutes: Number(values.durationMinutes), price: values.price.trim() ? Number(values.price) : undefined };
      if (!input.name) throw new Error("نام خدمت را وارد کنید.");
      if (service) await adminRepository.updateService(service.id, input);
      else await adminRepository.createService(input);
      onOpenChange(false);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "ذخیره خدمت انجام نشد."); }
  };
  return <Dialog open={open} onOpenChange={onOpenChange} title={service ? "ویرایش خدمت" : "خدمت جدید"} description="قیمت خالی یعنی تعرفه پس از مشاوره مشخص می‌شود." className="max-h-[90vh] overflow-y-auto sm:max-w-xl"><form onSubmit={save} className="space-y-4">
    <Field label="نام خدمت"><Input required value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} /></Field>
    <Field label="دسته‌بندی"><select value={values.category} onChange={(event) => setValues({ ...values, category: event.target.value as AdminService["category"] })} className="h-10 rounded-xl border border-input px-3"><option value="skin">پوست</option><option value="scalp">پوست سر و مو</option><option value="podology">مراقبت پا</option></select></Field>
    <div className="grid gap-3 sm:grid-cols-2"><Field label="مدت (دقیقه)"><Input required type="number" min="5" value={values.durationMinutes} onChange={(event) => setValues({ ...values, durationMinutes: event.target.value })} /></Field><Field label="تعرفه (تومان)"><Input type="number" min="0" value={values.price} onChange={(event) => setValues({ ...values, price: event.target.value })} placeholder="پس از مشاوره" /></Field></div>
    <Field label="توضیحات"><Input value={values.description} onChange={(event) => setValues({ ...values, description: event.target.value })} /></Field>
    <fieldset><legend className="mb-2 text-sm font-medium">متخصصان ارائه‌دهنده</legend><div className="grid gap-2 sm:grid-cols-2">{state.specialists.filter((item) => item.isActive).map((specialist) => <label key={specialist.id} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm"><input type="checkbox" checked={values.specialistIds.includes(specialist.id)} onChange={(event) => setValues({ ...values, specialistIds: event.target.checked ? [...values.specialistIds, specialist.id] : values.specialistIds.filter((id) => id !== specialist.id) })} />{specialist.name}</label>)}</div></fieldset>
    <div className="flex flex-wrap gap-5"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={values.isActive} onChange={(event) => setValues({ ...values, isActive: event.target.checked })} />فعال</label><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={values.onlineBookingEnabled} onChange={(event) => setValues({ ...values, onlineBookingEnabled: event.target.checked })} />رزرو آنلاین</label></div>
    {error && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
    <div className="flex justify-end gap-2"><Button variant="outline" type="button" onClick={() => onOpenChange(false)}>انصراف</Button><Button variant="brand" type="submit">ذخیره خدمت</Button></div>
  </form></Dialog>;
}



