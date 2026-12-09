import { Link } from "react-router";
import {
  ArrowLeft,
  CalendarDays,
  Sparkles,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-32 right-0 -z-10 size-96 rounded-full bg-[var(--sage)]/30 blur-3xl" />
      <div className="absolute -bottom-32 left-0 -z-10 size-96 rounded-full bg-[var(--blush)]/30 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">

        <div className="text-right">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-brand">
            <Sparkles size={16} />
            مراقبت تخصصی پوست، مو و زیبایی
          </div>

          <h1 className="mt-7 text-4xl font-bold leading-[1.7] text-foreground md:text-5xl">
            زیبایی طبیعی،
            <br />
            از مراقبت آگاهانه آغاز می‌شود.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-9 text-muted-foreground">
            در درمارین، مسیر مراقبت از پوست و مو با شناخت نیازهای
            شما شروع می‌شود؛ از مشاوره و آنالیز پوست تا انتخاب
            خدمات مراقبتی متناسب با شرایطتان.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/booking"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <CalendarDays size={18} />
              رزرو نوبت
            </Link>

            <Link
              to="/services"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-7 text-sm font-semibold transition hover:bg-secondary"
            >
              مشاهده خدمات
              <ArrowLeft size={17} />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted-foreground">
            <span>شناخت نیاز پوست</span>
            <span>مراقبت متناسب</span>
            <span>توجه به جزئیات</span>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border border-border bg-[var(--sage-pale)]">
            <img
              src="/images/hero-skin-care.webp"
              alt="مراقبت تخصصی پوست در درمارین"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <div className="absolute bottom-6 right-6 left-6 rounded-2xl border border-white/50 bg-white/85 p-5 shadow-lg backdrop-blur-md">
            <p className="text-xs tracking-widest text-muted-foreground">
              DERMARIN · SKIN, SCALP & BEAUTY
            </p>

            <h3 className="mt-2 text-lg font-bold text-foreground">
              زمانی برای توجه به خودتان
            </h3>

            <p className="mt-1 text-sm text-muted-foreground">
              تجربه‌ای آرام با تمرکز بر نیازهای واقعی پوست و مو
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}