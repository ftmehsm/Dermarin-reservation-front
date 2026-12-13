import { cn } from "@/lib/utils";

type PhotoProps = {
  name: string;
  alt: string;
  className?: string;
  eager?: boolean;
};

export function Photo({
  name,
  alt,
  className,
  eager = false,
}: PhotoProps) {
  return (
    <img
      src={`/images/dermarin/${name}.webp`}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cn("block size-full object-cover", className)}
    />
  );
}