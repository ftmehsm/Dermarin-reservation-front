import { useEffect, useState, type FormEvent } from "react";
import { useLocation } from "react-router";
import { apiRequest } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { PageHeading, Surface } from "@/features/admin/shared/admin-ui";

type Tracking = { status: string; startsAt: string; endsAt: string; serviceName: string; specialistName: string };
const labels: Record<string, string> = { PENDING: "در انتظار تأیید", CONFIRMED: "تأییدشده", CANCELLED: "لغوشده", COMPLETED: "انجام‌شده", NO_SHOW: "عدم مراجعه", EXPIRED: "منقضی‌شده" };
const dateText = (value: string) => new Intl.DateTimeFormat("fa-IR", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Tehran" }).format(new Date(value));

export default function BookingTrackingPage() {
  const location = useLocation();
  const incomingCode = (location.state as { trackingCode?: string } | null)?.trackingCode?.trim() ?? "";
  const [code, setCode] = useState(incomingCode);
  const [booking, setBooking] = useState<Tracking | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    setCode(incomingCode);
    if (!incomingCode) return;
    let active = true;
    setBusy(true); setMessage(""); setBooking(null);
    apiRequest<Tracking>(`/public/bookings/${encodeURIComponent(incomingCode)}`)
      .then((result) => { if (active) setBooking(result); })
      .catch((error) => { if (active) setMessage(error instanceof Error ? error.message : "نوبتی با این کد پیدا نشد."); })
      .finally(() => { if (active) setBusy(false); });
    return () => { active = false; };
  }, [incomingCode, location.key]);
  async function loadBooking() {
    setBooking(await apiRequest<Tracking>(`/public/bookings/${encodeURIComponent(code.trim())}`));
  }
  async function lookup(event: FormEvent) {
    event.preventDefault(); setBusy(true); setMessage(""); setBooking(null);
    try { await loadBooking(); }
    catch (error) { setMessage(error instanceof Error ? error.message : "نوبتی با این کد پیدا نشد."); }
    finally { setBusy(false); }
  }
  async function cancel() {
    if (!window.confirm("درخواست لغو این نوبت ثبت شود؟")) return;
    setBusy(true); setMessage("");
    try { await apiRequest(`/public/bookings/${encodeURIComponent(code.trim())}/cancel`, { method: "POST" }); setMessage("درخواست لغو نوبت ثبت شد."); await loadBooking(); }
    catch (error) { setMessage(error instanceof Error ? error.message : "لغو نوبت انجام نشد."); }
    finally { setBusy(false); }
  }
  return <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6"><PageHeading title="پیگیری نوبت" description="کد پیگیری درج‌شده پس از رزرو را وارد کنید." /><Surface>
    <form onSubmit={lookup} className="flex flex-col gap-4 sm:flex-row sm:items-end"><Field label="کد پیگیری" className="flex-1"><Input dir="ltr" value={code} onChange={(event) => setCode(event.target.value)} required /></Field><Button type="submit" disabled={busy || !code.trim()}>{busy ? "در حال بررسی…" : "جست‌وجوی نوبت"}</Button></form>
    {message && <p role="status" className="mt-4 rounded-lg bg-secondary p-3 text-sm">{message}</p>}
    {booking && <div className="mt-6 rounded-xl border border-border p-5"><p className="font-bold">وضعیت: {labels[booking.status] ?? booking.status}</p><p className="mt-3 text-sm">خدمت: {booking.serviceName}</p><p className="mt-1 text-sm">متخصص: {booking.specialistName}</p><p className="mt-1 text-sm">زمان مراجعه: {dateText(booking.startsAt)}</p>{["PENDING", "CONFIRMED"].includes(booking.status) && <Button variant="outline" className="mt-5" disabled={busy} onClick={cancel}>درخواست لغو نوبت</Button>}</div>}
  </Surface></main>;
}
