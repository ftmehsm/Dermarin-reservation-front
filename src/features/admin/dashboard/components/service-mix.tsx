import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import type { AdminMockState } from "@/types/admin";

const tones = ["bg-[#98a66e]", "bg-[#c89c83]", "bg-[#879185]", "bg-[#c7b790]"];
export function ServiceMix({ state }: { state: AdminMockState }) {
  const counts = state.services
    .map((service) => ({
      service,
      count: state.appointments.filter((item) => item.serviceId === service.id)
        .length,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 4);
  const max = Math.max(1, ...counts.map((item) => item.count));
  return (
    <section className="rounded-2xl border border-[#e6e8df] bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-semibold">ترکیب خدمات</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            بر پایه نوبت‌های ثبت‌شده
          </p>
        </div>
        <Link
          to="/admin/services"
          aria-label="مدیریت خدمات"
          className="flex size-8 items-center justify-center rounded-full bg-[#f3f4ed] text-[#596445]"
        >
          <ArrowLeft size={15} />
        </Link>
      </div>
      {counts.length ? (
        <div className="space-y-4">
          {counts.map(({ service, count }, index) => (
            <div key={service.id}>
              <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                <span className="truncate">{service.name}</span>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {count.toLocaleString("fa-IR")} نوبت
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[#f0f1eb]">
                <span
                  className={`block h-full rounded-full ${tones[index % tones.length]}`}
                  style={{ width: `${Math.max(4, (count / max) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          با ثبت نوبت، پرتقاضاترین خدمات اینجا دیده می‌شوند.
        </p>
      )}
    </section>
  );
}
