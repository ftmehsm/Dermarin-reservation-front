import { Sparkles } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="border-y border-border bg-card/60 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">

        <div className="overflow-hidden rounded-[2rem]">
          <img
            src="/images/hero-skin-care.webp"
            alt="فضای کلینیک درمارین"
            className="aspect-[5/4] w-full object-cover"
            loading="lazy"
          />
        </div>

        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-brand">
            <Sparkles size={18} />
            درباره درمارین
          </div>

          <h2 className="mt-5 text-3xl font-bold leading-[1.8]">
            هر پوست، داستان و نیاز منحصربه‌فرد خودش را دارد.
          </h2>

          <p className="mt-6 text-base leading-9 text-muted-foreground">
            نگاه درمارین به زیبایی، بر پایه مراقبت آگاهانه و
            توجه به ویژگی‌های فردی است.
          </p>

          <p className="mt-4 text-base leading-9 text-muted-foreground">
            هدف ما این است که پیش از انتخاب هر خدمت، نیاز پوست
            و مو شناخته شود و مسیر مراقبت با آگاهی و شفافیت
            پیش برود.
          </p>
        </div>

      </div>
    </section>
  );
}