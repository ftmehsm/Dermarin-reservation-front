import {
    Sparkles,
    Droplets,
    ScanFace,
    Sprout,
    Sun,
    HeartPulse,
  } from "lucide-react";
  
  export const HOME_SERVICES = [
    {
      id: "facial",
      title: "فیشیال و پاکسازی پوست",
      description:
        "پاکسازی تخصصی، آبرسانی و مراقبت متناسب با نوع پوست.",
      icon: Sparkles,
      href: "/booking?service=facial",
      label: "مراقبت پوست",
    },
    {
      id: "acne",
      title: "مراقبت پوست مستعد آکنه",
      description:
        "بررسی شرایط پوست و انتخاب مسیر مراقبتی متناسب با نیاز آن.",
      icon: ScanFace,
      href: "/booking?service=acne",
      label: "مراقبت تخصصی",
    },
    {
      id: "hydration",
      title: "آبرسانی پوست",
      description:
        "مراقبت با تمرکز بر حفظ رطوبت و تقویت سد دفاعی پوست.",
      icon: Droplets,
      href: "/booking?service=hydration",
      label: "آبرسانی",
    },
    {
      id: "rejuvenation",
      title: "جوانسازی پوست",
      description:
        "خدمات مراقبتی متناسب با شرایط و نیازهای پوست.",
      icon: Sun,
      href: "/booking?service=rejuvenation",
      label: "جوانسازی",
    },
    {
      id: "scalp",
      title: "مراقبت پوست سر و مو",
      description:
        "توجه به نیازهای پوست سر و انتخاب مراقبت مناسب.",
      icon: Sprout,
      href: "/booking?service=scalp",
      label: "اسکالپ و مو",
    },
    {
      id: "consultation",
      title: "مشاوره و آنالیز پوست",
      description:
        "شناخت نوع پوست و دغدغه‌ها برای انتخاب مسیر مراقبتی.",
      icon: HeartPulse,
      href: "/booking?service=consultation",
      label: "مشاوره",
    },
  ];
  
  export const HOME_FAQ = [
    {
      id: "1",
      question: "برای انتخاب خدمات مناسب پوستم از کجا شروع کنم؟",
      answer:
        "بهتر است ابتدا نوع پوست و دغدغه‌های اصلی‌تان بررسی شود. پس از مشاوره، خدمات متناسب با شرایط پوست پیشنهاد می‌شود.",
    },
    {
      id: "2",
      question: "آیا قبل از فیشیال به مشاوره نیاز دارم؟",
      answer:
        "اگر برای اولین بار مراجعه می‌کنید یا حساسیت و التهاب پوستی دارید، ارزیابی اولیه به انتخاب مراقبت مناسب کمک می‌کند.",
    },
    {
      id: "3",
      question: "مدت زمان هر جلسه چقدر است؟",
      answer:
        "مدت زمان جلسه به نوع خدمت بستگی دارد و هنگام رزرو باید نمایش داده شود.",
    },
    {
      id: "4",
      question: "چطور نوبتم را تغییر بدهم؟",
      answer:
        "از بخش پیگیری نوبت یا راه ارتباطی کلینیک درخواست تغییر زمان را ثبت کنید.",
    },
  ];