import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, Input } from "@/components/ui/input";
import { adminRepository } from "@/features/admin/admin.repository";
import type { AdminState, AdminSpecialist } from "@/types/admin";
import { apiRequest } from "@/lib/api";

type WorkingHour = { weekday:number; starts:string; ends:string };
const days = [{weekday:6,label:"شنبه"},{weekday:7,label:"یکشنبه"},{weekday:1,label:"دوشنبه"},{weekday:2,label:"سه‌شنبه"},{weekday:3,label:"چهارشنبه"},{weekday:4,label:"پنجشنبه"},{weekday:5,label:"جمعه"}];

export function SpecialistDialog({ open, onOpenChange, state, specialist }: { open: boolean; onOpenChange: (open: boolean) => void; state: AdminState; specialist: AdminSpecialist | null }) {
  const clinicStart = state.settings.openingTime;
  const clinicEnd = state.settings.closingTime;
  const closedDaysKey = state.settings.closedDays.join("|");
  const [values, setValues] = useState({ name: "", role: "", bio: "", serviceIds: [] as string[], isActive: true });
  const [hours, setHours] = useState<WorkingHour[]>([]);
  const [error, setError] = useState("");
  useEffect(() => {
    setError("");
    setValues(specialist ? { name: specialist.name, role: specialist.role, bio: specialist.bio ?? "", serviceIds: specialist.serviceIds, isActive: specialist.isActive } : { name: "", role: "", bio: "", serviceIds: [], isActive: true });
    let active = true;
    if (open && specialist) apiRequest<Array<{weekday:number;starts:string;ends:string}>>(`/admin/specialists/${specialist.id}/hours`).then((rows) => { if (active) setHours(rows.map((item)=>({weekday:item.weekday,starts:item.starts.slice(0,5),ends:item.ends.slice(0,5)}))); }).catch((reason) => { if (active) setError(reason instanceof Error ? reason.message : "ساعات کاری متخصص دریافت نشد."); });
    else if (open) setHours(days.flatMap(({weekday,label})=>closedDaysKey.split("|").includes(label)||!clinicStart||!clinicEnd?[]:[{weekday,starts:clinicStart,ends:clinicEnd}]));
    return () => { active = false; };
  }, [specialist, open, clinicStart, clinicEnd, closedDaysKey]);
  const save = async (event: FormEvent) => {
    event.preventDefault(); setError("");
    try {
      const input = { ...values, name: values.name.trim(), role: values.role.trim() };
      if (!input.name || !input.role) throw new Error("نام و عنوان شغلی را وارد کنید.");
      for (const hour of hours) {
        const label = days.find((day) => day.weekday === hour.weekday)?.label ?? "روز انتخاب‌شده";
        if (!hour.starts || !hour.ends) throw new Error(`ساعت شروع و پایان ${label} را وارد کنید.`);
        if (hour.ends <= hour.starts) throw new Error(`ساعت پایان ${label} باید بعد از ساعت شروع باشد.`);
      }
      const id = specialist ? (await adminRepository.updateSpecialist(specialist.id, input), specialist.id) : await adminRepository.createSpecialist(input);
      await apiRequest(`/admin/specialists/${id}/hours`, { method:"PUT", body:JSON.stringify({hours}) });
      onOpenChange(false);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "ذخیره متخصص انجام نشد."); }
  };
  return <Dialog open={open} onOpenChange={onOpenChange} title={specialist ? "ویرایش متخصص" : "افزودن متخصص"} description="اطلاعات تأییدشدهٔ متخصص را وارد کنید." className="max-h-[90vh] overflow-y-auto sm:max-w-xl"><form className="space-y-4" onSubmit={save}>
    <Field label="نام نمایشی"><Input required value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} /></Field>
    <Field label="عنوان شغلی"><Input required value={values.role} onChange={(event) => setValues({ ...values, role: event.target.value })} /></Field>
    <Field label="معرفی کوتاه"><Input value={values.bio} onChange={(event) => setValues({ ...values, bio: event.target.value })} /></Field>
    <fieldset><legend className="mb-2 text-sm font-medium">ساعات حضور هفتگی</legend><p className="mb-3 text-xs text-muted-foreground">متخصص فقط در ساعات کاری کلینیک و بازه‌های زیر نوبت می‌گیرد.</p><div className="space-y-2">{days.map(({weekday,label})=>{const row=hours.find((item)=>item.weekday===weekday);return <div key={weekday} className="grid grid-cols-[5rem_1fr_1fr] items-center gap-2 rounded-lg border border-border p-2"><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(row)} onChange={(event)=>setHours((current)=>event.target.checked?[...current,{weekday,starts:clinicStart,ends:clinicEnd}]:current.filter((item)=>item.weekday!==weekday))}/>{label}</label><Input type="time" aria-label={`${label} شروع`} disabled={!row} required={Boolean(row)} value={row?.starts??""} onChange={(event)=>setHours((current)=>current.map((item)=>item.weekday===weekday?{...item,starts:event.target.value}:item))}/><Input type="time" aria-label={`${label} پایان`} disabled={!row} required={Boolean(row)} value={row?.ends??""} onChange={(event)=>setHours((current)=>current.map((item)=>item.weekday===weekday?{...item,ends:event.target.value}:item))}/></div>})}</div></fieldset>
    <fieldset><legend className="mb-2 text-sm font-medium">خدمات قابل ارائه</legend><div className="grid gap-2 sm:grid-cols-2">{state.services.map((service) => <label key={service.id} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm"><input type="checkbox" checked={values.serviceIds.includes(service.id)} onChange={(event) => setValues({ ...values, serviceIds: event.target.checked ? [...values.serviceIds, service.id] : values.serviceIds.filter((id) => id !== service.id) })} />{service.name}</label>)}</div>{!state.services.length && <p className="text-xs text-muted-foreground">برای انتخاب خدمات ابتدا آن‌ها را تعریف کنید.</p>}</fieldset>
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={values.isActive} onChange={(event) => setValues({ ...values, isActive: event.target.checked })} />فعال</label>
    {error && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
    <div className="flex justify-end gap-2"><Button variant="outline" type="button" onClick={() => onOpenChange(false)}>انصراف</Button><Button variant="brand" type="submit">ذخیره متخصص</Button></div>
  </form></Dialog>;
}



