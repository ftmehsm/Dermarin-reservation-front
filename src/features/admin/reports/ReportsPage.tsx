import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "@/lib/api";
import { PageHeading, Surface } from "@/features/admin/shared/admin-ui";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { ReportSummary } from "@/features/admin/reports/components/report-summary";
import { ServicePerformance, type ServiceReportRow } from "@/features/admin/reports/components/service-performance";
import { WeekdayTrend } from "@/features/admin/reports/components/weekday-trend";
import { ServiceReportCharts } from "@/features/admin/reports/components/service-report-charts";
import { DatePicker } from "@/components/ui/date-picker";

const tehranDate = (date: Date) => { const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date); const value = Object.fromEntries(parts.map((part) => [part.type, part.value])); return `${value.year}-${value.month}-${value.day}`; };
const pickerDate = (value: string) => { const [year, month, day] = value.split("-").map(Number); return new Date(year, month - 1, day, 12); };
const dateValue = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

export default function ReportsPage() {
  const state = useAdminState();
  const [from, setFrom] = useState(() => {
    const today = pickerDate(tehranDate(new Date()));
    return dateValue(new Date(today.getFullYear(), today.getMonth(), 1));
  });
  const [to, setTo] = useState(() => {
    const today = pickerDate(tehranDate(new Date()));
    return dateValue(new Date(today.getFullYear(), today.getMonth() + 1, 0));
  });
  const [serviceRows, setServiceRows] = useState<ServiceReportRow[] | null>(null);
  const [reportError, setReportError] = useState("");
  useEffect(() => {
    let active = true;
    setReportError("");
    setServiceRows(null);
    apiRequest<ServiceReportRow[]>(`/admin/reports/services?from=${from}&to=${to}`)
      .then((rows) => { if (active) setServiceRows(rows); })
      .catch((error) => { if (active) setReportError(error instanceof Error ? error.message : "گزارش خدمات دریافت نشد."); });
    return () => { active = false; };
  }, [from, to]);
  const appointments = useMemo(() => state.appointments.filter((item) => {
    const date = new Date(item.startAt);
    return !Number.isNaN(date.getTime()) && tehranDate(date) >= from && tehranDate(date) <= to;
  }), [state.appointments, from, to]);
  return <div className="space-y-6"><PageHeading title="گزارش‌ها و آمار" description="الگوی مراجعات و عملکرد خدمات را در یک بازه ببینید." />
    <div className="flex flex-wrap items-end gap-3 rounded-xl bg-[#f3f4ee] p-4"><div className="grid gap-1 text-xs text-muted-foreground"><span>از تاریخ</span><DatePicker value={pickerDate(from)} max={pickerDate(to)} clearable={false} onChange={(date) => { if (date) setFrom(dateValue(date)); }} /></div><div className="grid gap-1 text-xs text-muted-foreground"><span>تا تاریخ</span><DatePicker value={pickerDate(to)} min={pickerDate(from)} clearable={false} onChange={(date) => { if (date) setTo(dateValue(date)); }} /></div><p className="mr-auto text-xs text-muted-foreground">گزارش از داده‌های ثبت‌شده محاسبه می‌شود.</p></div>
    {reportError && <p role="alert" className="text-sm text-destructive">{reportError}</p>}
    <ReportSummary state={state} appointments={appointments} />
    {serviceRows && <ServiceReportCharts rows={serviceRows} />}
    <Surface><div className="mb-5"><h3 className="font-semibold">توزیع نوبت‌ها در هفته</h3><p className="mt-1 text-xs text-muted-foreground">بر اساس روز هفته و بازه انتخاب‌شده</p></div><WeekdayTrend appointments={appointments} /></Surface>
    <Surface><div className="mb-4"><h3 className="font-semibold">عملکرد خدمات</h3><p className="mt-1 text-xs text-muted-foreground">تعداد نوبت، تکمیل و پرداخت‌های ثبت‌شده برای نوبت‌های این بازه</p></div>{serviceRows ? <ServicePerformance rows={serviceRows} /> : !reportError && <p className="text-sm text-muted-foreground">در حال دریافت گزارش…</p>}</Surface>
  </div>;
}

