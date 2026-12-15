import type { Appointment } from "@/types/admin";
import { Empty } from "@/features/admin/shared/admin-ui";

export function WeekdayTrend({ appointments }: { appointments: Appointment[] }) {
  if (!appointments.length) return <Empty title="هنوز داده‌ای برای روند وجود ندارد" description="پس از ثبت نوبت، الگوی روزهای شلوغ اینجا نمایان می‌شود." />;
  const labels = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];
  const counts = labels.map((_, day) => appointments.filter((item) => (new Date(item.startAt).getDay() + 1) % 7 === day).length);
  const max = Math.max(1, ...counts);
  return <div className="grid grid-cols-7 gap-3">{labels.map((label, index) => <div key={label} className="flex flex-col items-center gap-2"><div className="flex h-36 w-full items-end rounded-t-lg bg-[#f3f4ee]"><span className="w-full rounded-t-lg bg-[#98a66e]" style={{ height: `${Math.max(4, counts[index] / max * 100)}%` }} /></div><span className="text-[10px] sm:text-xs">{label}</span><strong className="text-xs">{counts[index].toLocaleString("fa-IR")}</strong></div>)}</div>;
}
