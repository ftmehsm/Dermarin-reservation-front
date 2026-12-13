
import { SlotPicker, type SlotValue } from "@/components/calendar/slot-picker";
import { JALALI_WEEKDAYS, jalaliWeekday } from "@/lib/jalali";
import { BOOKING_HOURS } from "./booking-data";
import { SPECIALISTS } from "@/components/specialists/specialists-data";
import { Photo } from "@/components/shared/Photo";
import { cn } from "@/lib/utils";

type Props = {
  doctor: string;
  slot: SlotValue;
  onDoctorChange: (id: string) => void;
  onSlotChange: (slot: SlotValue) => void;
  busy: (key: string) => { start: Date; end: Date }[];
};

export function BookingScheduleStep({
  doctor,
  slot,
  onDoctorChange,
  onSlotChange,
  busy,
}: Props) {
  const selectedDoctor = SPECIALISTS.find(
    (item) => item.id === doctor
  );

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-5 text-lg font-bold">
          انتخاب پزشک یا متخصص
        </legend>

        {SPECIALISTS.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {SPECIALISTS.map((item) => {
              const selected = doctor === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    onDoctorChange(item.id);
                    onSlotChange(null);
                  }}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border p-4 text-start transition-all",
                    selected
                      ? "border-primary bg-primary/5 ring-1 ring-primary"
                      : "border-border hover:border-primary/40 hover:bg-secondary/40"
                  )}
                >
                  <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary">
                    {item.photo ? (
                      <Photo
                        name={item.photo}
                        alt={item.name}
                      />
                    ) : (
                      <span className="text-sm font-bold text-muted-foreground">
                        {item.name.slice(0, 1)}
                      </span>
                    )}
                  </span>

                  <span className="min-w-0">
                    <span className="block font-semibold">
                      {item.name}
                    </span>

                    <span className="mt-1 block text-xs text-muted-foreground">
                      {item.days?.join("، ") || "روزهای حضور مشخص نشده"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="rounded-xl bg-secondary/50 p-4 text-sm text-muted-foreground">
            اطلاعات پزشکان و متخصصان هنوز ثبت نشده است.
          </p>
        )}
      </fieldset>

      <div>
        <h3 className="mb-4 text-lg font-bold">
          انتخاب روز و ساعت مراجعه
        </h3>

        {selectedDoctor ? (
          <SlotPicker
            key={doctor}
            value={slot}
            onChange={onSlotChange}
            duration={45}
            hours={BOOKING_HOURS}
            closedReason={(date) => {
              const weekday =
                JALALI_WEEKDAYS[jalaliWeekday(date)];

              return weekday !== "جمعه" &&
                !selectedDoctor.days?.includes(weekday)
                ? `${selectedDoctor.name} روزهای ${weekday} در کلینیک حضور ندارند.`
                : null;
            }}
            busy={busy}
            days={21}
          />
        ) : (
          <p className="rounded-xl bg-secondary/50 p-4 text-sm text-muted-foreground">
            ابتدا پزشک یا متخصص موردنظر را انتخاب کنید.
          </p>
        )}
      </div>
    </div>
  );
}
