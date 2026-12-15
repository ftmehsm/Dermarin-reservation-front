import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, Input } from "@/components/ui/input";
import { adminRepository } from "@/mocks/admin.repository";
import type { AdminMockState, AdminSpecialist } from "@/types/admin";

export function SpecialistDialog({ open, onOpenChange, state, specialist }: { open: boolean; onOpenChange: (open: boolean) => void; state: AdminMockState; specialist: AdminSpecialist | null }) {
  const [values, setValues] = useState({ name: "", role: "", bio: "", serviceIds: [] as string[], isActive: true });
  const [error, setError] = useState("");
  useEffect(() => {
    setError("");
    setValues(specialist ? { name: specialist.name, role: specialist.role, bio: specialist.bio ?? "", serviceIds: specialist.serviceIds, isActive: specialist.isActive } : { name: "", role: "", bio: "", serviceIds: [], isActive: true });
  }, [specialist, open]);
  const save = (event: FormEvent) => {
    event.preventDefault(); setError("");
    try {
      const input = { ...values, name: values.name.trim(), role: values.role.trim() };
      if (!input.name || !input.role) throw new Error("نام و عنوان شغلی را وارد کنید.");
      if (specialist) adminRepository.updateSpecialist(specialist.id, input);
      else adminRepository.createSpecialist(input);
      onOpenChange(false);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "ذخیره متخصص انجام نشد."); }
  };
  return <Dialog open={open} onOpenChange={onOpenChange} title={specialist ? "ویرایش متخصص" : "افزودن متخصص"} description="برای اطلاعات ساختگی، از نام‌های نمونه استفاده کنید." className="max-h-[90vh] overflow-y-auto sm:max-w-xl"><form className="space-y-4" onSubmit={save}>
    <Field label="نام نمایشی دمو"><Input required value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} /></Field>
    <Field label="عنوان شغلی"><Input required value={values.role} onChange={(event) => setValues({ ...values, role: event.target.value })} /></Field>
    <Field label="معرفی کوتاه"><Input value={values.bio} onChange={(event) => setValues({ ...values, bio: event.target.value })} /></Field>
    <fieldset><legend className="mb-2 text-sm font-medium">خدمات قابل ارائه</legend><div className="grid gap-2 sm:grid-cols-2">{state.services.map((service) => <label key={service.id} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm"><input type="checkbox" checked={values.serviceIds.includes(service.id)} onChange={(event) => setValues({ ...values, serviceIds: event.target.checked ? [...values.serviceIds, service.id] : values.serviceIds.filter((id) => id !== service.id) })} />{service.name}</label>)}</div>{!state.services.length && <p className="text-xs text-muted-foreground">برای انتخاب خدمات ابتدا آن‌ها را تعریف کنید.</p>}</fieldset>
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={values.isActive} onChange={(event) => setValues({ ...values, isActive: event.target.checked })} />فعال</label>
    {error && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
    <div className="flex justify-end gap-2"><Button variant="outline" type="button" onClick={() => onOpenChange(false)}>انصراف</Button><Button variant="brand" type="submit">ذخیره متخصص</Button></div>
  </form></Dialog>;
}
