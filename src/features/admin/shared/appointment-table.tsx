import { Check, CheckCheck, UserX, X, Pencil } from "lucide-react";
import { IconAction } from "@/components/ui/icon-action";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { AdminState, Appointment, AppointmentStatus } from "@/types/admin";
import { customerName, dateText, StatusBadge } from "./admin-ui";

export function AppointmentTable({ state, appointments, onStatus, onEdit }: {
  state: AdminState;
  appointments: Appointment[];
  onStatus: (appointment: Appointment, status: AppointmentStatus) => void;
  onEdit?: (appointment: Appointment) => void;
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
          {appointment.status === "pending" && <IconAction icon={Check} label="تأیید" onClick={() => onStatus(appointment, "confirmed")} />}
          {appointment.status === "confirmed" && <><IconAction icon={CheckCheck} label="انجام شد" onClick={() => onStatus(appointment, "completed")} /><IconAction icon={UserX} label="عدم مراجعه" onClick={() => onStatus(appointment, "no_show")} /></>}
          {["pending", "confirmed"].includes(appointment.status) && <IconAction icon={X} label="لغو" onClick={() => onStatus(appointment, "cancelled")} />}
          {onEdit && ["pending", "confirmed"].includes(appointment.status) && <IconAction icon={Pencil} label="ویرایش" onClick={() => onEdit(appointment)} />}
        </div></TableCell>
      </TableRow>;
    })}</TableBody>
  </Table>;
}



