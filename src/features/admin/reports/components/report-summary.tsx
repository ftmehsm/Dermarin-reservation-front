import { CalendarCheck2, CircleOff, UserPlus, UserRoundX } from "lucide-react";
import { Stat } from "@/components/ui/stat";
import type { AdminMockState, Appointment } from "@/types/admin";

export function ReportSummary({ state, appointments }: { state: AdminMockState; appointments: Appointment[] }) {
  const cancellations = appointments.filter((item) => item.status === "cancelled").length;
  const noShows = appointments.filter((item) => item.status === "no_show").length;
  const denominator = appointments.length || 1;
  const tiles = [
    { label: "نوبت در بازه", value: appointments.length.toLocaleString("fa-IR"), icon: CalendarCheck2 },
    { label: "مشتری ثبت‌شده", value: state.customers.length.toLocaleString("fa-IR"), icon: UserPlus },
    { label: "لغو نوبت", value: `${Math.round(cancellations / denominator * 100).toLocaleString("fa-IR")}٪`, icon: CircleOff },
    { label: "عدم مراجعه", value: `${Math.round(noShows / denominator * 100).toLocaleString("fa-IR")}٪`, icon: UserRoundX },
  ];
  return <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{tiles.map(({ label, value, icon: Icon }) => <div key={label} className="flex items-center gap-3 border-b border-[#e3e5dc] py-3"><span className="flex size-10 items-center justify-center rounded-full bg-[#eef0e7] text-[#64704f]"><Icon size={18} /></span><Stat label={label} value={value} className="flex-1 border-0 bg-transparent p-0" size="sm" /></div>)}</div>;
}
