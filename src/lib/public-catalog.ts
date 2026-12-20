import { useEffect, useState } from "react";
import { Stethoscope, Sparkles, HeartPulse, Scissors, Droplets, ScanFace, Leaf, Heart, Flower2 } from "lucide-react";
import { apiRequest } from "@/lib/api";
import type { Specialist } from "@/components/specialists/specialists-data";

export type PublicService = { id: string; name: string; category: "skin"|"scalp"|"podology"; description: string; durationMinutes: number; priceToman: number|null };
type ApiSpecialist = { id:string; displayName:string; title?:string; bio?:string; photoUrl?:string; serviceIds:string[] };
const icons = { skin: [Sparkles, ScanFace, Droplets, Flower2, Heart], scalp: [Leaf, Scissors], podology: [HeartPulse] };
export function serviceIcon(category: string, index = 0) { const list = icons[category as keyof typeof icons] ?? icons.skin; return list[index % list.length]; }
const specialistIcon = (title: string) => /مو|موها|سر/.test(title) ? Scissors : /فیشیال|مراقبت/.test(title) ? Sparkles : Stethoscope;
export function usePublicCatalog(serviceId?: string) {
  const [services,setServices]=useState<PublicService[]>([]);
  const [specialists,setSpecialists]=useState<Specialist[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  useEffect(()=>{
    let active=true;setLoading(true);setError("");
    Promise.all([apiRequest<PublicService[]>("/public/services"),apiRequest<ApiSpecialist[]>(`/public/specialists${serviceId?`?serviceId=${encodeURIComponent(serviceId)}`:""}`)])
      .then(([ss,sp])=>{if(!active)return;const normalized=ss.map(s=>({...s,category:s.category.toLowerCase() as PublicService["category"]}));setServices(normalized);setSpecialists(sp.map(x=>({id:x.id,name:x.displayName,role:x.title??"",photo:x.photoUrl,bio:x.bio??"",specialties:normalized.filter(s=>x.serviceIds?.includes(s.id)).map(s=>s.name),icon:specialistIcon(x.title??"")})));})
      .catch(e=>{if(active)setError(e instanceof Error?e.message:"دریافت اطلاعات ناموفق بود.");})
      .finally(()=>{if(active)setLoading(false);});
    return ()=>{active=false;};
  },[serviceId]);
  return {services,specialists,loading,error};
}

export function toServiceCard(service: PublicService, index: number) {
  return { ...service, icon: serviceIcon(service.category,index), categoryLabel: service.category==="skin"?"پوست":service.category==="scalp"?"پوست سر و مو":"پودولوژی", desc:service.description, from:service.priceToman??0, to:service.priceToman??0, min:service.durationMinutes };
}
