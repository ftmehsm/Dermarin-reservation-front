import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { HOME_SERVICES } from "./home-data";

export default function ServicesSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">

      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <span className="text-sm font-semibold text-brand">
            خدمات درمارین
          </span>

          <h2 className="mt-3 text-3xl font-bold">
            مراقبت متناسب با نیاز شما
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-8 text-muted-foreground">
            خدمات تخصصی پوست، مو و زیبایی با توجه به نیازهای
            فردی و شرایط هر مراجعه‌کننده.
          </p>
        </div>

        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand"
        >
          مشاهده همه خدمات
          <ArrowLeft size={17} />
        </Link>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {HOME_SERVICES.map((service) => {
          const Icon = service.icon;

          return (
            <Link
              key={service.id}
              to={service.href}
              className="group rounded-3xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-[var(--olive)]/40 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--sage-pale)] text-brand transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon size={25} />
                </div>

                <span className="rounded-full bg-[var(--blush-pale)] px-3 py-1 text-xs text-[var(--accent-foreground)]">
                  {service.label}
                </span>
              </div>

              <h3 className="mt-6 text-lg font-bold">
                {service.title}
              </h3>

              <p className="mt-3 min-h-14 text-sm leading-8 text-muted-foreground">
                {service.description}
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-brand">
                مشاهده و رزرو
                <ArrowLeft
                  size={17}
                  className="transition group-hover:-translate-x-1"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}