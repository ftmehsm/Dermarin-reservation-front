import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { AdminMockState, Appointment, AppointmentStatus } from "@/types/admin";
import { customerName, dateText, StatusBadge } from "./admin-ui";

export function AppointmentTable({ state, appointments, onStatus, onEdit, onDelete }: {
  state: AdminMockState;
  appointments: Appointment[];
  onStatus: (appointment: Appointment, status: AppointmentStatus) => void;
  onEdit?: (appointment: Appointment) => void;
  onDelete?: (appointment: Appointment) => void;
}) {
  return <Table>
    <TableHeader><TableRow><TableHead>مشتری</TableHead><TableHead>خدمت</TableHead><TableHead>متخصص</TableHead><TableHead>زمان</TableHead><TableHead>وضعیت</TableHead><TableHead>عملیات</TableHead></TableRow></TableHeader>
    <TableBody>{appointments.map((appointment) => {
      const customer = state.customers.find((item) => item.id === appointment.customerId);
      const service = state.services.find((item) => item.id === appointment.serviceId);
      const specialist = state.specialists.find((item) => item.id === appointment.specialistId);
      return <TableRow key={appointment.id}>
        <TableCell className="font-medium">{customerName(customer)}</TableCell>
        <TableCell>{service?.name ?? "—"}</TableCell>
        <TableCell>{specialist?.name ?? "—"}</TableCell>
        <TableCell className="whitespace-nowrap">{dateText(appointment.startAt, { dateStyle: "medium", timeStyle: "short" })}</TableCell>
        <TableCell><StatusBadge status={appointment.status} /></TableCell>
        <TableCell><div className="flex flex-wrap gap-1">
          {appointment.status === "pending" && <Button size="sm" variant="ghost" onClick={() => onStatus(appointment, "confirmed")}>تأیید</Button>}
          {appointment.status === "confirmed" && <><Button size="sm" variant="ghost" onClick={() => onStatus(appointment, "completed")}>انجام شد</Button><Button size="sm" variant="ghost" onClick={() => onStatus(appointment, "no_show")}>عدم مراجعه</Button></>}
          {!["cancelled", "completed", "no_show"].includes(appointment.status) && <Button size="sm" variant="ghost" onClick={() => onStatus(appointment, "cancelled")}>لغو</Button>}
          {onEdit && <Button size="sm" variant="outline" onClick={() => onEdit(appointment)}>ویرایش</Button>}
          {onDelete && <Button size="sm" variant="ghost" className="text-destructive" onClick={() => onDelete(appointment)}>حذف</Button>}
        </div></TableCell>
      </TableRow>;
    })}</TableBody>
  </Table>;
}
