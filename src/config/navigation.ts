export const NAV = [
    { href: "/", label: "خانه" },
    { href: "/services", label: "خدمات پوست و مو" },
    { href: "/about", label: "درباره درمارین" },
    { href: "/specialists", label: "متخصصان" },
    { href: "/contact", label: "تماس با ما" },
  ] as const;
  
  export const FOOTER_NAV = [
    ...NAV,
    { href: "/booking", label: "رزرو نوبت" },
    { href: "/booking/track", label: "پیگیری نوبت" },
  ] as const;
