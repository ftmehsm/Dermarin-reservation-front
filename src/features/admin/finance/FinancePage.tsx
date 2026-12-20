import { Wallet } from "lucide-react";
import { IconAction } from "@/components/ui/icon-action";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FinanceSummary } from "@/features/admin/finance/components/finance-summary";
import { Empty, PageHeading, Surface, customerName, money } from "@/features/admin/shared/admin-ui";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { adminRepository } from "@/features/admin/admin.repository";

export default function FinancePage() {
  const state = useAdminState();
  const appointments = state.appointments.filter((item) => (item.price ?? 0) > 0);
  const register = async (appointmentId: string, balance: number) => {
    const raw = window.prompt(`مبلغ پرداخت ثبت‌شده را وارد کنید. مانده: ${balance.toLocaleString("fa-IR")} تومان`, String(balance));
    if (raw === null) return;
    const amount = Number(raw.replace(/[^\d]/g, ""));
    if (!Number.isSafeInteger(amount) || amount <= 0) { window.alert("مبلغ باید بیشتر از صفر باشد."); return; }
    try { await adminRepository.recordPayment(appointmentId, amount, "ثبت دستی"); } catch (reason) { window.alert(reason instanceof Error ? reason.message : "ثبت پرداخت انجام نشد."); }
  };
  return <div className="space-y-6"><PageHeading title="مالی و پرداخت‌ها" description="وضعیت پرداخت نوبت‌ها را مرور کنید." /><FinanceSummary state={state} />
    <Surface><div className="mb-4"><h3 className="font-semibold">وضعیت پرداخت نوبت‌ها</h3><p className="mt-1 text-xs text-muted-foreground">مبالغ این صفحه دستی ثبت می‌شوند و پرداخت آنلاین بانکی انجام نمی‌شود.</p></div>{appointments.length ? <Table><TableHeader><TableRow><TableHead>مشتری</TableHead><TableHead>خدمت</TableHead><TableHead>مبلغ کل</TableHead><TableHead>پرداخت‌شده</TableHead><TableHead>مانده</TableHead><TableHead>وضعیت</TableHead><TableHead>عملیات</TableHead></TableRow></TableHeader><TableBody>{appointments.map((appointment) => { const total = appointment.price ?? 0; const paid = state.payments.filter((item) => item.appointmentId === appointment.id).reduce((sum, item) => sum + item.paidAmount, 0); const remaining = Math.max(0, total - paid); return <TableRow key={appointment.id}><TableCell>{customerName(state.customers.find((item) => item.id === appointment.customerId))}</TableCell><TableCell>{state.services.find((item) => item.id === appointment.serviceId)?.name}</TableCell><TableCell>{money(total)}</TableCell><TableCell>{money(paid)}</TableCell><TableCell>{money(remaining)}</TableCell><TableCell>{remaining === 0 ? "تسویه‌شده" : paid ? "بخشی پرداخت شده" : "پرداخت‌نشده"}</TableCell><TableCell>{remaining > 0 && <IconAction icon={Wallet} label="ثبت پرداخت" onClick={() => register(appointment.id, remaining)} />}</TableCell></TableRow>; })}</TableBody></Table> : <Empty title="پرداختی برای نمایش نیست" description="برای نوبت‌های دارای تعرفه، وضعیت پرداخت در این فهرست ظاهر می‌شود." />}</Surface>
  </div>;
}


