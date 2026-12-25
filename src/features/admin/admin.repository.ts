import type { AdminState, AdminService, AdminSpecialist, Appointment, AppointmentStatus, Customer, AdminSettings } from "@/types/admin";
import { apiRequest, apiErrorMessage, ApiError } from "@/lib/api";
import { invalidateCatalog, invalidateAvailability, queryClient, publicKeys } from "@/lib/public-queries";

const empty: AdminState = { appointments: [], customers: [], specialists: [], services: [], payments: [], notifications: [], settings: { clinicName: "", phone: "", address: "", openingTime: "", closingTime: "", closedDays: [], cancellationPolicy: "", onlineBookingEnabled: false } };
let state = empty;
let loaded = false;
let pending: Promise<AdminState> | null = null;
const emit = () => window.dispatchEvent(new Event("dermarin-admin-change"));
const fail = (error: unknown) => { window.dispatchEvent(new CustomEvent("dermarin-admin-error", { detail: apiErrorMessage(error) })); };
const run = async <T,>(action: () => Promise<T>): Promise<T> => {
  try { const result = await action(); await refresh(); return result; }
  catch (error) { fail(error); throw error; }
};

async function fetchAll<T>(path: string): Promise<T[]> {
  const pageSize = 100;
  const items: T[] = [];
  for (let page = 0; ; page += 1) {
    const batch = await apiRequest<T[]>(`${path}${path.includes("?") ? "&" : "?"}page=${page}&size=${pageSize}`);
    items.push(...batch);
    if (batch.length < pageSize) return items;
  }
}

type Svc = Record<string, unknown> & { id: string; name: string; category: AdminService["category"] };
type Sp = Record<string, unknown> & { id: string };
function svc(x: Svc, specialists: AdminSpecialist[]): AdminService {
  return { id: x.id, name: x.name, category: x.category, description: String(x.description ?? ""), durationMinutes: Number(x.durationMinutes ?? x.duration_minutes ?? 0), price: (x.priceToman ?? x.price_toman ?? undefined) as number|undefined, specialistIds: specialists.filter(s => s.serviceIds.includes(x.id)).map(s => s.id), isActive: Boolean(x.active ?? x.is_active), onlineBookingEnabled: Boolean(x.onlineBooking ?? x.online_booking), createdAt: String(x.createdAt ?? x.created_at ?? ""), updatedAt: String(x.updatedAt ?? x.updated_at ?? "") };
}
function specialist(x: Sp): AdminSpecialist {
  const raw=x as Sp&Record<string,unknown>;
  return { id: x.id, name: String(raw.displayName??raw.display_name??""), role: String(raw.title??""), bio: String(raw.bio??""), photo: String(raw.photoUrl??raw.photo_url??"")||undefined, serviceIds: (raw.serviceIds as string[]|undefined) ?? [], isActive: Boolean(raw.active), createdAt: String(raw.createdAt??raw.created_at??""), updatedAt: String(raw.updatedAt??raw.updated_at??"") };
}
function appointment(x: Record<string, unknown>, history: Appointment["statusHistory"] = []): Appointment {
  const get = (camel: string, snake: string) => x[camel] ?? x[snake];
  return { id: String(x.id), customerId: String(get("customerId", "customer_id") ?? ""), serviceId: String(get("serviceId", "service_id") ?? ""), specialistId: String(get("specialistId", "specialist_id") ?? ""), startAt: String(get("startsAt", "starts_at") ?? ""), endAt: String(get("endsAt", "ends_at") ?? ""), status: String(x.status ?? "PENDING").toLowerCase() as AppointmentStatus, price: (get("priceSnapshot", "price_snapshot") as number | null) ?? undefined, customerNote: (get("customerNote", "customer_note") as string | null) ?? undefined, internalNote: (get("internalNote", "internal_note") as string | null) ?? undefined, cancellationReason: (get("cancellationReason", "cancellation_reason") as string | null) ?? undefined, statusHistory: history, createdAt: String(get("createdAt", "created_at") ?? ""), updatedAt: String(get("updatedAt", "updated_at") ?? "") };
}

