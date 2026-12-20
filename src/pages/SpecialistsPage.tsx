import { ArrowLeft, Users } from "lucide-react";
import { Link } from "react-router";

import { usePublicCatalog } from "@/lib/public-catalog";
import { SpecialistCard } from "@/components/specialists/SpecialistCard";
import { SpecialistsIntro } from "@/components/specialists/SpecialistsIntro";

export function SpecialistsPage() {
  const { specialists, loading, error } = usePublicCatalog();
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-secondary/30">
        <div className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-brand/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <span className="text-sm font-bold tracking-wide text-brand">
            DERMARIN · OUR TEAM
          </span>

          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.5] sm:text-5xl">
            همراهان شما در مسیر
            <span className="text-brand"> مراقبت از پوست</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
            آشنایی با تیم درمارین؛ مجموعه‌ای از متخصصان و کارشناسان حوزه
            پوست و مو که با رویکردی آگاهانه، برای ارائه تجربه‌ای دقیق‌تر
            از مراقبت تلاش می‌کنند.
          </p>

          <Link
            to="/booking"
            className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-brand px-6 text-sm font-bold text-brand-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            رزرو نوبت
            <ArrowLeft className="size-4" />
          </Link>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-sm font-bold text-brand">
              MEET OUR TEAM
            </span>

            <h2 className="mt-3 text-2xl font-black sm:text-3xl">
              تیم تخصصی درمارین
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
              آشنایی با افرادی که در مسیر مراقبت و رسیدگی به پوست و موی شما
              همراهتان هستند.
            </p>
          </div>

          <span className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm text-muted-foreground">
            <Users className="size-4" />
            {specialists.length} عضو تیم
          </span>
        </div>

        {loading ? <p className="text-sm text-muted-foreground">در حال دریافت متخصصان…</p> : error ? <p role="alert" className="text-sm text-destructive">{error}</p> : specialists.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specialists.map((specialist) => (
              <SpecialistCard
                key={specialist.id}
                specialist={specialist}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] border border-dashed border-border bg-secondary/20 px-6 py-14 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand/10 text-brand">
              <Users className="size-6" />
            </div>

            <h3 className="mt-5 text-lg font-bold">
              معرفی اعضای تیم در حال تکمیل است
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
              اطلاعات تخصصی و معرفی اعضای تیم درمارین پس از تکمیل در این
              بخش قرار می‌گیرد.
            </p>
          </div>
        )}
      </section>

      <SpecialistsIntro />

      {/* Booking CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -left-20 -top-24 size-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="text-sm font-semibold text-primary-foreground/70">
                YOUR SKINCARE JOURNEY
              </span>

              <h2 className="mt-4 max-w-xl text-2xl font-black leading-relaxed sm:text-3xl">
                اولین قدم برای مراقبت بهتر از پوستت را بردار.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-primary-foreground/75">
                با انتخاب خدمت موردنظر، مسیر مراقبت خود را در درمارین آغاز کنید.
              </p>
            </div>

            <Link
              to="/booking"
              className="inline-flex h-12 shrink-0 items-center gap-3 rounded-full bg-background px-6 text-sm font-bold text-foreground transition-transform hover:-translate-y-1"
            >
              شروع رزرو نوبت
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
