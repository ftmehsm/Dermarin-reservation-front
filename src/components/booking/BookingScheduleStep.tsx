import { useMemo, useState } from "react";
import { apiRequest } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";
import { publicKeys } from "@/lib/public-queries";
import { formatJalali } from "@/lib/jalali";
import { formatTime } from "@/lib/calendar-utils";
import { cn } from "@/lib/utils";
import type { SlotValue } from "@/components/calendar/slot-picker";
import type { Specialist } from "@/components/specialists/specialists-data";

type Props = { serviceId:string; duration:number; specialists:Specialist[]; doctor:string; slot:SlotValue; onDoctorChange:(id:string)=>void; onSlotChange:(slot:SlotValue)=>void };
type SlotDto={startsAt:string;endsAt:string};
const dayKey=(date:Date)=>{const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tehran",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(date);const value=Object.fromEntries(parts.map(part=>[part.type,part.value]));return `${value.year}-${value.month}-${value.day}`};
export function BookingScheduleStep({serviceId,duration,specialists,doctor,slot,onDoctorChange,onSlotChange}:Props){
 const [day,setDay]=useState(()=>dayKey(new Date()));
 const availability=useQuery({
   queryKey:[...publicKeys.availability,serviceId,doctor,day],
   queryFn:({signal})=>apiRequest<SlotDto[]>(`/public/availability?serviceId=${encodeURIComponent(serviceId)}&specialistId=${encodeURIComponent(doctor)}&from=${day}&to=${day}`,{signal}),
   enabled:Boolean(serviceId && doctor),
   staleTime:45_000,
   gcTime:5*60_000,
   refetchOnMount:"always",
 });
 const slots=availability.data??[];
 const loading=availability.isFetching;
 const error=availability.error?.message??"";
 const days=useMemo(()=>Array.from({length:21},(_,i)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+i);return d}),[]);
 const selected=specialists.find(x=>x.id===doctor);

 return <div className="space-y-7"><fieldset><legend className="mb-4 text-lg font-bold">انتخاب پزشک یا متخصص</legend>{specialists.length?<div className="grid gap-3 sm:grid-cols-2">{specialists.map(item=><button key={item.id} type="button" aria-pressed={doctor===item.id} onClick={()=>{onDoctorChange(item.id);onSlotChange(null)}} className={cn("flex items-center gap-3 rounded-2xl border p-4 text-start",doctor===item.id?"border-primary bg-primary/5":"border-border hover:bg-secondary/40")}><span className="grid size-12 place-items-center overflow-hidden rounded-full bg-secondary">{item.photo?<img src={item.photo} alt={item.name} className="size-full object-cover"/>:<item.icon className="size-6 text-primary"/>}</span><span><b className="block">{item.name}</b><span className="text-xs text-muted-foreground">{item.role}</span></span></button>)}</div>:<p className="rounded-xl bg-secondary/50 p-4 text-sm text-muted-foreground">برای این خدمت متخصص فعالی ثبت نشده است.</p>}</fieldset>
 <section><h3 className="mb-4 text-lg font-bold">انتخاب روز و ساعت مراجعه</h3>{!selected?<p className="rounded-xl bg-secondary/50 p-4 text-sm text-muted-foreground">ابتدا متخصص را انتخاب کنید.</p>:<><div className="flex gap-2 overflow-x-auto pb-2">{days.map(d=><button key={dayKey(d)} type="button" onClick={()=>{setDay(dayKey(d));onSlotChange(null)}} className={cn("min-w-16 rounded-xl border px-2 py-2 text-center text-xs",day===dayKey(d)?"border-primary bg-primary text-primary-foreground":"border-border hover:bg-accent")}><span className="block">{formatJalali(d,{weekday:true}).split("،")[0]}</span><span>{formatJalali(d)}</span></button>)}</div>{loading?<p className="p-4 text-sm text-muted-foreground">در حال دریافت زمان‌های آزاد…</p>:error?<p role="alert" className="p-4 text-sm text-destructive">{error}</p>:slots.length?<div className="grid grid-cols-3 gap-2 sm:grid-cols-4">{slots.map(s=>{const start=new Date(s.startsAt),end=new Date(s.endsAt),active=slot?.start.getTime()===start.getTime();return <button key={s.startsAt} type="button" aria-pressed={active} onClick={()=>onSlotChange(active?null:{start,end})} className={cn("rounded-xl border px-3 py-2 text-sm",active?"border-primary bg-primary text-primary-foreground":"border-border hover:bg-accent")}>{formatTime(start)}</button>})}</div>:<p className="rounded-xl bg-secondary/50 p-4 text-sm text-muted-foreground">برای این روز زمان آزادی ثبت نشده است.</p>}<p className="mt-3 text-xs text-muted-foreground">مدت این نوبت {duration.toLocaleString("fa-IR")} دقیقه است. زمان‌های آزاد ممکن است تا ثبت نهایی تغییر کنند.</p></>}</section></div>
}
