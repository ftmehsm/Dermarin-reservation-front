import { RotateCcw, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DemoResetPanel({ onReset }: { onReset: () => void }) {
  return <aside className="space-y-4 rounded-2xl bg-[#f3f1e8] p-5"><div className="flex size-10 items-center justify-center rounded-full bg-white text-[#716d53]"><RotateCcw size={18} /></div><div><h3 className="font-semibold">بازنشانی داده‌های دمو</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">اطلاعات و تغییرات این مرورگر با داده‌های نمونه اولیه جایگزین می‌شوند.</p></div><Button variant="outline" onClick={onReset}>بازگرداندن نسخه اولیه</Button><div className="flex items-start gap-2 border-t border-[#e1dfd3] pt-4 text-xs leading-5 text-muted-foreground"><ShieldAlert className="mt-0.5 size-4 shrink-0" /><p>این پنل ورود و مجوزدهی واقعی ندارد. برای استفاده عملی، اتصال امن سمت سرور لازم است.</p></div></aside>;
}
