"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/api";

type FormStatus = "idle" | "loading" | "success" | "error";

async function submitContactMessage(data: {
  name: string;
  phone: string;
  message: string;
}) {
  return apiRequest<{ status: string }>("/public/contact-messages", { method: "POST", body: JSON.stringify({ name: data.name, mobile: data.phone, message: data.message }) });
}

export function ContactForm() {
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [phoneOk, setPhoneOk] = React.useState(false);
  const [status, setStatus] = React.useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = React.useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!phoneOk || !name.trim() || !message.trim()) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      await submitContactMessage({
        name: name.trim(),
        phone,
        message: message.trim(),
      });

      setStatus("success");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "ارسال پیام انجام نشد.");
      setStatus("error");
    }
  }

  return (
    <div className="rounded-[2rem] border border-border bg-card p-6 sm:p-9">
      <div className="max-w-lg">
        <span className="text-sm font-bold text-brand">
          ارتباط با درمارین
        </span>

        <h2 className="mt-3 text-2xl font-black sm:text-3xl">
          پیام خود را برای ما بنویسید
        </h2>

        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          برای دریافت اطلاعات بیشتر درباره خدمات، مراقبت‌های پوستی یا
          سایر پرسش‌ها، پیام خود را ثبت کنید.
        </p>
      </div>

      {status === "success" ? (
        <div
          role="status"
          className="mt-8 flex items-start gap-3 rounded-2xl bg-success/10 p-5 text-success"
        >
          <CheckCircle2 className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-bold">پیام شما با موفقیت ثبت شد.</p>
            <p className="mt-1 text-sm">
              درخواست شما دریافت شده است.
            </p>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-5 sm:grid-cols-2"
        >
          <Field label="نام و نام خانوادگی" htmlFor="contact-name">
            <Input
              id="contact-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="نام خود را وارد کنید"
              autoComplete="name"
              required
            />
          </Field>

          <Field label="شماره موبایل" htmlFor="contact-phone">
            <PhoneInput
              id="contact-phone"
              onChange={(value, valid) => {
                setPhone(value);
                setPhoneOk(valid);
              }}
            />
          </Field>

          <Field
            label="متن پیام"
            htmlFor="contact-message"
            className="sm:col-span-2"
          >
            <Textarea
              id="contact-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="پیام خود را بنویسید..."
              rows={5}
              maxLength={500}
              showCount
              required
            />
          </Field>

          {status === "error" && (
            <p role="alert" className="text-sm text-destructive sm:col-span-2">
              {errorMessage}
            </p>
          )}

          <Button
            type="submit"
            size="lg"
            disabled={
              !phoneOk ||
              !name.trim() ||
              !message.trim() ||
              status === "loading"
            }
            className="h-12 rounded-full sm:col-span-2"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                در حال ارسال...
              </>
            ) : (
              <>
                <Send className="size-4" />
                ارسال پیام
              </>
            )}
          </Button>
        </form>
      )}
    </div>
  );
}
