import {
    ShieldCheck,
    ScanFace,
    HeartHandshake,
  } from "lucide-react";
  
  const VALUES = [
    {
      icon: ScanFace,
      title: "شناخت دقیق نیاز پوست",
      description:
        "هر مسیر مراقبتی با بررسی شرایط و نیازهای واقعی پوست آغاز می‌شود.",
    },
    {
      icon: ShieldCheck,
      title: "مراقبت آگاهانه",
      description:
        "انتخاب خدمات و روش‌های مراقبتی بر اساس نیاز هر فرد انجام می‌شود.",
    },
    {
      icon: HeartHandshake,
      title: "همراهی در مسیر مراقبت",
      description:
        "مراقبت از پوست یک فرایند مستمر است و به توجه و پیگیری نیاز دارد.",
    },
  ];
  
  export function SpecialistsIntro() {
    return (
      <section className="bg-secondary/30">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <span className="text-sm font-bold text-brand">
              THE DERMARIN APPROACH
            </span>
  
            <h2 className="mt-4 text-3xl font-black leading-[1.5] sm:text-4xl">
              مراقبت تخصصی،
              <span className="text-brand"> با نگاه انسانی</span>
            </h2>
  
            <p className="mt-4 text-sm leading-8 text-muted-foreground sm:text-base">
              در درمارین، مراقبت از پوست فقط به انجام یک خدمت محدود نمی‌شود.
              شناخت نیازهای فردی، انتخاب روش مناسب و توجه به تجربه مراجعه‌کننده
              بخش مهمی از مسیر مراقبت ماست.
            </p>
          </div>
  
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {VALUES.map((item) => {
              const Icon = item.icon;
  
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-border bg-card p-6"
                >
                  <div className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand">
                    <Icon className="size-5" />
                  </div>
  
                  <h3 className="mt-5 font-bold">{item.title}</h3>
  
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }