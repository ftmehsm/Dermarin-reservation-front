import { PageHeading, Surface } from "@/features/admin/shared/admin-ui";
import { ClinicSettingsForm } from "@/features/admin/settings/components/clinic-settings-form";
import { DemoResetPanel } from "@/features/admin/settings/components/demo-reset-panel";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { adminRepository } from "@/mocks/admin.repository";

export default function SettingsPage() {
  const state = useAdminState();
  const reset = () => { if (window.confirm("همه تغییرات داده‌های دمو پاک و نسخه اولیه بازگردانده شود؟")) adminRepository.reset(); };
  return <div className="space-y-6"><PageHeading title="تنظیمات کلینیک" description="اطلاعات و قواعد نمونه را برای جریان دمو تنظیم کنید." /><div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_300px]"><Surface><h3 className="mb-5 text-lg font-semibold">اطلاعات پایه</h3><ClinicSettingsForm settings={state.settings} onSave={(settings) => adminRepository.updateSettings(settings)} /></Surface><DemoResetPanel onReset={reset} /></div></div>;
}
