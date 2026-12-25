import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Stethoscope, Sparkles, HeartPulse, Scissors, Droplets, ScanFace, Leaf, Heart, Flower2 } from "lucide-react";
import { apiRequest } from "@/lib/api";
import { publicKeys } from "@/lib/public-queries";
import type { Specialist } from "@/components/specialists/specialists-data";

export type PublicService = { id: string; name: string; category: "skin"|"scalp"|"podology"; description: string; durationMinutes: number; priceToman: number|null };
type ApiSpecialist = { id:string; displayName:string; title?:string; bio?:string; photoUrl?:string; serviceIds:string[] };
const icons = { skin: [Sparkles, ScanFace, Droplets, Flower2, Heart], scalp: [Leaf, Scissors], podology: [HeartPulse] };
export function serviceIcon(category: string, index = 0) { const list = icons[category as keyof typeof icons] ?? icons.skin; return list[index % list.length]; }
const specialistIcon = (title: string) => /مو|موها|سر/.test(title) ? Scissors : /فیشیال|مراقبت/.test(title) ? Sparkles : Stethoscope;

export function usePublicServices() {
  const query = useQuery({
    queryKey: publicKeys.services,
    queryFn: ({ signal }) => apiRequest<PublicService[]>("/public/services", { signal }),
    staleTime: 5 * 60_000,
    gcTime: 30 * 60_000,
  });
  const services = useMemo(() => (query.data ?? []).map(s => ({ ...s, category: s.category.toLowerCase() as PublicService["category"] })), [query.data]);
  return { services, loading: query.isPending, error: query.error?.message ?? "", refetch: query.refetch };
}

export function usePublicCatalog(serviceId?: string) {
  const servicesQuery = usePublicServices();
  const specialistsQuery = useQuery({
    queryKey: [...publicKeys.specialists, serviceId || ""],
    queryFn: ({ signal }) => apiRequest<ApiSpecialist[]>(`/public/specialists${serviceId ? `?serviceId=${encodeURIComponent(serviceId)}` : ""}`, { signal }),
    staleTime: 5 * 60_000,
    gcTime: 30 * 60_000,
  });
  const specialists = useMemo<Specialist[]>(() => (specialistsQuery.data ?? []).map(x => ({
    id:x.id, name:x.displayName, role:x.title??"", photo:x.photoUrl, bio:x.bio??"",
    specialties:servicesQuery.services.filter(s => x.serviceIds?.includes(s.id)).map(s => s.name),
    icon:specialistIcon(x.title??""),
  })), [specialistsQuery.data, servicesQuery.services]);
  return {
    services: servicesQuery.services, specialists,
    loading: servicesQuery.loading || specialistsQuery.isPending,
    error: servicesQuery.error || specialistsQuery.error?.message || "",
    refetch: () => Promise.allSettled([servicesQuery.refetch(), specialistsQuery.refetch()]),
  };
}

export function toServiceCard(service: PublicService, index: number) {
  return { ...service, icon: serviceIcon(service.category,index), categoryLabel: service.category==="skin"?"پوست":service.category==="scalp"?"پوست سر و مو":"پودولوژی", desc:service.description, from:service.priceToman??0, to:service.priceToman??0, min:service.durationMinutes };
}
