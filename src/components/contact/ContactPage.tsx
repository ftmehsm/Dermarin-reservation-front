import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

import { ContactInfo } from "./ContactInfo";
import { ContactMap } from "./ContactMap";
import { ContactForm } from "./ContactForm";

export function ContactPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border bg-secondary/30">
        <div className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-brand/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <span className="text-sm font-bold tracking-wide text-brand">
            DERMarin · CONTACT
          </span>

          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.5] sm:text-5xl">
            ارتباطی برای شروع
            <span className="text-brand"> مراقبتی بهتر</span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-muted-foreground sm:text-base">
            برای دریافت اطلاعات درباره خدمات، مشاوره و روند مراقبت از پوست
            و مو، از راه‌های ارتباطی درمارین استفاده کنید.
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

      {/* Contact details and map */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-9">
          <span className="text-sm font-bold text-brand">
            راه‌های ارتباطی
          </span>

          <h2 className="mt-3 text-2xl font-black sm:text-3xl">
            اطلاعات تماس و موقعیت ما
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <ContactInfo />
          <ContactMap />
        </div>
      </section>

      {/* Contact form */}
      <section className="bg-secondary/30 px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}