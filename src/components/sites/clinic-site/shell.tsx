
"use client";

import * as React from "react";
import { Link } from "react-router";
import {
  Clock,
  Menu,
  Phone,
  Sparkles,
  Droplets,
  ScanFace,
  Leaf,
  Heart,
  Flower2,
  ShieldCheck
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const BaseContext = React.createContext("");

/* -------------------------------------------------------
   Site Base
------------------------------------------------------- */

export function SiteBase({
  base,
  children,
}: {
  base: string;
  children: React.ReactNode;
}) {
  return (
    <BaseContext.Provider value={base}>
      {children}
    </BaseContext.Provider>
  );
}

export function useHref() {
  const base = React.useContext(BaseContext);

  return React.useCallback(
    (to: string) =>
      to === "/" ? base || "/" : `${base}${to}`,
    [base]
  );
}

/* -------------------------------------------------------
   Photo
------------------------------------------------------- */

export function Photo({
  name,
  alt,
  className,
  eager,
}: {
  name: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      src={`/images/dermarin/${name}.webp`}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cn("block size-full object-cover", className)}
    />
  );
}

/* -------------------------------------------------------
   Navigation
------------------------------------------------------- */

export const NAV = [
  { href: "/", label: "خانه" },
  { href: "/services", label: "خدمات پوست و مو" },
  { href: "/about", label: "درباره درمارین" },
  { href: "/specialists", label: "متخصصان" },
  { href: "/contact", label: "تماس با ما" },
];

/* -------------------------------------------------------
   Services
------------------------------------------------------- */

export const SERVICES = [
  {
    id: "facial",
    icon: Sparkles,
    name: "فیشیال و پاکسازی پوست",
    desc: "پاکسازی اصولی پوست، حذف آلودگی‌ها و کمک به شادابی و طراوت پوست.",
    from: 0,
    to: 0,
    min: 60,
  },
  {
    id: "acne",
    icon: ScanFace,
    name: "مراقبت پوست مستعد آکنه",
    desc: "مراقبت تخصصی و متناسب با شرایط پوست‌های چرب و مستعد جوش.",
    from: 0,
    to: 0,
    min: 60,
  },
  {
    id: "hydration",
    icon: Droplets,
    name: "آبرسانی و احیای پوست",
    desc: "کمک به حفظ رطوبت، لطافت و شادابی پوست با روش‌های مراقبتی.",
    from: 0,
    to: 0,
    min: 45,
  },
  {
    id: "rejuvenation",
    icon: Flower2,
    name: "جوانسازی و مراقبت پوست",
    desc: "مراقبت با هدف بهبود ظاهر پوست و کمک به حفظ شادابی و طراوت آن.",
    from: 0,
    to: 0,
    min: 60,
  },
  {
    id: "haircare",
    icon: Leaf,
    name: "مراقبت پوست سر و مو",
    desc: "بررسی و مراقبت از پوست سر و مو متناسب با نیازهای فردی.",
    from: 0,
    to: 0,
    min: 45,
  },
  {
    id: "consultation",
    icon: Heart,
    name: "مشاوره و آنالیز پوست",
    desc: "بررسی شرایط پوست و انتخاب روتین و خدمات مراقبتی متناسب با آن.",
    from: 0,
    to: 0,
    min: 30,
  },
];

/* -------------------------------------------------------
   Specialists
   Replace sample data with real clinic information.
------------------------------------------------------- */

export const DOCTORS = [
  {
    id: "specialist-1",
    photo: "specialist-1",
    name: "متخصص پوست و مو",
    role: "کارشناس مراقبت و سلامت پوست",
    years: 0,
    rating: 0,
    reviews: 0,
    days: ["شنبه", "دوشنبه", "چهارشنبه"],
    bio: "ارائه خدمات مراقبتی متناسب با نیاز و شرایط پوست.",
  },
  {
    id: "specialist-2",
    photo: "specialist-2",
    name: "کارشناس فیشیال",
    role: "متخصص خدمات پاکسازی و فیشیال",
    years: 0,
    rating: 0,
    reviews: 0,
    days: ["یکشنبه", "سه‌شنبه", "پنجشنبه"],
    bio: "تمرکز بر پاکسازی اصولی و مراقبت تخصصی پوست.",
  },
];

/* -------------------------------------------------------
   Brand Values
------------------------------------------------------- */

