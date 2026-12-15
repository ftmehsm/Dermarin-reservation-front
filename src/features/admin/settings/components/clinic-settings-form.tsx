import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import type { AdminSettings } from "@/types/admin";

const weekDays = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];
export function ClinicSettingsForm({ settings, onSave }: { settings: AdminSettings; onSave: (settings: AdminSettings) => void }) {
  const [values, setValues] = useState(settings);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  useEffect(() => setValues(settings), [settings]);
  const submit = (event: FormEvent) => {
    event.preventDefault(); setError(""); setSaved(false);
    if (values.closingTime <= values.openingTime) { setError("پایان ساعت کاری باید پس از شروع باشد."); return; }
    onSave(values); setSaved(true); setTimeout(() => setSaved(false), 2500);
  };
  return <form className="space-y-5" onSubmit={submit}><div className="grid gap-4 md:grid-cols-2"><Field label="نام کلینیک"><Input placeholder="تنظیم‌نشده" value={values.clinicName} onChange={(event) => setValues({ ...values, clinicName: event.target.value })} /></Field><Field label="شماره تماس"><Input dir="ltr" placeholder="تنظیم‌نشده" value={values.phone} onChange={(event) => setValues({ ...values, phone: event.target.value })} /></Field><Field label="آدرس" className="md:col-span-2"><Input placeholder="تنظیم‌نشده" value={values.address} onChange={(event) => setValues({ ...values, address: event.target.value })} /></Field><Field label="شروع ساعت کاری"><Input type="time" dir="ltr" value={values.openingTime} onChange={(event) => setValues({ ...values, openingTime: event.target.value })} /></Field><Field label="پایان ساعت کاری"><Input type="time" dir="ltr" value={values.closingTime} onChange={(event) => setValues({ ...values, closingTime: event.target.value })} /></Field><Field label="مدت پیش‌فرض نوبت (دقیقه)"><Input type="number" min="15" step="15" value={values.defaultDurationMinutes} onChange={(event) => setValues({ ...values, defaultDurationMinutes: Number(event.target.value) })} /></Field><Field label="قوانین لغو"><Input placeholder="هنوز تنظیم نشده" value={values.cancellationPolicy} onChange={(event) => setValues({ ...values, cancellationPolicy: event.target.value })} /></Field></div>
    <fieldset><legend className="mb-2 text-sm font-medium">روزهای تعطیل</legend><div className="flex flex-wrap gap-2">{weekDays.map((day) => { const checked = values.closedDays.includes(day); return <label key={day} className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm ${checked ? "border-[#c9ceb8] bg-[#e9eddf] text-[#48553a]" : "border-border bg-white text-muted-foreground"}`}><input className="sr-only" type="checkbox" checked={checked} onChange={(event) => setValues({ ...values, closedDays: event.target.checked ? [...values.closedDays, day] : values.closedDays.filter((item) => item !== day) })} />{day}</label>; })}</div></fieldset>
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={values.onlineBookingEnabled} onChange={(event) => setValues({ ...values, onlineBookingEnabled: event.target.checked })} />رزرو آنلاین در نسخه دمو فعال باشد</label>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <div className="flex items-center gap-3"><Button variant="brand" type="submit">ذخیره تنظیمات</Button>{saved && <span role="status" className="text-sm text-success">تنظیمات ذخیره شد.</span>}</div>
  </form>;
}
