
import { Link } from "react-router";
import {
  ArrowLeft,
  CalendarCheck,
  ClipboardCheck,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

const INFO_ITEMS = [
  {
    icon: ClipboardCheck,
    title: "ابتدا نیاز پوست بررسی می‌شود",
    description:
      "انتخاب خدمت مناسب با توجه به شرایط و نیازهای پوست انجام می‌شود.",
  },
  {
    icon: HeartHandshake,
    title: "مراقبت متناسب با هر فرد",
    description:
      "قرار نیست یک روش مراقبتی برای همه مناسب باشد؛ انتخاب خدمات باید متناسب با شرایط هر فرد باشد.",
  },
  {
    icon: CalendarCheck,
    title: "رزرو ساده و سریع",
    description:
      "خدمت موردنظرتان را انتخاب کنید و زمان مراجعه را از طریق فرم نوبت‌دهی ثبت کنید.",
  },
];

export function ServicesInfo() {
  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-8">
        <div className="flex items-center gap-2 text-primary">
          <Sparkles className="size-5" />
          <span className="text-sm font-semibold">
            تجربه مراقبت در درمارین
          </span>
        </div>

        <h2 className="mt-5 text-2xl font-black leading-relaxed sm:text-3xl">
          مراقبت درست، از شناخت درست آغاز می‌شود.
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-8 text-muted-foreground">
          شرایط پوست هر فرد منحصربه‌فرد است. به همین دلیل در انتخاب خدمات
          مراقبتی، شناخت نیاز پوست و بررسی شرایط آن اهمیت دارد. درمارین
          تلاش می‌کند تجربه‌ای آگاهانه و متناسب با نیاز هر فرد فراهم کند.
        </p>

        <Link
          to="/booking"
          className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          رزرو وقت مشاوره
          <ArrowLeft className="size-4" />
        </Link>
      </div>

      <div className="flex flex-col justify-center gap-6 rounded-3xl border border-border bg-secondary/30 p-6 sm:p-8">
        {INFO_ITEMS.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="flex gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-background text-primary">
                <Icon className="size-5" />
              </span>

              <div>
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
