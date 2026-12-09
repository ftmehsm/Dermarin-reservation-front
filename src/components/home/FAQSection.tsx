import { useState } from "react";
import { Plus } from "lucide-react";
import { HOME_FAQ } from "./home-data";

export default function FAQSection() {
  const [active, setActive] = useState<string | null>("1");

  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.5fr]">

      <div>
        <span className="text-sm font-semibold text-brand">
          پاسخ پرسش‌ها
        </span>

        <h2 className="mt-3 text-3xl font-bold">
          سؤالات پرتکرار
        </h2>

        <p className="mt-5 text-sm leading-9 text-muted-foreground">
          پاسخ پرسش‌های رایج درباره خدمات و فرایند رزرو نوبت
          در درمارین.
        </p>
      </div>

      <div className="space-y-3">
        {HOME_FAQ.map((item) => {
          const isOpen = active === item.id;

          return (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              <button
                type="button"
                onClick={() =>
                  setActive(isOpen ? null : item.id)
                }
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-5 text-right"
              >
                <span className="text-sm font-semibold">
                  {item.question}
                </span>

                <Plus
                  size={20}
                  className={`shrink-0 text-brand transition-transform ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-border px-5 py-4">
                  <p className="text-sm leading-8 text-muted-foreground">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </section>
  );
}