import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, Input } from "@/components/ui/input";
import { adminRepository } from "@/features/admin/admin.repository";
import type { Customer } from "@/types/admin";

export function CustomerDialog({ open, onOpenChange, customer }: { open: boolean; onOpenChange: (open: boolean) => void; customer: Customer | null }) {
  const [values, setValues] = useState({ firstName: "", lastName: "", phone: "", email: "", notes: "" });
  const [error, setError] = useState("");
  useEffect(() => {
    setError("");
    setValues(customer ? { firstName: customer.firstName, lastName: customer.lastName, phone: customer.phone, email: customer.email ?? "", notes: customer.notes ?? "" } : { firstName: "", lastName: "", phone: "", email: "", notes: "" });
  }, [customer, open]);
  const save = async (event: FormEvent) => {
    event.preventDefault(); setError("");
    try {
      const input = { ...values, firstName: values.firstName.trim(), lastName: values.lastName.trim(), phone: values.phone.trim() };
      if (!input.firstName || !input.lastName || !input.phone) throw new Error("نام، نام خانوادگی و موبایل الزامی است.");
      if (customer) await adminRepository.updateCustomer(customer.id, input);
      else await adminRepository.createCustomer(input);
      onOpenChange(false);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "ذخیره پرونده انجام نشد."); }
  };
  return <Dialog open={open} onOpenChange={onOpenChange} title={customer ? "ویرایش پرونده" : "افزودن مشتری"} description="اطلاعات پرونده در سامانه کلینیک ذخیره می‌شود." className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
    <form className="space-y-4" onSubmit={save}>
      <div className="grid gap-3 sm:grid-cols-2"><Field label="نام"><Input required value={values.firstName} onChange={(event) => setValues({ ...values, firstName: event.target.value })} /></Field><Field label="نام خانوادگی"><Input required value={values.lastName} onChange={(event) => setValues({ ...values, lastName: event.target.value })} /></Field></div>
      <Field label="موبایل"><Input required dir="ltr" value={values.phone} onChange={(event) => setValues({ ...values, phone: event.target.value })} /></Field>
      <Field label="ایمیل"><Input type="email" dir="ltr" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} /></Field>
      <Field label="یادداشت پرونده"><textarea className="min-h-24 rounded-xl border border-input p-3" value={values.notes} onChange={(event) => setValues({ ...values, notes: event.target.value })} /></Field>
      {error && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
      <div className="flex justify-end gap-2"><Button variant="outline" type="button" onClick={() => onOpenChange(false)}>انصراف</Button><Button variant="brand" type="submit">ذخیره پرونده</Button></div>
    </form>
  </Dialog>;
}


