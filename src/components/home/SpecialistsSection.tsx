type Specialist = {
    id: string;
    name: string;
    role: string;
    image: string;
    bio?: string;
  };
  
  const specialists: Specialist[] = [];
  
  export default function SpecialistsSection() {
    if (specialists.length === 0) return null;
  
    return (
      <section className="mx-auto max-w-7xl px-6 py-20">
  
        <div className="text-center">
          <span className="text-sm font-semibold text-brand">
            تیم درمارین
          </span>
  
          <h2 className="mt-3 text-3xl font-bold">
            متخصصان و همراهان شما
          </h2>
        </div>
  
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {specialists.map((person) => (
            <article
              key={person.id}
              className="overflow-hidden rounded-3xl border border-border bg-card"
            >
              <img
                src={person.image}
                alt={person.name}
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
  
              <div className="p-5">
                <h3 className="font-bold">{person.name}</h3>
  
                <p className="mt-2 text-sm text-muted-foreground">
                  {person.role}
                </p>
  
                {person.bio && (
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {person.bio}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
  
      </section>
    );
  }