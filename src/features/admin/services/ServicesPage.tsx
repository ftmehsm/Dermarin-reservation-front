import { useMemo, useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ServiceDialog } from "@/features/admin/services/components/service-dialog";
import { categoryLabels, Empty, PageHeading, Surface, money } from "@/features/admin/shared/admin-ui";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { adminRepository } from "@/mocks/admin.repository";
import type { AdminService } from "@/types/admin";

export default function ServicesPage() {
  const state = useAdminState();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<AdminService | null>(null);
  const services = useMemo(() => [...state.services].sort((a, b) => a.name.localeCompare(b.name)), [state.services]);
  const edit = (service: AdminService) => { setSelected(service); setOpen(true); };
  const remove = (service: AdminService) => { if (window.confirm(`«${service.name}» حذف شود؟`)) { try { adminRepository.deleteService(service.id); } catch (reason) { window.alert(reason instanceof Error ? reason.message : "حذف انجام نشد."); } } };
  return <>
    <PageHeading title="خدمات" description="مدت، تعرفه و متخصصان ارائه‌دهنده را مدیریت کنید." action={<Button variant="brand" onClick={() => { setSelected(null); setOpen(true); }}><Plus /> خدمت جدید</Button>} />
    <div className="mb-4 grid gap-3 sm:grid-cols-3">{[["همه خدمات", services.length], ["فعال", services.filter((item) => item.isActive).length], ["رزرو آنلاین", services.filter((item) => item.onlineBookingEnabled).length]].map(([label, count]) => <div key={String(label)} className="flex items-center justify-between border-b border-[#e4e6dc] py-3"><span className="text-sm text-muted-foreground">{label}</span><strong className="text-lg">{count}</strong></div>)}</div>
    <Surface>{services.length ? <Table><TableHeader><TableRow><TableHead>خدمت</TableHead><TableHead>دسته</TableHead><TableHead>مدت</TableHead><TableHead>تعرفه دمو</TableHead><TableHead>ارائه‌دهندگان</TableHead><TableHead>وضعیت</TableHead><TableHead>ویرایش</TableHead></TableRow></TableHeader><TableBody>{services.map((service) => <TableRow key={service.id}><TableCell><div className="flex items-center gap-2 font-medium"><Sparkles size={16} className="text-primary" />{service.name}</div></TableCell><TableCell>{categoryLabels[service.category]}</TableCell><TableCell>{service.durationMinutes.toLocaleString("fa-IR")} دقیقه</TableCell><TableCell>{service.price ? money(service.price) : "پس از مشاوره"}</TableCell><TableCell>{service.specialistIds.length.toLocaleString("fa-IR")}</TableCell><TableCell><Badge variant={service.isActive ? "success" : "secondary"}>{service.isActive ? "فعال" : "غیرفعال"}</Badge></TableCell><TableCell><div className="flex gap-1"><Button variant="outline" size="sm" onClick={() => edit(service)}>ویرایش</Button><Button variant="ghost" size="sm" className="text-destructive" onClick={() => remove(service)}>حذف</Button></div></TableCell></TableRow>)}</TableBody></Table> : <Empty title="هنوز خدمتی ثبت نشده" description="با تعریف خدمات، نوبت‌دهی دمو را آماده کنید." action={<Button onClick={() => setOpen(true)}>ثبت اولین خدمت</Button>} />}</Surface>
    <ServiceDialog open={open} onOpenChange={setOpen} state={state} service={selected} />
  </>;
}
