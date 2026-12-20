import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Empty, money } from "@/features/admin/shared/admin-ui";

export type ServiceReportRow = { id: string; name: string; appointment_count: number; completed_count: number; paid_toman: number };

export function ServicePerformance({ rows }: { rows: ServiceReportRow[] }) {
  if (!rows.length) return <Empty title="گزارش خدمات آماده نیست" description="ابتدا خدمات را در پنل تعریف کنید." />;
  return <Table><TableHeader><TableRow><TableHead>خدمت</TableHead><TableHead>نوبت‌ها</TableHead><TableHead>انجام‌شده</TableHead><TableHead>پرداخت ثبت‌شده</TableHead></TableRow></TableHeader><TableBody>{rows.map((row) => <TableRow key={row.id}><TableCell className="font-medium">{row.name}</TableCell><TableCell>{Number(row.appointment_count).toLocaleString("fa-IR")}</TableCell><TableCell>{Number(row.completed_count).toLocaleString("fa-IR")}</TableCell><TableCell>{money(Number(row.paid_toman))}</TableCell></TableRow>)}</TableBody></Table>;
}


