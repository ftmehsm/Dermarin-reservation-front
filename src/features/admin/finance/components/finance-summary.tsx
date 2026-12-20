import { CreditCard, CircleDollarSign, Wallet } from "lucide-react";
import type { AdminState } from "@/types/admin";
import { money } from "@/features/admin/shared/admin-ui";

export function FinanceSummary({ state }: { state: AdminState }) {
  const paid = state.payments.reduce((sum, item) => sum + item.paidAmount, 0);
  const total = state.appointments.reduce((sum, item) => sum + (item.price ?? 0), 0);
  const outstanding = Math.max(0, total - paid);
  return <div className="grid gap-3 md:grid-cols-3"><div className="flex items-center justify-between border-b border-[#e4e6dc] py-3"><div><p className="text-xs text-muted-foreground">ارزش تعرفه نوبت‌ها</p><strong className="mt-1 block">{money(total)}</strong></div><CircleDollarSign className="text-[#758252]" /></div><div className="flex items-center justify-between border-b border-[#e4e6dc] py-3"><div><p className="text-xs text-muted-foreground">پرداخت ثبت‌شده</p><strong className="mt-1 block">{money(paid)}</strong></div><CreditCard className="text-[#758252]" /></div><div className="flex items-center justify-between border-b border-[#e4e6dc] py-3"><div><p className="text-xs text-muted-foreground">مانده تعرفه</p><strong className="mt-1 block">{money(outstanding)}</strong></div><Wallet className="text-[#758252]" /></div></div>;
}


