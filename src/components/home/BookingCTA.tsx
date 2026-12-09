import { Link } from "react-router";
import {
  CalendarCheck,
  ArrowLeft,
} from "lucide-react";

export default function BookingCTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-primary px-7 py-12 text-primary-foreground md:px-12 md:py-16">

        <div className="absolute -right-20 -top-20 size-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 size-80 rounded-full border border-white/10" />

        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

          <div>
            <p className="text-sm text-primary-foreground/70">
              DERMARIN · SKIN, SCALP & BEAUTY
            </p>

            <h2 className="mt-4 text-2xl font-bold leading-relaxed md:text-3xl">
              برای مراقبت از خودتان وقت بگذارید.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-8 text-primary-foreground/80">
              خدمت موردنظرتان را انتخاب کنید و اولین قدم را
              برای یک مسیر مراقبتی آگاهانه بردارید.
            </p>
          </div>

          <Link
            to="/booking"
            className="inline-flex h-13 shrink-0 items-center gap-3 rounded-full bg-[var(--ivory)] px-7 text-sm font-bold text-[var(--olive)] transition hover:opacity-90"
          >
            <CalendarCheck size={19} />
            رزرو نوبت
            <ArrowLeft size={17} />
          </Link>

        </div>
      </div>
    </section>
  );
}