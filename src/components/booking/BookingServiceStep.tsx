import { RadioGroup } from "@/components/ui/radio-group";
import { fa, faNumber } from "@/lib/utils";
import type { PublicService } from "@/lib/public-catalog";

type Props = {
  value: string;
  onChange: (value: string) => void;
  services: PublicService[];
};

export function BookingServiceStep({ value, onChange, services }: Props) {
  return (
    <fieldset>
      <legend className="mb-5 text-lg font-bold">
        چه خدمتی برای پوست و موی خود نیاز دارید؟
      </legend>

      <RadioGroup
        name="service"
        variant="cards"
        value={value}
        onChange={onChange}
        options={services.map((service) => ({
          value: service.id,
          label: service.name,
          description: `${service.priceToman == null ? "پس از مشاوره" : `${faNumber(service.priceToman)} تومان`} · حدود ${fa(service.durationMinutes)} دقیقه`,
        }))}
      />
    </fieldset>
  );
}
