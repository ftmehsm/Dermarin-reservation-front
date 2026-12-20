"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Stepper } from "@/components/ui/stepper";

import { formatJalali } from "@/lib/jalali";
import { formatTime } from "@/lib/calendar-utils";

import { usePublicCatalog } from "@/lib/public-catalog";

import {  
  BOOKING_STEPS,
  INITIAL_BOOKING_DATA,
  type BookingFormData,
} from "@/components/booking/booking-data";

import { BookingServiceStep } from "@/components/booking/BookingServiceStep";
import { BookingScheduleStep } from "@/components/booking/BookingScheduleStep";
import { BookingDetailsStep } from "@/components/booking/BookingDetailsStep";
import { BookingSummary } from "@/components/booking/BookingSummary";
import { BookingSuccess } from "@/components/booking/BookingSuccess";
import { useSearchParams } from "react-router";

type BookingResponse = {
  trackingCode: string;
};

type BookingPageProps = {
  onSubmitBooking: (data: BookingFormData) => Promise<BookingResponse>;
};

export function BookingPage({ onSubmitBooking }: BookingPageProps) {
  const [step, setStep] = useState(0);
  const [searchParams] = useSearchParams();
  const [bookingServiceId, setBookingServiceId] = useState(searchParams.get("service") ?? "");
  const { services, specialists, loading: catalogLoading, error: catalogError } = usePublicCatalog(bookingServiceId);

  const [booking, setBooking] = useState<BookingFormData>(() => ({
    ...INITIAL_BOOKING_DATA,
    serviceId: searchParams.get("service") ?? "",
  }));
  const [phoneOk, setPhoneOk] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [trackingCode, setTrackingCode] = useState<string | null>(null);
  const selectedService = services.find(
    (item) => item.id === booking.serviceId,
  );

  const selectedDoctor = specialists.find((item) => item.id === booking.doctorId);

  useEffect(() => {
    //go to the top of the page
    window.scrollTo(0, 0);
  }, []);

  function updateBooking<K extends keyof BookingFormData>(
    key: K,
    value: BookingFormData[K],
  ) {
    setBooking((current) => ({
      ...current,
      [key]: value,
    }));
  }

  const canContinue =
    step === 0
      ? Boolean(booking.serviceId) && !catalogLoading && !catalogError
      : step === 1
        ? Boolean(booking.doctorId && booking.slot) && !catalogLoading && !catalogError
        : booking.name.trim().length > 1 &&
          phoneOk &&
          booking.phone.trim().length > 0;

  function handleNext() {
    if (!canContinue) return;

    setError("");

    if (step < 2) {
      setStep((current) => current + 1);
    }
  }

  function handleBack() {
    setError("");
    setStep((current) => Math.max(0, current - 1));
  }

  async function handleSubmit() {
    if (!canContinue || isSubmitting) return;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await onSubmitBooking(booking);

      setTrackingCode(response.trackingCode);
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "ثبت درخواست با مشکل مواجه شد. دوباره تلاش کنید.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (trackingCode && selectedService && selectedDoctor && booking.slot) {
    return (
      <BookingSuccess
        serviceName={selectedService.name}
        doctorName={selectedDoctor.name}
        date={formatJalali(booking.slot.start, {
          weekday: true,
        })}
        time={formatTime(booking.slot.start)}
        trackingCode={trackingCode}
      />
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14">
      <div className="max-w-2xl">
        <p className="mb-3 text-sm font-medium text-primary">Dermarin Clinic</p>

        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          رزرو نوبت آنلاین
        </h1>

        <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
          خدمت موردنظرتان را انتخاب کنید و زمان مراجعه خود را رزرو کنید.
        </p>
      </div>

      <Stepper
        steps={BOOKING_STEPS}
        current={step}
        className="mt-8 max-w-2xl"
      />

      <div className="mt-9 grid items-start gap-6 lg:grid-cols-[1fr_19rem] lg:gap-8">
        <div className="min-w-0 rounded-3xl border border-border bg-card p-5 sm:p-7">
          {step === 0 && (
            <>
            {catalogLoading && <p className="mb-4 text-sm text-muted-foreground">در حال دریافت فهرست خدمات…</p>}
            {catalogError && <p role="alert" className="mb-4 text-sm text-destructive">{catalogError}</p>}
            <BookingServiceStep
              services={services}
              value={booking.serviceId}
              onChange={(value) => {
                updateBooking("serviceId", value);
                updateBooking("slot", null);
                updateBooking("doctorId", "");
                setBookingServiceId(value);
              }}
            />
            </>
          )}

          {step === 1 && (
            <>
            {catalogError && <p role="alert" className="mb-4 text-sm text-destructive">{catalogError}</p>}
            <BookingScheduleStep
              serviceId={booking.serviceId}
              duration={selectedService?.durationMinutes ?? 0}
              specialists={specialists}
              doctor={booking.doctorId}
              slot={booking.slot}
              onDoctorChange={(value) => {
                updateBooking("doctorId", value);
                updateBooking("slot", null);
              }}
              onSlotChange={(value) => {
                updateBooking("slot", value);
              }}
            />
            </>
          )}

          {step === 2 && (
            <BookingDetailsStep
              name={booking.name}
              phone={booking.phone}
              note={booking.note}
              phoneOk={phoneOk}
              onNameChange={(value) => updateBooking("name", value)}
              onPhoneChange={(value, valid) => {
                updateBooking("phone", value);
                setPhoneOk(valid);
              }}
              onNoteChange={(value) => updateBooking("note", value)}
            />
          )}

          {error && (
            <p
              role="alert"
              className="mt-5 rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
            >
              {error}
            </p>
          )}

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-6">
            <Button
              type="button"
              variant="ghost"
              onClick={handleBack}
              disabled={step === 0 || isSubmitting}
            >
              <ArrowRight className="ml-1 size-4" />
              مرحله قبل
            </Button>

            {step < 2 ? (
              <Button
                type="button"
                onClick={handleNext}
                disabled={!canContinue}
                className="rounded-full px-6"
              >
                مرحله بعد
                <ArrowLeft className="mr-1 size-4" />
              </Button>
            ) : (
              <Button
                type="button"
                onClick={handleSubmit}
                disabled={!canContinue || isSubmitting}
                className="rounded-full px-6"
              >
                {isSubmitting ? "در حال ثبت..." : "ثبت درخواست نوبت"}
              </Button>
            )}
          </div>
        </div>

        <BookingSummary booking={booking} currentStep={step} services={services} specialists={specialists} />
      </div>
    </section>
  );
}