export const BRAND_VALUES = [
  {
    icon: ScanFace,
    title: "شناخت دقیق پوست",
    description: "هر مراقبت از شناخت نیاز واقعی پوست آغاز می‌شود.",
  },
  {
    icon: Heart,
    title: "مراقبت متناسب",
    description: "انتخاب روش مراقبتی متناسب با شرایط هر فرد.",
  },
  {
    icon: ShieldCheck,
    title: "مراقبت آگاهانه",
    description: "توجه به سلامت پوست در کنار زیبایی و شادابی.",
  },
];

/* -------------------------------------------------------
   Logo
------------------------------------------------------- */

function Logo() {
  return (
    <span className="flex items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-primary/10 text-primary">
        <img
          src="/images/dermarin/logo.png"
          alt=""
          className="size-full object-contain p-1"
        />
      </span>

      <span className="leading-tight">
        <span className="block text-lg font-black tracking-tight">
          درمارین
        </span>
        <span className="mt-1 block text-[10px] tracking-wide text-muted-foreground">
          مراقبت تخصصی پوست و مو
        </span>
      </span>
    </span>
  );
}

/* -------------------------------------------------------
   Site Shell
------------------------------------------------------- */

export function Shell({
  active,
  children,
}: {
  active: string;
  children: React.ReactNode;
}) {
  const href = useHref();
  const [open, setOpen] = React.useState(false);

  return (
    <div
      dir="rtl"
      className="min-h-dvh bg-background text-foreground"
    >
      {/* Top Info Bar */}

      <div className="border-b border-border bg-card/60 text-xs text-muted-foreground">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <span className="flex items-center gap-2">
            <Clock className="size-3.5" />
            مراقبت از پوست، با آرامش و آگاهی
          </span>

          <a
            href="tel:"
            className="flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <Phone className="size-3.5" />
            ارتباط با درمارین
          </a>
        </div>
      </div>

      {/* Header */}

      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-xl">
        <nav
          aria-label="منوی اصلی"
          className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6"
        >
          <Link to={href("/")} aria-label="درمارین، صفحه اصلی">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  to={href(item.href)}
                  aria-current={
                    active === item.href ? "page" : undefined
                  }
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm transition-colors hover:text-primary",
                    active === item.href
                      ? "font-bold text-primary"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}

                  {active === item.href && (
                    <span className="absolute inset-x-4 -bottom-1 h-0.5 rounded-full bg-primary" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              to={href("/booking")}
              className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              رزرو نوبت
            </Link>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="باز کردن منو"
              onClick={() => setOpen(true)}
            >
              <Menu />
            </Button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation */}

      <Sheet
        open={open}
        onOpenChange={setOpen}
        title={<Logo />}
      >
        <ul className="flex flex-col gap-1 p-2">
          {[...NAV, { href: "/booking", label: "رزرو نوبت" }].map(
            (item) => (
              <li key={item.href}>
                <Link
                  to={href(item.href)}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-xl px-4 py-3 text-sm transition-colors hover:bg-secondary",
                    active === item.href
                      ? "bg-secondary font-bold text-primary"
                      : "text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </Sheet>

      {/* Page Content */}

      <main>{children}</main>

      {/* Footer */}

      <footer className="border-t border-border bg-card/40">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
          <div className="space-y-5">
            <Logo />

            <p className="max-w-sm text-sm leading-8 text-muted-foreground">
              در درمارین، مراقبت از پوست با شناخت نیازهای آن آغاز می‌شود.
              ما به زیبایی طبیعی، مراقبت آگاهانه و تجربه‌ای آرام اهمیت می‌دهیم.
            </p>

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="اینستاگرام درمارین"
              className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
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
          </div>

          <div className="text-sm">
            <p className="font-bold">خدمات درمارین</p>

            <ul className="mt-4 space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={href("/services")}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-sm">
            <p className="font-bold">دسترسی سریع</p>

            <div className="mt-4 grid grid-cols-2 gap-4">
              {[...NAV, { href: "/booking", label: "رزرو نوبت" }].map(
                (item) => (
                  <Link
                    key={item.href}
                    to={href(item.href)}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-border px-4 py-5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} درمارین | تمامی حقوق محفوظ است.
        </div>
      </footer>
    </div>
  );
}


export const INSURANCES = [];
