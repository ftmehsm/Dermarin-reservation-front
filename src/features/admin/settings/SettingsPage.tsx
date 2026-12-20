import { PageHeading, Surface } from "@/features/admin/shared/admin-ui";
import { ClinicSettingsForm } from "@/features/admin/settings/components/clinic-settings-form";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { adminRepository } from "@/features/admin/admin.repository";

export default function SettingsPage() {
  const state = useAdminState();
  return <div className="space-y-6"><PageHeading title="تنظیمات کلینیک" description="اطلاعات و قواعد رزرو کلینیک را تنظیم کنید." /><Surface><h3 className="mb-5 text-lg font-semibold">اطلاعات پایه و ساعات کار</h3><ClinicSettingsForm settings={state.settings} onSave={(settings) => adminRepository.updateSettings(settings)} /></Surface></div>;
}

