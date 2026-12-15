import { useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import {
  Activity,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CalendarRange,
  ChartNoAxesCombined,
  ChevronLeft,
  Flower2,
  LayoutDashboard,
  Menu,
  Settings,
  UserRoundCog,
  Users,
  WalletCards,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Sidebar, SidebarGroup } from "@/components/ui/sidebar";
import { useAdminState } from "@/features/admin/shared/use-admin-state";

const workflow = [
  { label: "نمای روز", href: "/admin", icon: LayoutDashboard, end: true },
  {
    label: "نوبت‌ها",
    href: "/admin/appointments",
    icon: CalendarDays,
    counter: "pending",
  },
  { label: "مشتریان", href: "/admin/customers", icon: Users },
  { label: "تقویم کاری", href: "/admin/calendar", icon: CalendarRange },
];
const clinic = [
  { label: "خدمات", href: "/admin/services", icon: BriefcaseBusiness },
  { label: "متخصصان", href: "/admin/specialists", icon: UserRoundCog },
];
const insights = [
  { label: "گزارش‌ها", href: "/admin/reports", icon: ChartNoAxesCombined },
  { label: "مالی و پرداخت‌ها", href: "/admin/finance", icon: WalletCards },
];
const settings = [
  { label: "تنظیمات کلینیک", href: "/admin/settings", icon: Settings },
];
const allItems = [
  ...workflow,
  ...clinic,
  ...insights,
  ...settings,
  { label: "اعلان‌ها", href: "/admin/notifications", icon: Bell },
];

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const state = useAdminState();
  const groups = [
    { title: "امروز", items: workflow },
    { title: "کلینیک", items: clinic },
    { title: "دید و بررسی", items: insights },
    { title: "تنظیمات", items: settings },
  ];
  const linkItem = (item: (typeof allItems)[number]) => {
    const Icon = item.icon;
    const count =
      item.href === "/admin/appointments"
        ? state.appointments.filter((entry) => entry.status === "pending")
            .length
        : item.href === "/admin/notifications"
          ? state.notifications.filter((entry) => !entry.isRead).length
          : 0;
    return (
      <NavLink
        key={item.href}
        to={item.href}
        end={item.href === "/admin"}
        onClick={onNavigate}
        className={({ isActive }) =>
          cn(
            "group flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm transition-colors",
            isActive
              ? "bg-[#e9eddf] font-semibold text-[#465139]"
              : "text-[#686d60] hover:bg-[#f4f5ef] hover:text-[#343d2e]",
          )
        }
      >
        {({ isActive }) => (
          <>
            <Icon
              size={17}
              className={
                isActive
                  ? "text-[#72814e]"
                  : "text-[#838777] group-hover:text-[#596445]"
              }
            />
            <span className="flex-1">{item.label}</span>
            {count > 0 && (
              <span className="min-w-5 rounded-full bg-[#dfe5d0] px-1.5 text-center text-[10px] font-semibold text-[#4c5a39]">
                {count.toLocaleString("fa-IR")}
              </span>
            )}
          </>
        )}
      </NavLink>
    );
  };
  return (
    <Sidebar
      className="h-full w-full rounded-none border-0 bg-transparent p-0"
      header={
        <Link to="/admin" className="flex items-center gap-3 py-2">
          <span className="flex size-11 items-center justify-center rounded-[1.1rem] bg-[#394331] text-[#e2e8d2]">
            <Flower2 size={22} strokeWidth={1.7} />
          </span>
          <span>
            <span className="block text-lg font-bold tracking-tight text-[#3d4634]">
              درمارین
            </span>
            <span className="mt-0.5 block text-xs text-[#8b8d7f]">
              مدیریت کلینیک
            </span>
          </span>
        </Link>
      }
      footer={
        <div className="space-y-3">
          <div className="rounded-xl bg-[#f2f3ed] p-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#596445]">
              <Activity size={14} /> نسخه نمایشی
            </div>
            <p className="mt-1 text-[11px] leading-5 text-[#777a6d]">
              اطلاعات ساختگی در این مرورگر ذخیره می‌شوند.
            </p>
          </div>
          <Link
            to="/"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-muted-foreground transition hover:bg-accent"
          >
            <span>بازگشت به سایت</span>
            <ChevronLeft size={16} />
          </Link>
        </div>
      }
    >
      <nav aria-label="بخش‌های پنل" className="space-y-5">
        {groups.map((group) => (
          <SidebarGroup key={group.title} title={group.title}>
            <div className="space-y-1">{group.items.map(linkItem)}</div>
          </SidebarGroup>
        ))}
        <SidebarGroup title="پیام‌ها">
          <div className="space-y-1">
            {linkItem({
              label: "اعلان‌ها",
              href: "/admin/notifications",
              icon: Bell,
            })}
          </div>
        </SidebarGroup>
      </nav>
    </Sidebar>
  );
}

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const state = useAdminState();
  const page =
    allItems.find((item) =>
      item.href === "/admin"
        ? location.pathname === item.href
        : location.pathname.startsWith(item.href),
    )?.label ?? "پنل مدیریت";
  const unread = state.notifications.filter((item) => !item.isRead).length;
  return (
    <div dir="rtl" className="min-h-screen bg-[#f7f8f4] text-[#30382b]">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="بستن منو"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#293124]/45 lg:hidden"
        />
      )}
      <aside className="fixed overflow-y-auto inset-y-0 right-0 z-30 hidden w-[268px] border-l border-[#e5e7df] bg-[#fcfcf8] px-4 py-5 lg:block">
        <Navigation />
      </aside>
      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-[288px] border-l border-[#e5e7df] bg-[#fcfcf8] px-4 py-4 transition-transform duration-300 lg:hidden",
          sidebarOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="mb-2 flex justify-end">
          <button
            aria-label="بستن منو"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 hover:bg-muted"
          >
            <X size={20} />
          </button>
        </div>
        <div className="h-[calc(100%-2.5rem)]">
          <Navigation onNavigate={() => setSidebarOpen(false)} />
        </div>
      </aside>
      <div className="min-h-screen lg:mr-[268px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-[#e8e9e2] bg-[#f7f8f4]/95 px-4 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="باز کردن منو"
              className="rounded-xl border border-[#e2e4dc] bg-white p-2 lg:hidden"
            >
              <Menu size={19} />
            </button>
            <div>
              <h1 className="text-base font-semibold">{page}</h1>
              <p className="mt-0.5 hidden text-xs text-muted-foreground sm:block">
                درمارین <span className="mx-1 text-[#aeb1a2]">/</span> مدیریت
                کلینیک
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-muted-foreground sm:block">
              {new Intl.DateTimeFormat("fa-IR", {
                weekday: "long",
                day: "numeric",
                month: "long",
              }).format(new Date())}
            </span>
            <Link
              to="/admin/notifications"
              aria-label={`${unread} اعلان خوانده‌نشده`}
              className="relative flex size-9 items-center justify-center rounded-full border border-[#e4e6de] bg-white text-[#666d57]"
            >
              <Bell size={17} />
              {unread > 0 && (
                <span className="absolute -left-0.5 -top-0.5 size-2.5 rounded-full border-2 border-white bg-[#b4775d]" />
              )}
            </Link>
            <span
              className="flex size-9 items-center justify-center rounded-full bg-[#dfe5d0] text-sm font-bold text-[#4f5b3e]"
              title="حساب مدیر دمو"
            >
              م
            </span>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
