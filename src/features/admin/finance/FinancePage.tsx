import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FinanceSummary } from "@/features/admin/finance/components/finance-summary";
import { Empty, PageHeading, Surface, customerName, money } from "@/features/admin/shared/admin-ui";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { adminRepository } from "@/mocks/admin.repository";

export default function FinancePage() {
  const state = useAdminState();
  const appointments = state.appointments.filter((item) => (item.price ?? 0) > 0);
  const register = (appointmentId: string, balance: number) => {
    const raw = window.prompt(`مبلغ پرداخت دمو را وارد کنید. مانده: ${balance.toLocaleString("fa-IR")} تومان`, String(balance));
    if (raw === null) return;
    const amount = Number(raw.replace(/[^\d]/g, ""));
    try { adminRepository.recordPayment(appointmentId, amount, "ثبت دستی دمو"); } catch (reason) { window.alert(reason instanceof Error ? reason.message : "ثبت پرداخت انجام نشد."); }
  };
  return <div className="space-y-6"><PageHeading title="مالی و پرداخت‌ها" description="وضعیت پرداخت نوبت‌های نمونه را مرور کنید." /><FinanceSummary state={state} />
    <Surface><div className="mb-4"><h3 className="font-semibold">سوابق پرداخت آزمایشی</h3><p className="mt-1 text-xs text-muted-foreground">ثبت پرداخت فقط برای دمو است؛ هیچ تراکنش بانکی انجام نمی‌شود.</p></div>{appointments.length ? <Table><TableHeader><TableRow><TableHead>مشتری</TableHead><TableHead>خدمت</TableHead><TableHead>مبلغ کل</TableHead><TableHead>پرداخت‌شده</TableHead><TableHead>مانده</TableHead><TableHead>وضعیت</TableHead><TableHead>عملیات</TableHead></TableRow></TableHeader><TableBody>{appointments.map((appointment) => { const payment = state.payments.find((item) => item.appointmentId === appointment.id); const total = appointment.price ?? 0; const paid = payment?.paidAmount ?? 0; const remaining = Math.max(0, total - paid); return <TableRow key={appointment.id}><TableCell>{customerName(state.customers.find((item) => item.id === appointment.customerId))}</TableCell><TableCell>{state.services.find((item) => item.id === appointment.serviceId)?.name}</TableCell><TableCell>{money(total)}</TableCell><TableCell>{money(paid)}</TableCell><TableCell>{money(remaining)}</TableCell><TableCell>{remaining === 0 ? "تسویه دمو" : paid ? "بخشی پرداخت شده" : "پرداخت‌نشده"}</TableCell><TableCell>{remaining > 0 && <Button size="sm" variant="outline" onClick={() => register(appointment.id, remaining)}>ثبت پرداخت دمو</Button>}</TableCell></TableRow>; })}</TableBody></Table> : <Empty title="پرداختی برای نمایش نیست" description="برای نوبت‌های دارای تعرفه، وضعیت پرداخت در این فهرست ظاهر می‌شود." />}</Surface>
  </div>;
}
