import type { LucideIcon } from "lucide-react";
import {
  Stethoscope,
  Sparkles,
  HeartPulse,
  Scissors,
} from "lucide-react";

export type Specialist = {
  id: string;
  name: string;
  role: string;
  photo?: string;
  bio: string;
  specialties: string[];
  experience?: string;
  days?: string[];
  icon: LucideIcon;
};

export const SPECIALIST_CATEGORIES = [
  {
    id: "skin",
    title: "متخصص پوست و مو",
    description: "ارزیابی و بررسی تخصصی وضعیت پوست و مو",
    icon: Stethoscope,
  },
  {
    id: "facial",
    title: "کارشناس فیشیال",
    description: "ارائه خدمات پاکسازی و مراقبت تخصصی پوست",
    icon: Sparkles,
  },
  {
    id: "care",
    title: "کارشناس مراقبت پوست",
    description: "طراحی روتین و همراهی در مسیر مراقبت از پوست",
    icon: HeartPulse,
  },
  {
    id: "hair",
    title: "کارشناس مراقبت مو",
    description: "ارائه خدمات مراقبتی مرتبط با پوست سر و مو",
    icon: Scissors,
  },
];

export const SPECIALISTS: Specialist[] = [];

/*
نمونه ساختار ثبت اطلاعات واقعی:

{
  id: "specialist-1",
  name: "نام و نام خانوادگی",
  role: "عنوان تخصصی",
  photo: "/images/dermarin/specialist-1.jpg",
  bio: "معرفی کوتاه و تأییدشده متخصص",
  specialties: ["حوزه تخصصی اول", "حوزه تخصصی دوم"],
  experience: "۵ سال",
  days: ["شنبه", "دوشنبه", "چهارشنبه"],
  icon: Stethoscope,
}
*/