import { Link } from "react-router";
import {
  ArrowLeft,
  CalendarDays,
  ChevronLeft,
  ClipboardList,
  HeartHandshake,
  Leaf,
  Sparkles,
} from "lucide-react";

const principles = [
  {
    icon: HeartHandshake,
    title: "شنیدن دغدغه‌های شما",
    description: "مسیر مراقبت با گفت‌وگو درباره نیازها، انتظارها و تجربه‌های قبلی شما آغاز می‌شود.",
  },
  {
    icon: ClipboardList,
    title: "انتخاب آگاهانه",
    description: "پیش از انتخاب خدمت، درباره روند مراجعه و گزینه‌های مراقبتی اطلاعات روشن دریافت می‌کنید.",
  },
  {
    icon: Leaf,
    title: "توجه به تفاوت‌های فردی",
    description: "برای هر فرد، شرایط پوست و مو و هدف‌های مراقبتی او در انتخاب مسیر اهمیت دارد.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-6 sm:px-8 sm:pb-16 sm:pt-8">
          <nav aria-label="مسیر صفحه" className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">خانه</Link>
            <ChevronLeft size={15} aria-hidden="true" />
            <span aria-current="page" className="text-foreground">درباره درمارین</span>
          </nav>
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#657543]">
                <Sparkles size={18} aria-hidden="true" /> درباره کلینیک درمارین
              </p>
              <h1 className="mt-4 text-3xl font-extrabold leading-[1.65] tracking-tight sm:text-4xl xl:text-5xl">
                مراقبت آگاهانه از پوست و مو
              </h1>
              <p className="mt-5 text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
                در درمارین، مراقبت با شناخت نیازهای فردی آغاز می‌شود. از آشنایی با خدمات تا انتخاب زمان مراجعه، تلاش می‌کنیم مسیر شما روشن و قابل پیگیری باشد.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/booking" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#526238] px-5 text-sm font-semibold text-white hover:bg-[#414e2b]">
                  <CalendarDays size={17} aria-hidden="true" /> رزرو نوبت
                </Link>
                <Link to="/services" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-semibold hover:bg-secondary">
                  آشنایی با خدمات <ArrowLeft size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card">
              <img
                src="/images/dermarin_skin_hair_website.webp"
                alt="نمایی از خدمات مراقبت پوست در درمارین"
                className="aspect-[16/10] w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="about-approach">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <h2 id="about-approach" className="text-2xl font-bold leading-relaxed sm:text-3xl">رویکرد ما به مراقبت</h2>
            <p className="mt-3 max-w-lg text-sm leading-8 text-muted-foreground sm:text-base">
              زیبایی برای هر فرد معنای متفاوتی دارد. درمارین بر گفت‌وگو، شناخت و انتخاب متناسب با نیاز شما تأکید دارد.
            </p>
          </div>
          <div className="divide-y divide-border rounded-[1.5rem] border border-border bg-card px-5 sm:px-7">
            {principles.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-4 py-5 sm:gap-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-secondary text-[#526238]">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/60">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-14">
          <img
            src="/images/hero-skin-care.webp"
            alt="فضای کلینیک درمارین"
            loading="lazy"
            className="aspect-[5/4] w-full rounded-[1.75rem] object-cover"
          />
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold leading-relaxed sm:text-3xl">آشنایی با تیم و کلینیک</h2>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              پیش از مراجعه می‌توانید با متخصصان و خدمات درمارین آشنا شوید. برای پرسش درباره مسیر مراجعه یا اطلاعات تماس نیز به صفحه تماس با ما سر بزنید.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/specialists" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-secondary px-5 text-sm font-semibold hover:bg-muted">
                معرفی متخصصان <ArrowLeft size={16} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-semibold hover:bg-secondary">
                تماس با ما <ArrowLeft size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
