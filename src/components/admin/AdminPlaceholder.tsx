
type Props = {
    title: string;
    description: string;
  };
  
  export default function AdminPlaceholder({
    title,
    description,
  }: Props) {
    return (
      <section className="rounded-2xl border border-border bg-white p-8">
        <h2 className="text-lg font-bold">{title}</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          {description}
        </p>
        <p className="mt-6 rounded-xl bg-secondary/50 p-4 text-sm">
          این بخش در حال پیاده‌سازی است.
        </p>
      </section>
    );
  }
  