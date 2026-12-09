
import { useState } from "react";
import { Link, NavLink } from "react-router";
import {
  Menu,
  X,
  CalendarDays,
} from "lucide-react";

const navItems = [
  { title: "صفحه اصلی", href: "/" },
  { title: "خدمات ما", href: "/services" },
  { title: "درباره درمارین", href: "/about" },
  { title: "متخصصان", href: "/specialists" },
  { title: "تماس با ما", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/images/logo.webp"
            alt="درمارین"
            className="h-15 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <p className="text-xl font-bold tracking-tight">
              درمارین
            </p>
            <p className="text-[9px] tracking-[0.25em] text-muted-foreground">
              SKIN · SCALP · BEAUTY
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === "/"}
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive
                    ? "font-bold text-brand"
                    : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {item.title}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">

          <Link
            to="/booking"
            className="hidden h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:opacity-90 sm:inline-flex"
          >
            <CalendarDays size={17} />
            رزرو نوبت
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="grid size-11 place-items-center rounded-full border border-border bg-card lg:hidden"
            aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-6 py-5 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm ${
                    isActive
                      ? "bg-secondary font-bold text-brand"
                      : "text-foreground hover:bg-secondary"
                  }`
                }
              >
                {item.title}
              </NavLink>
            ))}

            <Link
              to="/booking"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground"
            >
              <CalendarDays size={17} />
              رزرو نوبت
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
