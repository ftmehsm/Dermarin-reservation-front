import {
    Clock3,
    Mail,
    MapPin,
    Phone,
  } from "lucide-react";
  
  import { CONTACT_INFO } from "./contact-data";
  
  const INFO_ITEMS = [
    {
      id: "address",
      title: "آدرس مجموعه",
      value: CONTACT_INFO.address,
      icon: MapPin,
    },
    {
      id: "phone",
      title: "شماره تماس",
      value: CONTACT_INFO.phone,
      icon: Phone,
    },
    {
      id: "hours",
      title: "ساعت کاری",
      value: CONTACT_INFO.workingHours,
      icon: Clock3,
    },
    {
      id: "email",
      title: "ایمیل",
      value: CONTACT_INFO.email,
      icon: Mail,
    },
  ];
  
  export function ContactInfo() {
    const visibleItems = INFO_ITEMS.filter((item) => item.value);
  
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
  
        {CONTACT_INFO.instagram && (
          <a
            href={CONTACT_INFO.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-3xl border border-border p-5 transition-colors hover:bg-secondary/40"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand">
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
            </span>
  
            <div>
              <p className="font-bold">اینستاگرام درمارین</p>
              <p className="mt-1 text-sm text-muted-foreground">
                دنبال کردن صفحه درمارین
              </p>
            </div>
          </a>
        )}
      </div>
    );
  }