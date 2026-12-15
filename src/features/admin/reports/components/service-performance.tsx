import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { AdminMockState, Appointment } from "@/types/admin";
import { Empty, money } from "@/features/admin/shared/admin-ui";

export function ServicePerformance({ state, appointments }: { state: AdminMockState; appointments: Appointment[] }) {
  if (!state.services.length) return <Empty title="گزارش خدمات آماده نیست" description="ابتدا خدمات را در پنل تعریف کنید." />;
  return <Table><TableHeader><TableRow><TableHead>خدمت</TableHead><TableHead>نوبت‌ها</TableHead><TableHead>انجام‌شده</TableHead><TableHead>درآمد پرداخت‌شده دمو</TableHead></TableRow></TableHeader><TableBody>{state.services.map((service) => { const matches = appointments.filter((item) => item.serviceId === service.id); const paid = state.payments.filter((payment) => matches.some((item) => item.id === payment.appointmentId)).reduce((sum, payment) => sum + payment.paidAmount, 0); return <TableRow key={service.id}><TableCell className="font-medium">{service.name}</TableCell><TableCell>{matches.length.toLocaleString("fa-IR")}</TableCell><TableCell>{matches.filter((item) => item.status === "completed").length.toLocaleString("fa-IR")}</TableCell><TableCell>{paid ? money(paid) : "—"}</TableCell></TableRow>; })}</TableBody></Table>;
}
