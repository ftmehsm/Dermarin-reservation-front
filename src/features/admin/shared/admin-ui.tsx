import type { ReactNode } from "react";
import { Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import type { AppointmentStatus } from "@/types/admin";

export const statusLabels: Record<AppointmentStatus, string> = {
  pending: "در انتظار تأیید",
  confirmed: "تأییدشده",
  completed: "انجام‌شده",
  cancelled: "لغوشده",
  no_show: "عدم مراجعه",
};
export const categoryLabels = { skin: "پوست", scalp: "پوست سر و مو", podology: "مراقبت پا" };
export const money = (value: number) => `${new Intl.NumberFormat("fa-IR").format(value)} تومان`;
export const dateText = (date: string, options: Intl.DateTimeFormatOptions = { dateStyle: "medium" }) => new Intl.DateTimeFormat("fa-IR", options).format(new Date(date));
export const customerName = (customer?: { firstName: string; lastName: string }) => customer ? `${customer.firstName} ${customer.lastName}` : "مشتری حذف‌شده";

export function PageHeading({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div><h2 className="text-[1.65rem] font-bold tracking-tight">{title}</h2><p className="mt-1 text-sm text-muted-foreground">{description}</p></div>
    {action}
  </header>;
}

export function DemoNotice({ children = "داده‌های این پنل آزمایشی هستند" }: { children?: ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full bg-[#f3f0e5] px-3 py-1.5 text-xs font-medium text-[#686b4d]"><Activity size={14} />{children}</span>;
}

export function Surface({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-[#e6e8df] bg-white p-5 sm:p-6 ${className}`}>{children}</section>;
}

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  const variant = status === "confirmed" || status === "completed" ? "success" : status === "pending" ? "warning" : status === "cancelled" ? "destructive" : "secondary";
  return <Badge variant={variant} className="rounded-full bg-current/5 px-2.5">{statusLabels[status]}</Badge>;
}

export function Empty({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return <EmptyState title={title} description={description} action={action} />;
}
