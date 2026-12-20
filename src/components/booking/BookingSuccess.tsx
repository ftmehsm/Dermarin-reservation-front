import { Link } from "react-router";
import { useState } from "react";
import { SuccessCheck } from "@/components/animations/success-check";
import { Button } from "@/components/ui/button";

type Props = {
  serviceName: string;
  doctorName: string;
  date: string;
  time: string;
  trackingCode: string;
};

export function BookingSuccess({
  serviceName,
  doctorName,
  date,
  time,
  trackingCode,
}: Props) {
  const [copyStatus, setCopyStatus] = useState("");
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(trackingCode);
      setCopyStatus("کد پیگیری کپی شد.");
    } catch {
      setCopyStatus("کپی انجام نشد. کد را انتخاب و دستی کپی کنید.");
    }
  }
  return (
    <section
      className="mx-auto max-w-xl px-4 py-20 text-center"
      role="status"
      aria-live="polite"
    >
      <SuccessCheck className="mx-auto" />

      <h1 className="mt-7 text-2xl font-black sm:text-3xl">
        درخواست نوبت شما ثبت شد
      </h1>

      <p className="mt-4 leading-8 text-muted-foreground">
        درخواست شما برای خدمت {serviceName} با {doctorName} در تاریخ{" "}
        {date} و ساعت {time} ثبت شده است.
      </p>

      <div className="mx-auto mt-7 max-w-sm rounded-2xl border border-dashed border-border p-5">
        <p className="text-sm text-muted-foreground">
          کد پیگیری
        </p>

        <p
          dir="ltr"
          className="mt-2 font-mono text-sm font-bold tracking-wider overflow-hidden"
        >
          {trackingCode}
        </p>
        <Button type="button" variant="outline" className="mt-3" onClick={copyCode}>کپی کد پیگیری</Button>
        {copyStatus && <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">{copyStatus}</p>}
      </div>

      <p className="mt-5 text-xs leading-6 text-muted-foreground">
        ثبت درخواست به معنی تأیید نهایی زمان مراجعه نیست؛ تأیید نوبت از طریق تماس یا پیامک اطلاع‌رسانی می‌شود.
      </p>

      <Button asChild variant="outline" className="mt-6 rounded-full px-7">
        <Link to="/booking/track" state={{ trackingCode }}>پیگیری یا لغو نوبت</Link>
      </Button>

      <Button asChild className="mt-4 rounded-full px-7">
        <Link to="/">بازگشت به صفحه اصلی</Link>
      </Button>
    </section>
  );
}
