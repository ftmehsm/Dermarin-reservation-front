import { ExternalLink, MapPin } from "lucide-react";

import { CONTACT_INFO } from "./contact-data";

export function ContactMap() {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-border bg-secondary/50 lg:min-h-[500px]">
      {CONTACT_INFO.mapEmbedUrl ? (
        <iframe
          src={CONTACT_INFO.mapEmbedUrl}
          title="موقعیت کلینیک درمارین"
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
          <div className="grid size-16 place-items-center rounded-3xl bg-brand/10 text-brand">
            <MapPin className="size-7" />
          </div>

          <h3 className="mt-5 text-xl font-bold">
            موقعیت کلینیک درمارین
          </h3>

          <p className="mt-2 max-w-xs text-sm leading-7 text-muted-foreground">
            اطلاعات موقعیت جغرافیایی مجموعه پس از ثبت آدرس نمایش داده می‌شود.
          </p>
        </div>
      )}

      {CONTACT_INFO.mapUrl && (
        <a
          href={CONTACT_INFO.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-bold shadow-lg transition-colors hover:bg-brand hover:text-white"
        >
          مشاهده مسیر
          <ExternalLink className="size-4" />
        </a>
      )}
    </div>
  );
}