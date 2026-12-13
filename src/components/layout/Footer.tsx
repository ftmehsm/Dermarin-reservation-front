
import { Link } from "react-router";
import {
  ArrowLeft,
  ArrowUpLeft,
  Clock3,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";

import { FOOTER_NAV } from "@/config/navigation";
import { CONTACT_INFO } from "@/components/contact/contact-data";

const FOOTER_SERVICES = [
  { label: "فیشیال و پاکسازی پوست", href: "/services" },
  { label: "مراقبت از پوست مستعد آکنه", href: "/services" },
  { label: "آبرسانی و احیای پوست", href: "/services" },
  { label: "جوانسازی و مراقبت تخصصی", href: "/services" },
  { label: "مراقبت از مو و پوست سر", href: "/services" },
];

export default function Footer() {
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

            {CONTACT_INFO.instagram && (
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="صفحه اینستاگرام درمارین"
                className="mt-6 inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-brand transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
               <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <g
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01" />
                </g>
              </svg>
              </a>
            )}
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
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
                  <Link
                    to={service.href}
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand"
                  >
                    <ArrowLeft size={13} />
                    {service.label}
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
              {CONTACT_INFO.address && (
                <div className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    className="mt-1 shrink-0 text-brand"
                  />
                  <span className="leading-7">
                    {CONTACT_INFO.address}
                  </span>
                </div>
              )}

              {CONTACT_INFO.phone && (
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="flex items-center gap-3 transition-colors hover:text-brand"
                >
                  <Phone size={17} className="shrink-0 text-brand" />
                  <span dir="ltr">{CONTACT_INFO.phone}</span>
                </a>
              )}

              {CONTACT_INFO.workingHours && (
                <div className="flex items-start gap-3">
                  <Clock3
                    size={18}
                    className="mt-0.5 shrink-0 text-brand"
                  />
                  <span className="leading-7">
                    {CONTACT_INFO.workingHours}
                  </span>
                </div>
              )}

              {!CONTACT_INFO.address &&
                !CONTACT_INFO.phone &&
                !CONTACT_INFO.workingHours && (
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
