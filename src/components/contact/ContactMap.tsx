import { useEffect, useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { apiRequest } from "@/lib/api";

export function ContactMap() {
  const [address, setAddress] = useState("");
  useEffect(() => { let active = true; apiRequest<{address?:string}>("/public/clinic").then((clinic) => { if (active) setAddress(clinic.address ?? ""); }).catch(() => undefined); return () => { active = false; }; }, []);
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-border bg-secondary/50 lg:min-h-[500px]">
      <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
          <div className="grid size-16 place-items-center rounded-3xl bg-brand/10 text-brand">
            <MapPin className="size-7" />
          </div>

          <h3 className="mt-5 text-xl font-bold">
            موقعیت کلینیک درمارین
          </h3>

          <p className="mt-2 max-w-xs text-sm leading-7 text-muted-foreground">{address || "نشانی کلینیک هنوز در تنظیمات ثبت نشده است."}</p>
          {address && <a href={`https://maps.google.com/?q=${encodeURIComponent(address)}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-bold shadow-sm hover:text-brand">نمایش مسیر در نقشه <ExternalLink className="size-4" /></a>}
      </div>
    </div>
  );
}
