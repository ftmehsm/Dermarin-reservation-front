import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Empty, PageHeading, Surface } from "@/features/admin/shared/admin-ui";
import { NotificationItem } from "@/features/admin/notifications/components/notification-item";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { adminRepository } from "@/features/admin/admin.repository";

export default function NotificationsPage() {
  const state = useAdminState();
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const items = state.notifications.filter((item) => filter === "all" || !item.isRead).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const unread = state.notifications.filter((item) => !item.isRead).length;
  return <><PageHeading title="اعلان‌ها" description="پیگیری رویدادهای داخلی نوبت و یادآوری‌ها." action={unread > 0 ? <Button variant="outline" onClick={() => adminRepository.markAllNotificationsRead()}>خواندن همه</Button> : undefined} />
    <div className="mb-4 flex gap-2"><button onClick={() => setFilter("all")} className={`rounded-full px-4 py-2 text-sm ${filter === "all" ? "bg-[#394331] text-white" : "bg-[#f0f1eb]"}`}>همه <span className="mr-1 opacity-70">{state.notifications.length.toLocaleString("fa-IR")}</span></button><button onClick={() => setFilter("unread")} className={`rounded-full px-4 py-2 text-sm ${filter === "unread" ? "bg-[#394331] text-white" : "bg-[#f0f1eb]"}`}>خوانده‌نشده <span className="mr-1 opacity-70">{unread.toLocaleString("fa-IR")}</span></button></div>
    <Surface>{items.length ? items.map((item) => <NotificationItem key={item.id} notification={item} onRead={() => adminRepository.markNotificationRead(item.id)} />) : <Empty title={filter === "unread" ? "همه اعلان‌ها خوانده شده‌اند" : "اعلانی ندارید"} description="اعلان‌های نوبت‌های تازه و تغییر وضعیت اینجا جمع می‌شوند." />}</Surface>
  </>;
}

