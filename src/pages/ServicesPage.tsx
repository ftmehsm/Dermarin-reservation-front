import { Sparkles } from "lucide-react";

import { Reveal } from "@/components/animations/reveal";

import { usePublicServices } from "@/lib/public-catalog";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServicesInfo } from "@/components/services/ServicesInfo";

export function ServicesPage() {
  const { services, loading, error } = usePublicServices();
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-secondary/30">
        <div className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 size-96 rounded-full bg-primary/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/70 px-4 py-2 text-xs font-medium text-primary">
              <Sparkles className="size-4" />
              مراقبت تخصصی پوست و مو
            </div>

            <h1 className="text-3xl font-black leading-relaxed tracking-tight sm:text-5xl">
              خدمات درمارین؛
              <span className="block text-primary">
                برای مراقبت آگاهانه از پوست و مو
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
              از پاکسازی و آبرسانی تا مراقبت پوست و مو؛ خدمات درمارین با توجه به
              نیازهای متفاوت هر فرد طراحی شده‌اند تا مسیر مراقبت از پوستتان را
              آگاهانه‌تر آغاز کنید.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold text-primary">خدمات ما</p>

            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
              راهکارهای مراقبت از پوست و مو
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-muted-foreground">
            هر خدمت با توجه به نوع و شرایط پوست انتخاب می‌شود.
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {loading ? <li className="text-sm text-muted-foreground">در حال دریافت خدمات…</li> : error ? <li role="alert" className="text-sm text-destructive">{error}</li> : services.map((service, index) => (
            <li key={service.id} className="h-full">
              <Reveal delay={(index % 3) * 70} className="h-full">
                <ServiceCard service={service} index={index} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <ServicesInfo />
    </>
  );
}
