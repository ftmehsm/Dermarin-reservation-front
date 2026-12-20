import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { usePublicCatalog } from "@/lib/public-catalog";

export default function SpecialistsSection() {
  const { specialists, loading, error } = usePublicCatalog();
  if (loading || error || specialists.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><span className="text-sm font-semibold text-brand">تیم درمارین</span><h2 className="mt-3 text-3xl font-bold">متخصصان و همراهان شما</h2></div>
        <Link to="/specialists" className="inline-flex items-center gap-2 text-sm font-semibold text-brand">آشنایی با تیم <ArrowLeft size={17} /></Link>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {specialists.slice(0, 4).map((person) => <article key={person.id} className="overflow-hidden rounded-3xl border border-border bg-card">
          <div className="grid aspect-[4/3] place-items-center bg-secondary/60">{person.photo ? <img src={person.photo} alt={person.name} className="size-full object-cover" loading="lazy" /> : <person.icon className="size-12 text-primary" />}</div>
          <div className="p-5"><h3 className="font-bold">{person.name}</h3><p className="mt-2 text-sm text-muted-foreground">{person.role}</p>{person.bio && <p className="mt-3 text-sm leading-7 text-muted-foreground">{person.bio}</p>}</div>
        </article>)}
      </div>
    </section>
  );
}
