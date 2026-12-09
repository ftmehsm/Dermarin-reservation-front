import { Link } from "react-router";
import { MapPin, Phone, Clock, ArrowLeft } from "lucide-react";

const footerServices = [
  { title: "فیشیال و پاکسازی پوست", href: "/booking?service=facial" },
  { title: "آبرسانی پوست", href: "/booking?service=hydration" },
  { title: "جوانسازی پوست", href: "/booking?service=rejuvenation" },
  { title: "مشاوره و آنالیز پوست", href: "/booking?service=consultation" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-[var(--sage-pale)]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/logo.webp"
                alt="درمارین"
                className="h-15 w-auto object-contain"
              />
              <div>
                <h3 className="text-xl font-bold text-foreground">درمارین</h3>
                <p className="mt-1 text-[9px] tracking-[0.2em] text-muted-foreground">
                  SKIN · SCALP · BEAUTY
                </p>
              </div>
            </Link>

            <p className="mt-6 text-sm leading-9 text-muted-foreground">
              درمارین؛ همراه شما در مسیر مراقبت آگاهانه از پوست، مو و زیبایی
              طبیعی. هر پوست نیاز منحصربه‌فرد خودش را دارد.
            </p>

            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="اینستاگرام"
              className="mt-5 inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-brand transition hover:bg-primary hover:text-primary-foreground"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <g
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01" />
                </g>
              </svg>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold">دسترسی سریع</h3>

            <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-brand">
                  صفحه اصلی
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand">
                  خدمات ما
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand">
                  درباره درمارین
                </Link>
              </li>
              <li>
                <Link to="/specialists" className="hover:text-brand">
                  متخصصان
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand">
                  تماس با ما
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-base font-bold">خدمات درمارین</h3>

            <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
              {footerServices.map((service) => (
                <li key={service.href}>
                  <Link
                    to={service.href}
                    className="inline-flex items-center gap-2 transition hover:text-brand"
                  >
                    <ArrowLeft size={14} />
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-bold">ارتباط با ما</h3>

            <div className="mt-6 space-y-5 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin size={19} className="mt-1 shrink-0 text-brand" />
                <span>آدرس کلینیک در این قسمت قرار می‌گیرد.</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="text-brand" />
                <span>شماره تماس کلینیک</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock size={18} className="text-brand" />
                <span>ساعات کاری کلینیک</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-7 text-center text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Dermarin. تمامی حقوق محفوظ است.</p>

          <p>طراحی شده برای تجربه‌ای بهتر در مراقبت از پوست و زیبایی</p>
        </div>
      </div>
    </footer>
  );
}
