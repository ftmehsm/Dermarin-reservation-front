import { LineChart, compactFa } from "@/components/ui/chart";
import { Surface } from "@/features/admin/shared/admin-ui";
import type { ServiceReportRow } from "./service-performance";
import { faNumber, formatToman } from "@/lib/utils";

export function ServiceReportCharts({ rows }: { rows: ServiceReportRow[] }) {
  if (!rows.length) return null;
  const payments = rows.map((row) => ({ label: row.name, value: Number(row.paid_toman) }));
  const appointments = rows.map((row) => ({ label: row.name, value: Number(row.appointment_count) }));
  const totalPaid = payments.reduce((sum, item) => sum + item.value, 0);
  const totalAppointments = appointments.reduce((sum, item) => sum + item.value, 0);
  const minWidth = Math.max(360, rows.length * 100);

  return <div className="grid gap-4 xl:grid-cols-2" dir="rtl">
    <Surface>
      <h3 className="font-semibold">پرداخت‌ها به تفکیک خدمت</h3>
      <p className="mt-1 text-xs text-muted-foreground">مجموع پرداخت ثبت‌شده برای نوبت‌های بازه</p>
      <p className="mt-3 text-lg font-semibold">{formatToman(totalPaid)}</p>
      <div className="mt-4 overflow-x-auto">
        <div style={{ minWidth }}><LineChart data={payments} height={220} format={compactFa} /></div>
      </div>
    </Surface>
    <Surface>
      <h3 className="font-semibold">تعداد نوبت‌ها به تفکیک خدمت</h3>
      <p className="mt-1 text-xs text-muted-foreground">تعداد کل نوبت‌های ثبت‌شده در بازه</p>
      <p className="mt-3 text-lg font-semibold">{faNumber(totalAppointments)} نوبت</p>
      <div className="mt-4 overflow-x-auto">
        <div style={{ minWidth }}><LineChart data={appointments} height={220} format={faNumber} /></div>
      </div>
    </Surface>
  </div>;
}
