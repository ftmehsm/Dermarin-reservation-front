import { useEffect, useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { apiRequest } from "@/lib/api";

type Clinic = { clinic_name?: string; phone?: string; address?: string };

export function ContactInfo() {
    const [clinic, setClinic] = useState<Clinic>({});
    const [error, setError] = useState("");
    useEffect(() => { let active = true; apiRequest<Clinic>("/public/clinic").then((value) => { if (active) setClinic(value); }).catch((reason) => { if (active) setError(reason instanceof Error ? reason.message : "دریافت اطلاعات کلینیک انجام نشد."); }); return () => { active = false; }; }, []);
    const visibleItems = [
      { id: "address", title: "آدرس مجموعه", value: clinic.address ?? "", icon: MapPin },
      { id: "phone", title: "شماره تماس", value: clinic.phone ?? "", icon: Phone },
    ].filter((item) => item.value);
  
    return (
      <div className="space-y-3">
        {visibleItems.map((item) => {
          const Icon = item.icon;
  
          return (
            <div
              key={item.id}
              className="flex items-start gap-4 rounded-3xl border border-border bg-card p-5 transition-colors hover:bg-secondary/40"
            >
              <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand">
                <Icon className="size-5" />
              </div>
  
              <div className="min-w-0">
                <p className="font-bold">{item.title}</p>
                <p className="mt-1 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
  
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {!error && visibleItems.length === 0 && <p className="rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">اطلاعات تماس در تنظیمات کلینیک ثبت نشده است.</p>}
      </div>
    );
  }
