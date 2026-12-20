import { useEffect, useState } from "react";
import { ArrowLeft, CircleCheck, CircleX, Plus } from "lucide-react";
import { Link } from "react-router";
import type { AdminState, AppointmentStatus } from "@/types/admin";
import { customerName } from "@/features/admin/shared/admin-ui";
import { apiRequest } from "@/lib/api";

type AuditEvent = {
  action: string;
  actor: string;
  entity_type: string;
  created_at: string;
};
type AppointmentActivity = { appointment_id: string; to_status: string; created_at: string };
const actionLabels: Record<string, string> = {
  CUSTOMER_CREATE: "پرونده مشتری ساخته شد",
  CUSTOMER_UPDATE: "پرونده مشتری ویرایش شد",
  CUSTOMER_ARCHIVE: "پرونده مشتری بایگانی شد",
  SERVICE_CREATE: "خدمت ساخته شد",
  APPOINTMENT_STATUS: "وضعیت نوبت تغییر کرد",
};

export function RecentActivity({ state }: { state: AdminState }) {
  const [audit, setAudit] = useState<AuditEvent[]>([]);
  const [activity, setActivity] = useState<AppointmentActivity[]>([]);
  useEffect(() => {
    let active = true;
    apiRequest<AuditEvent[]>("/admin/audit-events")
      .then((rows) => {
        if (active) setAudit(rows.slice(0, 4));
      })
      .catch(() => undefined);
    apiRequest<AppointmentActivity[]>("/admin/appointment-activity")
      .then((rows) => { if (active) setActivity(rows.slice(0, 4)); })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);
  const rows = activity.flatMap((item) => {
    const appointment = state.appointments.find((entry) => entry.id === item.appointment_id);
    return appointment ? [{ appointment, event: {
      status: item.to_status.toLowerCase() as AppointmentStatus,
      changedAt: item.created_at,
    } }] : [];
  });
  return (
    <section className="rounded-2xl border border-[#e6e8df] bg-white p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">تازه‌های کلینیک</h3>
        <Link
          to="/admin/appointments"
          className="text-xs font-semibold text-[#596445]"
        >
          سوابق <ArrowLeft className="inline size-3.5" />
        </Link>
      </div>
      {audit.length ? (
        <ul className="space-y-4">
          {audit.map((event, index) => (
            <li
              key={`${event.action}-${event.created_at}-${index}`}
              className="flex items-start gap-3"
            >
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f2f3ed] text-[#697452]">
                <Plus size={14} />
              </span>
              <div className="min-w-0">
                <p className="text-sm leading-6">
                  {actionLabels[event.action] ?? event.action} · {event.actor}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Intl.DateTimeFormat("fa-IR", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(event.created_at))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : rows.length ? (
        <ul className="space-y-4">
          {rows.map(({ appointment, event }, index) => {
            const Icon =
              event.status === "completed" || event.status === "confirmed"
                ? CircleCheck
                : event.status === "cancelled"
                  ? CircleX
                  : Plus;
            return (
              <li
                key={`${appointment.id}-${index}`}
                className="flex items-start gap-3"
              >
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#f2f3ed] text-[#697452]">
                  <Icon size={14} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm leading-6">
                    {customerName(
                      state.customers.find(
                        (item) => item.id === appointment.customerId,
                      ),
                    )}{" "}
                    ·{" "}
                    {event.status === "pending"
                      ? "نوبت ثبت کرد"
                      : event.status === "confirmed"
                        ? "نوبت تأیید شد"
                        : event.status === "completed"
                          ? "مراجعه تکمیل شد"
                          : event.status === "cancelled"
                            ? "نوبت لغو شد"
                            : "عدم مراجعه ثبت شد"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Intl.DateTimeFormat("fa-IR", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    }).format(new Date(event.changedAt))}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          فعالیتی برای نمایش نیست.
        </p>
      )}
    </section>
  );
}
