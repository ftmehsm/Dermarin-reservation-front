import {
    HeartHandshake,
    Leaf,
    ScanFace,
  } from "lucide-react";
  
  const values = [
    {
      icon: ScanFace,
      title: "شناخت قبل از مراقبت",
      description:
        "انتخاب خدمات بر اساس نوع پوست و دغدغه‌های هر مراجعه‌کننده.",
    },
    {
      icon: Leaf,
      title: "مراقبت متناسب",
      description:
        "توجه به نیازهای پوست و مو، بدون نسخه یکسان برای همه.",
    },
    {
      icon: HeartHandshake,
      title: "تجربه همراه با آرامش",
      description:
        "توجه به جزئیات، شفافیت در خدمات و احترام به زمان شما.",
    },
  ];
  
  export default function TrustSection() {
    return (
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {values.map((item) => {
            const Icon = item.icon;
  
            return (
              <div
                key={item.title}
                className="rounded-3xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--sage-pale)] text-brand">
                  <Icon size={25} />
                </div>
  
                <h3 className="mt-5 text-lg font-bold">
                  {item.title}
                </h3>
  
                <p className="mt-3 text-sm leading-8 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    );
  }