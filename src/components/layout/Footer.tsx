
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpLeft, MapPin, Phone, Sparkles } from "lucide-react";

import { FOOTER_NAV } from "@/config/navigation";
import { apiRequest } from "@/lib/api";
import { usePublicCatalog } from "@/lib/public-catalog";

export default function Footer() {
  const { services } = usePublicCatalog();
  const [clinic, setClinic] = useState<{address?:string;phone?:string}>({});
  useEffect(() => { let active = true; apiRequest<{address?:string;phone?:string}>("/public/clinic").then((value) => { if (active) setClinic(value); }).catch(() => undefined); return () => { active = false; }; }, []);
  const quickLinks = FOOTER_NAV.filter(
    (item) => item.href !== "/booking"
  );

  return (
    <footer className="relative overflow-hidden border-t border-border bg-[var(--sage-pale)]">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 size-80 rounded-full bg-primary/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        {/* Main footer */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr] lg:gap-10">

          {/* Brand */}
          <div>
            <Link
              to="/"
              aria-label="صفحه اصلی درمارین"
              className="inline-flex items-center gap-3"
            >
              <img
                src="/images/logo.webp"
                alt="درمارین"
                className="h-14 w-auto object-contain"
              />

              <div>
                <h3 className="text-xl font-bold text-foreground">
                  درمارین
                </h3>
                <p className="mt-1 text-[9px] tracking-[0.2em] text-muted-foreground">
                  SKIN · SCALP · BEAUTY
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-8 text-muted-foreground">
              درمارین، همراه شما در مسیر مراقبت آگاهانه از پوست و مو.
              زیبایی طبیعی با شناخت نیازهای منحصربه‌فرد هر فرد آغاز می‌شود.
            </p>

          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold text-foreground">
              دسترسی سریع
            </h3>

            <ul className="mt-6 space-y-4">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand"
                  >
                    <ArrowLeft size={13} />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold text-foreground">
              خدمات درمارین
            </h3>

            <ul className="mt-6 space-y-4">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/booking?service=${service.id}`}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand"
                  >
                    <ArrowLeft size={13} />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-foreground">
              ارتباط با درمارین
            </h3>

            <div className="mt-6 space-y-5 text-sm text-muted-foreground">
              {clinic.address && (
                <div className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    className="mt-1 shrink-0 text-brand"
                  />
                  <span className="leading-7">
                    {clinic.address}
                  </span>
                </div>
              )}

              {clinic.phone && (
                <a
                  href={`tel:${clinic.phone}`}
                  className="flex items-center gap-3 transition-colors hover:text-brand"
                >
                  <Phone size={17} className="shrink-0 text-brand" />
                  <span dir="ltr">{clinic.phone}</span>
                </a>
              )}
              {!clinic.address && !clinic.phone && (
                  <p className="leading-8">
                    اطلاعات تماس کلینیک به‌زودی در این بخش قرار می‌گیرد.
                  </p>
              )}

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 pt-1 font-medium text-brand transition-colors hover:text-primary"
              >
                صفحه تماس با ما
                <ArrowUpLeft size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Booking CTA */}
        <div className="mt-14 overflow-hidden rounded-3xl bg-primary px-6 py-7 text-primary-foreground sm:px-9 sm:py-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                <Sparkles size={21} />
              </div>

              <div>
                <h3 className="text-lg font-bold">
                  برای مراقبت از خودت وقت بگذار
                </h3>
                <p className="mt-2 text-sm leading-7 text-primary-foreground/80">
                  مسیر مراقبت از پوست و موی خود را با یک انتخاب آگاهانه آغاز کن.
                </p>
              </div>
            </div>

            <Link
              to="/booking"
              className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-background px-5 py-3 text-sm font-bold text-foreground transition-transform hover:-translate-y-0.5"
            >
              رزرو نوبت
              <ArrowLeft size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-center sm:flex-row sm:text-start">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Dermarin. تمامی حقوق محفوظ است.
          </p>

          <p className="text-xs text-muted-foreground">
            مراقبت آگاهانه، زیبایی طبیعی
          </p>
        </div>
      </div>
    </footer>
  );
}
