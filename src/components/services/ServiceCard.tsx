
import { Clock, ArrowLeft } from "lucide-react";
import { Link } from "react-router";

import { cn, fa, faNumber } from "@/lib/utils";
import type { SERVICES } from "../const/services-data";

type Service = (typeof SERVICES)[number];

type Props = {
  service: Service;
  index: number;
};

export function ServiceCard({ service, index }: Props) {
  const Icon = service.icon;

  const hasPrice = service.from > 0;

  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-3xl border border-border bg-card p-5 transition-all duration-300 sm:p-6",
        "hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="size-6" />
        </span>

        <span className="rounded-full bg-secondary px-3 py-1.5 text-[11px] font-medium text-muted-foreground">
          {service.category}
        </span>
      </div>

      <div className="mt-6 flex-1">
        <h2 className="text-lg font-bold leading-8">
          {service.name}
        </h2>

        <p className="mt-2 text-sm leading-7 text-muted-foreground">
          {service.desc}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-dashed border-border pt-4">
        <div>
          <p className="text-xs text-muted-foreground">
            {hasPrice ? "هزینه خدمات" : "تعرفه"}
          </p>

          <p className="mt-1 text-sm font-bold">
            {hasPrice ? (
              <>
                {faNumber(service.from)}
                {service.to > service.from && (
                  <>
                    {" تا "}
                    {faNumber(service.to)}
                  </>
                )}
                <span className="mr-1 text-xs font-normal text-muted-foreground">
                  تومان
                </span>
              </>
            ) : (
              <span className="text-primary">
                پس از مشاوره
              </span>
            )}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="size-3.5" />
          حدود {fa(service.min)} دقیقه
        </div>
      </div>

      <Link
        to={`/booking?service=${service.id}`}
        className="mt-5 flex h-11 items-center justify-center gap-2 rounded-full border border-border text-sm font-semibold transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
      >
        رزرو این خدمت
        <ArrowLeft className="size-4" />
      </Link>
    </article>
  );
}