async function loadAdminState() {
  const [rawServices, rawSpecialists, rawAppointments, rawCustomers, rawPayments, rawNotifications, rawSettings] = await Promise.all([
    apiRequest<Svc[]>("/admin/services"), apiRequest<Sp[]>("/admin/specialists"), fetchAll<Record<string, unknown>>("/admin/appointments"), fetchAll<Record<string, unknown>>("/admin/customers"), apiRequest<Record<string, unknown>[]>("/admin/payments"), apiRequest<Record<string, unknown>[]>("/admin/notifications"), apiRequest<Record<string, unknown>>("/admin/settings"),
  ]);
  const specialists = rawSpecialists.map(specialist);
  state = {
    services: rawServices.map(x => svc({ ...x, category: String(x.category).toLowerCase() as AdminService["category"] }, specialists)), specialists,
    appointments: rawAppointments.map(x => appointment(x)),
    customers: rawCustomers.map(x => { const now = String(x.created_at ?? ""); return { id: String(x.id), firstName: String(x.first_name ?? x.firstName ?? ""), lastName: String(x.last_name ?? x.lastName ?? ""), phone: String(x.mobile ?? ""), email: (x.email as string | null) ?? undefined, notes: (x.internal_note as string|null)??undefined, createdAt: now, updatedAt: String(x.updated_at??now) }; }),
    payments: rawPayments.map(x => { const now = String(x.created_at ?? ""); const amount = Number(x.amount_toman ?? 0); const status = String(x.status ?? "RECORDED").toLowerCase(); return { id: String(x.id), appointmentId: String(x.appointment_id), amount, paidAmount: amount, status: (status === "refunded" ? "refunded" : "paid") as "paid"|"refunded", method: String(x.method ?? ""), createdAt: now, updatedAt: now }; }),
    notifications: rawNotifications.map(x => ({ id: String(x.id), title: String(x.title), description: String(x.message ?? ""), type: "appointment" as const, isRead: Boolean(x.read_at), createdAt: String(x.created_at ?? "") })),
    settings: (()=>{const hours=(rawSettings.workingHours as Array<{weekday:number;starts:string;ends:string}>|undefined)??[];const names=["شنبه","یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه"],iso=[6,7,1,2,3,4,5];const times=hours.map(h=>({start:String(h.starts).slice(0,5),end:String(h.ends).slice(0,5)}));const sortedEnds=times.map(t=>t.end).sort();return {clinicName:String(rawSettings.clinic_name??""),phone:String(rawSettings.phone??""),address:String(rawSettings.address??""),openingTime:times.map(t=>t.start).sort()[0]??"",closingTime:sortedEnds[sortedEnds.length-1]??"",closedDays:names.filter((_,i)=>!hours.some(h=>h.weekday===iso[i])),cancellationPolicy:String(rawSettings.cancellation_policy??""),onlineBookingEnabled:Boolean(rawSettings.online_booking)}})(),
  };
  loaded = true;
  emit();
  return state;
}
export function refresh() {
  if (!pending) pending = loadAdminState().finally(() => { pending = null; });
  return pending;
}
export function ensureAdminState() {
  return loaded ? Promise.resolve(state) : refresh();
}
export function resetAdminState() {
  queryClient.clear();
  loaded = false;
  state = empty;
  emit();
}
export const getAdminState = () => state;
const serviceBody = (x: Partial<AdminService>) => ({ name:x.name, category:x.category, description:x.description, durationMinutes:x.durationMinutes, priceToman:x.price ?? null, active:x.isActive, onlineBooking:x.onlineBookingEnabled });
const specialistBody = (x: Partial<AdminSpecialist>) => ({ displayName:x.name, title:x.role, bio:x.bio, photoUrl:x.photo, active:x.isActive });

