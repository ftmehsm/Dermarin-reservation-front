
import { SlotPicker, type SlotValue } from "@/components/calendar/slot-picker";
import { JALALI_WEEKDAYS, jalaliWeekday } from "@/lib/jalali";
import { BOOKING_HOURS } from "./booking-data";
import { DOCTORS, Photo } from "@/components/sites/clinic-site/shell";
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
  const selectedDoctor = DOCTORS.find((item) => item.id === doctor);

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-5 text-lg font-bold">
          انتخاب پزشک یا متخصص
        </legend>

        <div className="grid gap-3 sm:grid-cols-2">
          {DOCTORS.map((item) => {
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
                <span className="size-12 shrink-0 overflow-hidden rounded-full bg-secondary">
                  <Photo name={item.photo} alt={item.name} />
                </span>

                <span>
                  <span className="block font-semibold">
                    {item.name}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {item.days.join("، ")}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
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
              const weekday = JALALI_WEEKDAYS[jalaliWeekday(date)];

              return weekday !== "جمعه" &&
                !selectedDoctor.days.includes(weekday)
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
