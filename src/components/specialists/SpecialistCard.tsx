import { CalendarCheck, GraduationCap, ArrowLeft } from "lucide-react";
import { Link } from "react-router";

import type { Specialist } from "./specialists-data";

type SpecialistCardProps = {
  specialist: Specialist;
};

export function SpecialistCard({ specialist }: SpecialistCardProps) {
  const Icon = specialist.icon;

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        {specialist.photo ? (
          <img
            src={specialist.photo}
            alt={specialist.name}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <Icon className="size-16 text-brand/40" />
          </div>
        )}

        <div className="absolute bottom-4 right-4 rounded-full border border-white/20 bg-background/90 px-4 py-2 text-xs font-semibold backdrop-blur">
          {specialist.role}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <h2 className="text-xl font-black">{specialist.name}</h2>

        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {specialist.bio}
        </p>

        {specialist.specialties.length > 0 && (
          <div className="mt-5">
            <p className="mb-3 text-xs font-bold text-foreground">
              حوزه‌های تخصصی
            </p>

            <div className="flex flex-wrap gap-2">
              {specialist.specialties.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-secondary px-3 py-1.5 text-xs text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {specialist.experience && (
          <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
            <GraduationCap className="size-4 text-brand" />
            <span>سابقه فعالیت: {specialist.experience}</span>
          </div>
        )}

        {specialist.days && specialist.days.length > 0 && (
          <div className="mt-5 border-t border-border pt-5">
            <p className="mb-3 text-xs font-bold">روزهای حضور</p>

            <div className="flex flex-wrap gap-1.5">
              {specialist.days.map((day) => (
                <span
                  key={day}
                  className="rounded-lg bg-brand/10 px-2.5 py-1.5 text-xs font-medium text-brand"
                >
                  {day}
                </span>
              ))}
            </div>
          </div>
        )}

        <Link
          to="/booking"
          className="mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition-colors hover:bg-brand"
        >
          <CalendarCheck className="size-4" />
          رزرو نوبت
          <ArrowLeft className="size-4" />
        </Link>
      </div>
    </article>
  );
}