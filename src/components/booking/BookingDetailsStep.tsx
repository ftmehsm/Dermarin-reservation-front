
import { Field, Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  name: string;
  phone: string;
  note: string;
  phoneOk: boolean;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string, valid: boolean) => void;
  onNoteChange: (value: string) => void;
};

export function BookingDetailsStep({
  name,
  phone,
  note,
  phoneOk,
  onNameChange,
  onPhoneChange,
  onNoteChange,
}: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold">
          اطلاعات مراجعه‌کننده
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          اطلاعات خود را وارد کنید تا هماهنگی نوبت انجام شود.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="نام و نام خانوادگی" htmlFor="booking-name">
          <Input
            id="booking-name"
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            autoComplete="name"
            placeholder="نام کامل شما"
          />
        </Field>

        <Field
          label="شماره موبایل"
          htmlFor="booking-phone"
          hint="اطلاعات پیگیری نوبت به این شماره ارسال می‌شود."
        >
          <PhoneInput
            id="booking-phone"
            value={phone}
            onChange={(value, valid) => onPhoneChange(value, valid)}
          />
        </Field>

        <Field
          label="توضیحات تکمیلی"
          htmlFor="booking-note"
          className="sm:col-span-2"
          hint="این بخش اختیاری است."
        >
          <Textarea
            id="booking-note"
            rows={4}
            maxLength={300}
            showCount
            value={note}
            onChange={(event) => onNoteChange(event.target.value)}
            placeholder="اگر نکته‌ای درباره شرایط پوست یا خدمت موردنظرتان وجود دارد، اینجا بنویسید."
          />
        </Field>
      </div>
    </div>
  );
}