const runCatalog = <T,>(action: () => Promise<T>) => run(async () => {
  const result = await action();
  invalidateCatalog();
  return result;
});
const runAvailability = <T,>(action: () => Promise<T>) => run(async () => {
  const result = await action();
  invalidateAvailability();
  return result;
});
export const adminRepository = {
 getState: getAdminState,
 getCustomers: () => state.customers,
 createCustomer: (x: Omit<Customer,"id"|"createdAt"|"updatedAt">) => run(async()=>apiRequest("/admin/customers",{method:"POST",body:JSON.stringify({firstName:x.firstName,lastName:x.lastName,mobile:x.phone,email:x.email||null,notes:x.notes||null})})),
 updateCustomer: (id:string,x:Partial<Customer>) => run(async()=>apiRequest(`/admin/customers/${id}`,{method:"PUT",body:JSON.stringify({firstName:x.firstName,lastName:x.lastName,mobile:x.phone,email:x.email||null,notes:x.notes||null})})),
 deleteCustomer: (id:string) => run(async()=>apiRequest(`/admin/customers/${id}`,{method:"DELETE"})),
 getServices: () => state.services,
 createService: (x:Omit<AdminService,"id"|"createdAt"|"updatedAt">) => runCatalog(async()=>{const id=await apiRequest<string>("/admin/services",{method:"POST",body:JSON.stringify(serviceBody(x))});const all=await apiRequest<Array<{id:string;serviceIds:string[]}>>("/admin/specialists");for(const sp of all){const ids=sp.serviceIds??[];await apiRequest(`/admin/specialists/${sp.id}/services`,{method:"POST",body:JSON.stringify(x.isActive&&x.specialistIds.includes(sp.id)?[...new Set([...ids,id])]:ids)});}}),
 updateService: (id:string,x:Partial<AdminService>) => runCatalog(async()=>{await apiRequest(`/admin/services/${id}`,{method:"PUT",body:JSON.stringify(serviceBody(x))});const all=await apiRequest<Array<{id:string;serviceIds:string[]}>>("/admin/specialists");for(const sp of all){const ids=(sp.serviceIds??[]).filter(s=>s!==id);await apiRequest(`/admin/specialists/${sp.id}/services`,{method:"POST",body:JSON.stringify(x.isActive!==false&&x.specialistIds?.includes(sp.id)?[...ids,id]:ids)});}}),
 deleteService: (id:string) => runCatalog(async()=>apiRequest(`/admin/services/${id}`,{method:"DELETE"})),
 getSpecialists: () => state.specialists,
 createSpecialist: (x:Omit<AdminSpecialist,"id"|"createdAt"|"updatedAt">) => runCatalog(async()=>{const id=await apiRequest<string>("/admin/specialists",{method:"POST",body:JSON.stringify(specialistBody(x))});await apiRequest(`/admin/specialists/${id}/services`,{method:"POST",body:JSON.stringify(x.serviceIds)});return id;}),
 updateSpecialist: (id:string,x:Partial<AdminSpecialist>) => runCatalog(async()=>{await apiRequest(`/admin/specialists/${id}`,{method:"PUT",body:JSON.stringify(specialistBody(x))});await apiRequest(`/admin/specialists/${id}/services`,{method:"POST",body:JSON.stringify(x.serviceIds ?? [])});}),
 deleteSpecialist: (id:string) => runCatalog(async()=>{const item=state.specialists.find(x=>x.id===id);await apiRequest(`/admin/specialists/${id}`,{method:"PUT",body:JSON.stringify({displayName:item?.name,title:item?.role,bio:item?.bio,photoUrl:item?.photo,active:false})});}),
 getAppointments: () => state.appointments,
 createAppointment: (x:Omit<Appointment,"id"|"createdAt"|"updatedAt"|"statusHistory">) => runAvailability(async()=>apiRequest("/admin/appointments",{method:"POST",body:JSON.stringify({customerId:x.customerId,serviceId:x.serviceId,specialistId:x.specialistId,startAt:x.startAt,customerNote:x.customerNote||null})})),
 updateAppointmentStatus: (id:string,status:AppointmentStatus,reason?:string) => runAvailability(async()=>{try { return await apiRequest(`/admin/appointments/${id}/status`,{method:"POST",body:JSON.stringify({status:status.toUpperCase(),reason})}); } catch (error) { if (error instanceof ApiError && error.status === 409) await refresh().catch(() => undefined); throw error; }}),
 updateAppointment: (id:string,x:Partial<Appointment>) => runAvailability(async()=>apiRequest(`/admin/appointments/${id}`,{method:"PUT",body:JSON.stringify({customerId:x.customerId,serviceId:x.serviceId,specialistId:x.specialistId,startAt:x.startAt,customerNote:x.customerNote||null})})),
 deleteAppointment: (id:string) => runAvailability(async()=>apiRequest(`/admin/appointments/${id}/status`,{method:"POST",body:JSON.stringify({status:"CANCELLED",reason:"لغو از پنل مدیریت"})})),
 recordPayment: (appointmentId:string,paidAmount:number,method:string) => run(async()=>apiRequest(`/admin/appointments/${appointmentId}/payments`,{method:"POST",body:JSON.stringify({amountToman:paidAmount,method,note:""})})),
 markNotificationRead: (id:string) => run(async()=>apiRequest(`/admin/notifications/${id}/read`,{method:"PATCH"})),
 markAllNotificationsRead: () => run(async()=>apiRequest("/admin/notifications/read-all",{method:"POST"})),
 updateSettings: (x:AdminSettings) => run(async()=>{await apiRequest("/admin/settings",{method:"PATCH",body:JSON.stringify({clinicName:x.clinicName||null,phone:x.phone||null,address:x.address||null,timezone:"Asia/Tehran",onlineBooking:x.onlineBookingEnabled,cancellationPolicy:x.cancellationPolicy||null})});const weekdayNames=["شنبه","یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه"],iso=[6,7,1,2,3,4,5];const hours=weekdayNames.flatMap((day,index)=>x.closedDays.includes(day)?[]:[{weekday:iso[index],starts:x.openingTime,ends:x.closingTime}]);await apiRequest("/admin/settings/clinic-hours",{method:"PUT",body:JSON.stringify({hours})});void queryClient.invalidateQueries({queryKey:publicKeys.clinic});invalidateAvailability();}),
};


