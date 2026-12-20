import { Bell, CalendarDays, Check } from "lucide-react";
import { IconAction } from "@/components/ui/icon-action";
import type { AdminNotification } from "@/types/admin";
import { dateText } from "@/features/admin/shared/admin-ui";

export function NotificationItem({ notification, onRead }: { notification: AdminNotification; onRead: () => void }) {
  const Icon = notification.type === "appointment" ? CalendarDays : Bell;
  return <article className={`flex gap-4 border-b border-[#e7e8e0] py-5 first:pt-1 last:border-0 ${notification.isRead ? "opacity-70" : ""}`}><span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${notification.isRead ? "bg-[#f0f1eb] text-[#79816b]" : "bg-[#e6eadb] text-[#596445]"}`}><Icon size={18} /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{notification.title}</h3>{!notification.isRead && <span className="size-1.5 rounded-full bg-[#9a6d4d]" aria-label="خوانده‌نشده" />}</div><p className="mt-1 text-sm leading-6 text-muted-foreground">{notification.description || ""}</p><p className="mt-2 text-xs text-muted-foreground">{dateText(notification.createdAt, { dateStyle: "medium", timeStyle: "short" })}</p></div>{!notification.isRead && <IconAction icon={Check} label="علامت‌گذاری به عنوان خوانده‌شده" onClick={onRead} />}</article>;
}
