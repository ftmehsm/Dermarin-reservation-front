import { Pencil, Archive } from "lucide-react";
import { IconAction } from "@/components/ui/icon-action";
import { useState } from "react";
import { Plus, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SpecialistDialog } from "@/features/admin/specialists/components/specialist-dialog";
import { Empty, PageHeading, Surface } from "@/features/admin/shared/admin-ui";
import { useAdminState } from "@/features/admin/shared/use-admin-state";
import { adminRepository } from "@/features/admin/admin.repository";
import type { AdminSpecialist } from "@/types/admin";

export default function SpecialistsPage() {
  const state = useAdminState();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<AdminSpecialist | null>(null);
  const edit = (specialist: AdminSpecialist) => { setSelected(specialist); setOpen(true); };
  const add = () => { setSelected(null); setOpen(true); };
  const remove = async (specialist: AdminSpecialist) => { if (window.confirm(`${specialist.name} غیرفعال شود؟`)) { try { await adminRepository.deleteSpecialist(specialist.id); } catch (reason) { window.alert(reason instanceof Error ? reason.message : "غیرفعال‌سازی انجام نشد."); } } };
  return <>
    <PageHeading title="متخصصان و پرسنل" description="تیم، وضعیت فعالیت و خدمات قابل ارائه را مدیریت کنید." action={<Button variant="brand" onClick={add}><Plus /> متخصص جدید</Button>} />
    <Surface>{state.specialists.length ? <Table><TableHeader><TableRow><TableHead>عضو تیم</TableHead><TableHead>عنوان</TableHead><TableHead>خدمات</TableHead><TableHead>نوبت‌های آینده</TableHead><TableHead>وضعیت</TableHead><TableHead>مدیریت</TableHead></TableRow></TableHeader><TableBody>{state.specialists.map((specialist) => <TableRow key={specialist.id}><TableCell><div className="flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-[#edf0e3] text-primary"><UserRound size={17} /></span><span className="font-medium">{specialist.name}</span></div></TableCell><TableCell>{specialist.role}</TableCell><TableCell>{specialist.serviceIds.map((id) => state.services.find((item) => item.id === id)?.name).filter(Boolean).join("، ") || "—"}</TableCell><TableCell>{state.appointments.filter((item) => item.specialistId === specialist.id && new Date(item.startAt) >= new Date() && !["cancelled", "no_show"].includes(item.status)).length.toLocaleString("fa-IR")}</TableCell><TableCell><Badge variant={specialist.isActive ? "success" : "secondary"}>{specialist.isActive ? "فعال" : "غیرفعال"}</Badge></TableCell><TableCell><div className="flex gap-1"><IconAction icon={Pencil} label="ویرایش" onClick={() => edit(specialist)} /><IconAction icon={Archive} label="غیرفعال‌سازی" className="text-destructive" onClick={() => remove(specialist)} /></div></TableCell></TableRow>)}</TableBody></Table> : <Empty title="تیمی ثبت نشده" description="یک متخصص اضافه کنید تا برای خدمات قابل انتخاب باشد." action={<Button onClick={add}>افزودن متخصص</Button>} />}</Surface>
    <SpecialistDialog open={open} onOpenChange={setOpen} state={state} specialist={selected} />
  </>;
}


