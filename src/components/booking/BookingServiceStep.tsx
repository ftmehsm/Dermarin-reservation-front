
import { RadioGroup } from "@/components/ui/radio-group";
import { fa, faNumber } from "@/lib/utils";
import { SERVICES } from "@/components/services/const/services-data";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function BookingServiceStep({ value, onChange }: Props) {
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
        options={SERVICES.map((service) => ({
          value: service.id,
          label: service.name,
          description: `از ${faNumber(service.from)} تومان · حدود ${fa(service.min)} دقیقه`,
        }))}
      />
    </fieldset>
  );
}
