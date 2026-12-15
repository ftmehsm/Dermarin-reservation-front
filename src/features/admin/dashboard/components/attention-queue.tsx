import { ArrowLeft, BellRing, CircleCheck, Clock3 } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import type { AdminMockState } from "@/types/admin";

export function AttentionQueue({ state, onApprove }: { state: AdminMockState; onApprove: (id: string) => void }) {
  const waiting = state.appointments.filter((item) => item.status === "pending").slice(0, 3);
  const unread = state.notifications.filter((item) => !item.isRead).length;
  return <aside className="overflow-hidden rounded-2xl border border-[#e6e8df] bg-[#f5f4ed]">
    <div className="flex items-center justify-between px-5 pb-3 pt-5"><div className="flex items-center gap-2"><span className="flex size-8 items-center justify-center rounded-full bg-[#e6e9d8] text-[#596445]"><BellRing size={16} /></span><h3 className="font-semibold">نیازمند رسیدگی</h3></div><span className="rounded-full bg-white px-2 py-1 text-xs">{(waiting.length + unread).toLocaleString("fa-IR")}</span></div>
    {waiting.length ? <div className="divide-y divide-[#e4e4d9]">{waiting.map((item) => {
      const customer = state.customers.find((entry) => entry.id === item.customerId);
      const name = customer ? `${customer.firstName} ${customer.lastName}` : "مشتری حذف‌شده";
      return <div key={item.id} className="px-5 py-3.5"><p className="text-sm font-semibold">تأیید نوبت {name}</p><p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><Clock3 size={13} />{new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(item.startAt))}</p><Button variant="ghost" size="sm" className="mt-2 px-0 text-[#596445]" onClick={() => onApprove(item.id)}><CircleCheck size={15} /> تأیید نوبت</Button></div>;
    })}</div> : <p className="px-5 pb-4 text-sm text-muted-foreground">درخواست معوقی ندارید.</p>}
    <div className="flex items-center justify-between border-t border-[#e4e4d9] px-5 py-3 text-xs"><span className="text-muted-foreground">{unread.toLocaleString("fa-IR")} اعلان خوانده‌نشده</span><Link to="/admin/notifications" className="inline-flex items-center gap-1 font-semibold text-[#596445]">مشاهده <ArrowLeft size={13} /></Link></div>
  </aside>;
}
