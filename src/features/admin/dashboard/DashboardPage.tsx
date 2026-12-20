import { useState } from "react";
import { ArrowLeft, Plus } from "lucide-react";
import { Link } from "react-router";
import { AppointmentDialog } from "@/features/admin/appointments/components/appointment-dialog";
import { AttentionQueue } from "@/features/admin/dashboard/components/attention-queue";
import { ClinicPulse } from "@/features/admin/dashboard/components/clinic-pulse";
import { DailyAgenda } from "@/features/admin/dashboard/components/daily-agenda";
import { RecentActivity } from "@/features/admin/dashboard/components/recent-activity";
import { ServiceMix } from "@/features/admin/dashboard/components/service-mix";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { adminRepository } from "@/features/admin/admin.repository";
import type { Appointment, AppointmentStatus } from "@/types/admin";

export default function DashboardPage() {
  const state = useAdminState();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selected, setSelected] = useState<Appointment | null>(null);
  const openAppointment = (appointment: Appointment) => {
    setSelected(appointment);
    setDialogOpen(true);
  };
  const changeStatus = async (id: string, status: AppointmentStatus) => {
    try { await adminRepository.updateAppointmentStatus(id, status); }
    catch (error) { window.alert(error instanceof Error ? error.message : "تغییر وضعیت انجام نشد."); }
  };
  return (
    <div className="mx-auto max-w-[1480px] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">اطلاعات زندهٔ کلینیک</p>
        <Link to="/admin/appointments" className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-white px-4 text-sm font-semibold transition-colors hover:bg-[#f3f4ed]">
          <Plus size={16} /> ثبت نوبت جدید
        </Link>
      </div>
      <ClinicPulse state={state} />
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.75fr)]">
        <DailyAgenda state={state} onEdit={openAppointment} />
        <div className="space-y-5">
          <AttentionQueue
            state={state}
            onApprove={(id) => changeStatus(id, "confirmed")}
          />
          <ServiceMix state={state} />
          <RecentActivity state={state} />
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.75fr)]">
        <section className="flex flex-col justify-between rounded-2xl bg-[#e8ebdf] p-5 sm:p-6">
          <div>
            <p className="text-xs font-medium text-[#687151]">
              برنامه‌ریزی تیم
            </p>
            <h3 className="mt-2 text-xl font-semibold">
              هر متخصص، یک برنامه روشن
            </h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-[#60664f]">
              خدمات قابل ارائه و ظرفیت نوبت‌های پیش‌رو را در یک نگاه مرور کنید.
            </p>
          </div>
          <Link
            to="/admin/specialists"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#465139]"
          >
            مدیریت متخصصان <ArrowLeft size={15} />
          </Link>
        </section>
      </div>
      <AppointmentDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        state={state}
        appointment={selected}
        onSaved={() => {}}
      />
    </div>
  );
}

