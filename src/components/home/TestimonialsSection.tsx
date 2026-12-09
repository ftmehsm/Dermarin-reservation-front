type Testimonial = {
    id: string;
    name: string;
    text: string;
    service?: string;
  };
  
  const testimonials: Testimonial[] = [];
  
  export default function TestimonialsSection() {
    if (testimonials.length === 0) return null;
  
    return (
      <section className="bg-card/60 py-20">
        <div className="mx-auto max-w-7xl px-6">
  
          <div className="text-center">
            <span className="text-sm font-semibold text-brand">
              تجربه مراجعین
            </span>
  
            <h2 className="mt-3 text-3xl font-bold">
              تجربه‌های واقعی از درمارین
            </h2>
          </div>
  
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.id}
                className="rounded-3xl border border-border bg-card p-7"
              >
                <blockquote className="text-sm leading-9 text-muted-foreground">
                  «{item.text}»
                </blockquote>
  
                <figcaption className="mt-6 border-t border-border pt-5">
                  <p className="font-bold">{item.name}</p>
  
                  {item.service && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      {item.service}
                    </p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
  
        </div>
      </section>
    );
  }