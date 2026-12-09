import {
    CalendarCheck,
    ClipboardList,
    Sparkles,
  } from "lucide-react";
  
  const steps = [
    {
      number: "۰۱",
      icon: CalendarCheck,
      title: "رزرو نوبت",
      description:
        "خدمت موردنظرتان را انتخاب کنید و زمان مناسب را رزرو کنید.",
    },
    {
      number: "۰۲",
      icon: ClipboardList,
      title: "بررسی نیازها",
      description:
        "شرایط و دغدغه‌های پوست یا موی شما بررسی می‌شود.",
    },
    {
      number: "۰۳",
      icon: Sparkles,
      title: "شروع مراقبت",
      description:
        "خدمت متناسب با ارزیابی و برنامه مراقبتی شما انجام می‌شود.",
    },
  ];
  
  export default function ProcessSection() {
    return (
      <section className="mx-auto max-w-7xl px-6 py-20">
  
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold text-brand">
            مسیر مراجعه
          </span>
  
          <h2 className="mt-3 text-3xl font-bold">
            از رزرو تا مراقبت، ساده و شفاف
          </h2>
        </div>
  
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
  
            return (
              <div
                key={step.number}
                className="rounded-3xl border border-border bg-card p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-brand">
                    {step.number}
                  </span>
  
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--blush-pale)] text-[var(--accent-foreground)]">
                    <Icon size={25} />
                  </div>
                </div>
  
                <h3 className="mt-6 text-xl font-bold">
                  {step.title}
                </h3>
  
                <p className="mt-3 text-sm leading-8 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
  
      </section>
    );
  }