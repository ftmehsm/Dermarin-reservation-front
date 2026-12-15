import { useMemo, useState } from "react";
import { PageHeading, Surface } from "@/features/admin/shared/admin-ui";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { ReportSummary } from "@/features/admin/reports/components/report-summary";
import { ServicePerformance } from "@/features/admin/reports/components/service-performance";
import { WeekdayTrend } from "@/features/admin/reports/components/weekday-trend";

export default function ReportsPage() {
  const state = useAdminState();
  const firstDay = new Date(); firstDay.setDate(1);
  const [from, setFrom] = useState(firstDay.toISOString().slice(0, 10));
  const [to, setTo] = useState(new Date().toISOString().slice(0, 10));
  const appointments = useMemo(() => state.appointments.filter((item) => item.startAt.slice(0, 10) >= from && item.startAt.slice(0, 10) <= to), [state.appointments, from, to]);
  return <div className="space-y-6"><PageHeading title="گزارش‌ها و آمار" description="الگوی مراجعات و عملکرد خدمات را در یک بازه ببینید." />
    <div className="flex flex-wrap items-end gap-3 rounded-xl bg-[#f3f4ee] p-4"><label className="grid gap-1 text-xs text-muted-foreground">از تاریخ<input type="date" value={from} onChange={(event) => setFrom(event.target.value)} className="h-10 rounded-lg border border-input bg-white px-3 text-sm text-foreground" /></label><label className="grid gap-1 text-xs text-muted-foreground">تا تاریخ<input type="date" value={to} onChange={(event) => setTo(event.target.value)} className="h-10 rounded-lg border border-input bg-white px-3 text-sm text-foreground" /></label><p className="mr-auto text-xs text-muted-foreground">گزارش از داده‌های محلی دمو محاسبه می‌شود.</p></div>
    <ReportSummary state={state} appointments={appointments} />
    <Surface><div className="mb-5"><h3 className="font-semibold">توزیع نوبت‌ها در هفته</h3><p className="mt-1 text-xs text-muted-foreground">بر اساس روز هفته و بازه انتخاب‌شده</p></div><WeekdayTrend appointments={appointments} /></Surface>
    <Surface><div className="mb-4"><h3 className="font-semibold">عملکرد خدمات</h3><p className="mt-1 text-xs text-muted-foreground">تعداد نوبت، تکمیل و پرداخت ثبت‌شده</p></div><ServicePerformance state={state} appointments={appointments} /></Surface>
  </div>;
}
