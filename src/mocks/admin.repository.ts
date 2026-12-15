
import type {
    AdminMockState,
    AdminService,
    AdminSpecialist,
    Appointment,
    AppointmentStatus,
    Customer,
  } from "@/types/admin";
  
  import {
    getAdminMockState,
    updateAdminMockState,
    resetAdminMockState,
  } from "@/mocks/storage";
  
  function createId(): string {
    return crypto.randomUUID();
  }
  
  function now(): string {
    return new Date().toISOString();
  }
  
  function sortByNewest<T extends { createdAt: string }>(
    items: T[]
  ): T[] {
    return [...items].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    );
  }
  
  function ensureExists(
    condition: boolean,
    message: string
  ): void {
    if (!condition) {
      throw new Error(message);
    }
  }
  
  export const adminRepository = {
    getState(): AdminMockState {
      return getAdminMockState();
    },
  
    reset(): void {
      resetAdminMockState();
    },
  
    // Customers
  
    getCustomers(): Customer[] {
      return sortByNewest(getAdminMockState().customers);
    },
  
    createCustomer(
      input: Omit<Customer, "id" | "createdAt" | "updatedAt">
    ): Customer {
      const state = getAdminMockState();
  
      const normalizedPhone = input.phone.trim();
  
      ensureExists(
        normalizedPhone.length > 0,
        "شماره موبایل مشتری الزامی است."
      );
  
      ensureExists(
        !state.customers.some(
          (customer) => customer.phone === normalizedPhone
        ),
        "مشتری با این شماره موبایل قبلاً ثبت شده است."
      );
  
      const timestamp = now();
  
      const customer: Customer = {
        ...input,
        phone: normalizedPhone,
        id: createId(),
        createdAt: timestamp,
        updatedAt: timestamp,
      };
  
      updateAdminMockState((current) => ({
        ...current,
        customers: [...current.customers, customer],
      }));
  
      return customer;
    },
  
    updateCustomer(
      id: string,
      input: Partial<Omit<Customer, "id" | "createdAt" | "updatedAt">>
    ): Customer {
      const state = getAdminMockState();
      const existing = state.customers.find(
        (customer) => customer.id === id
      );
  
      ensureExists(!!existing, "مشتری موردنظر پیدا نشد.");
  
      const phone = input.phone?.trim();
  
      if (phone) {
        ensureExists(
          !state.customers.some(
            (customer) =>
              customer.id !== id && customer.phone === phone
          ),
          "این شماره موبایل برای مشتری دیگری ثبت شده است."
        );
      }
  
      const updated: Customer = {
        ...existing!,
        ...input,
        ...(phone ? { phone } : {}),
        updatedAt: now(),
      };
  
      updateAdminMockState((current) => ({
        ...current,
        customers: current.customers.map((customer) =>
          customer.id === id ? updated : customer
        ),
      }));
  
      return updated;
    },

    deleteCustomer(id: string): void {
      ensureExists(!getAdminMockState().appointments.some((item) => item.customerId === id), "برای این مشتری نوبت ثبت شده و حذف آن ممکن نیست.");
      updateAdminMockState((current) => ({ ...current, customers: current.customers.filter((item) => item.id !== id) }));
    },
  
    // Services
  
    getServices(): AdminService[] {
      return [...getAdminMockState().services];
    },
  
    createService(
      input: Omit<AdminService, "id" | "createdAt" | "updatedAt">
    ): AdminService {
      ensureExists(
        input.durationMinutes > 0,
        "مدت زمان خدمت باید بیشتر از صفر باشد."
      );
  
      if (input.price !== undefined) {
        ensureExists(input.price >= 0, "تعرفه معتبر نیست.");
      }
  
      const timestamp = now();
  
      const service: AdminService = {
        ...input,
        id: createId(),
        createdAt: timestamp,
        updatedAt: timestamp,
      };
  
      updateAdminMockState((current) => ({
        ...current,
        services: [...current.services, service],
        specialists: current.specialists.map((specialist) => ({ ...specialist, serviceIds: service.specialistIds.includes(specialist.id) ? [...new Set([...specialist.serviceIds, service.id])] : specialist.serviceIds })),
      }));
  
      return service;
    },
  
    updateService(
      id: string,
      input: Partial<Omit<AdminService, "id" | "createdAt" | "updatedAt">>
    ): AdminService {
      const state = getAdminMockState();
      const existing = state.services.find(
        (service) => service.id === id
      );
  
      ensureExists(!!existing, "خدمت موردنظر پیدا نشد.");
  
      const updated: AdminService = {
        ...existing!,
        ...input,
        updatedAt: now(),
      };
  
      ensureExists(
        updated.durationMinutes > 0,
        "مدت زمان خدمت باید بیشتر از صفر باشد."
      );
  
      if (updated.price !== undefined) {
        ensureExists(updated.price >= 0, "تعرفه معتبر نیست.");
      }
  
      updateAdminMockState((current) => ({
        ...current,
        services: current.services.map((service) =>
          service.id === id ? updated : service
        ),
        specialists: current.specialists.map((specialist) => ({ ...specialist, serviceIds: updated.specialistIds.includes(specialist.id) ? [...new Set([...specialist.serviceIds, id])] : specialist.serviceIds.filter((serviceId) => serviceId !== id) })),
      }));
  
      return updated;
    },

    deleteService(id: string): void {
      ensureExists(!getAdminMockState().appointments.some((item) => item.serviceId === id), "برای این خدمت نوبت ثبت شده و حذف آن ممکن نیست.");
      updateAdminMockState((current) => ({ ...current, services: current.services.filter((item) => item.id !== id), specialists: current.specialists.map((item) => ({ ...item, serviceIds: item.serviceIds.filter((serviceId) => serviceId !== id) })) }));
    },
  
    // Specialists
  
    getSpecialists(): AdminSpecialist[] {
      return [...getAdminMockState().specialists];
    },
  
    createSpecialist(
      input: Omit<AdminSpecialist, "id" | "createdAt" | "updatedAt">
    ): AdminSpecialist {
      const state = getAdminMockState();
  
      ensureExists(
        input.serviceIds.every((serviceId) =>
          state.services.some((service) => service.id === serviceId)
        ),
        "یکی از خدمات انتخاب‌شده معتبر نیست."
      );
  
      const timestamp = now();
  
      const specialist: AdminSpecialist = {
        ...input,
        id: createId(),
        createdAt: timestamp,
        updatedAt: timestamp,
      };
  
      updateAdminMockState((current) => ({
        ...current,
        specialists: [...current.specialists, specialist],
        services: current.services.map((service) => specialist.serviceIds.includes(service.id) ? { ...service, specialistIds: [...new Set([...service.specialistIds, specialist.id])] } : service),
      }));
  
      return specialist;
    },
  
    updateSpecialist(
      id: string,
      input: Partial<Omit<AdminSpecialist, "id" | "createdAt" | "updatedAt">>
    ): AdminSpecialist {
      const state = getAdminMockState();
      const existing = state.specialists.find(
        (specialist) => specialist.id === id
      );
  
      ensureExists(!!existing, "متخصص موردنظر پیدا نشد.");
  
      const updated: AdminSpecialist = {
        ...existing!,
        ...input,
        updatedAt: now(),
      };
  
      ensureExists(
        updated.serviceIds.every((serviceId) =>
          state.services.some((service) => service.id === serviceId)
        ),
        "یکی از خدمات انتخاب‌شده معتبر نیست."
      );
  
      updateAdminMockState((current) => ({
        ...current,
        specialists: current.specialists.map((specialist) =>
          specialist.id === id ? updated : specialist
        ),
        services: current.services.map((service) => updated.serviceIds.includes(service.id) ? { ...service, specialistIds: [...new Set([...service.specialistIds, id])] } : { ...service, specialistIds: service.specialistIds.filter((specialistId) => specialistId !== id) }),
      }));
  
      return updated;
    },

    deleteSpecialist(id: string): void {
      ensureExists(!getAdminMockState().appointments.some((item) => item.specialistId === id), "برای این متخصص نوبت ثبت شده و حذف او ممکن نیست.");
      updateAdminMockState((current) => ({ ...current, specialists: current.specialists.filter((item) => item.id !== id), services: current.services.map((item) => ({ ...item, specialistIds: item.specialistIds.filter((specialistId) => specialistId !== id) })) }));
    },
  
    // Appointments
  
    getAppointments(): Appointment[] {
      return [...getAdminMockState().appointments].sort(
        (a, b) =>
          new Date(a.startAt).getTime() -
          new Date(b.startAt).getTime()
      );
    },
  
    createAppointment(
      input: Omit<
        Appointment,
        "id" | "createdAt" | "updatedAt" | "statusHistory"
      >
    ): Appointment {
      const state = getAdminMockState();
  
      const customerExists = state.customers.some(
        (customer) => customer.id === input.customerId
      );
  
      const service = state.services.find(
        (item) => item.id === input.serviceId
      );
  
      const specialist = state.specialists.find(
        (item) => item.id === input.specialistId
      );
  
      ensureExists(customerExists, "مشتری انتخاب‌شده معتبر نیست.");
      ensureExists(!!service, "خدمت انتخاب‌شده معتبر نیست.");
      ensureExists(!!specialist?.isActive, "متخصص انتخاب‌شده فعال نیست.");
  
      ensureExists(
        specialist!.serviceIds.includes(input.serviceId),
        "این متخصص خدمت انتخاب‌شده را ارائه نمی‌دهد."
      );
  
      const start = new Date(input.startAt).getTime();
      const end = new Date(input.endAt).getTime();
  
      ensureExists(
        Number.isFinite(start) &&
        Number.isFinite(end) &&
        end > start,
        "بازه زمانی نوبت معتبر نیست."
      );

      const settings = state.settings;
      const startDate = new Date(input.startAt);
      const dayNames = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"];
      const [openHour, openMinute] = settings.openingTime.split(":").map(Number);
      const [closeHour, closeMinute] = settings.closingTime.split(":").map(Number);
      const minuteOfDay = startDate.getHours() * 60 + startDate.getMinutes();
      const closeAt = closeHour * 60 + closeMinute;
      ensureExists(!settings.closedDays.includes(dayNames[startDate.getDay()]), "این روز در تنظیمات دمو تعطیل است.");
      ensureExists(minuteOfDay >= openHour * 60 + openMinute && minuteOfDay < closeAt && new Date(input.endAt).getHours() * 60 + new Date(input.endAt).getMinutes() <= closeAt, "زمان انتخاب‌شده خارج از ساعات کاری تنظیم‌شده است.");
  
      const hasConflict = state.appointments.some((appointment) => {
        if (
          appointment.specialistId !== input.specialistId ||
          appointment.status === "cancelled" ||
          appointment.status === "no_show"
        ) {
          return false;
        }
  
        const existingStart = new Date(appointment.startAt).getTime();
        const existingEnd = new Date(appointment.endAt).getTime();
  
        return start < existingEnd && end > existingStart;
      });
  
      ensureExists(
        !hasConflict,
        "این بازه زمانی برای متخصص انتخاب‌شده قبلاً رزرو شده است."
      );
  
      const timestamp = now();
  
      const appointment: Appointment = {
        ...input,
        id: createId(),
        statusHistory: [
          {
            status: input.status,
            changedAt: timestamp,
          },
        ],
        createdAt: timestamp,
        updatedAt: timestamp,
      };
  
      updateAdminMockState((current) => ({
        ...current,
        appointments: [...current.appointments, appointment],
        notifications: [{ id: createId(), title: "نوبت جدید ثبت شد", description: "یک نوبت جدید در داده‌های دمو ایجاد شد.", type: "appointment", isRead: false, createdAt: timestamp }, ...current.notifications],
      }));
  
      return appointment;
    },
  
    updateAppointmentStatus(
      id: string,
      status: AppointmentStatus,
      reason?: string
    ): Appointment {
      const state = getAdminMockState();
  
      const existing = state.appointments.find(
        (appointment) => appointment.id === id
      );
  
      ensureExists(!!existing, "نوبت موردنظر پیدا نشد.");
  
      const timestamp = now();
  
      const updated: Appointment = {
        ...existing!,
        status,
        ...(status === "cancelled"
          ? { cancellationReason: reason }
          : {}),
        statusHistory: [
          ...existing!.statusHistory,
          {
            status,
            changedAt: timestamp,
            ...(reason ? { reason } : {}),
          },
        ],
        updatedAt: timestamp,
      };
  
      updateAdminMockState((current) => ({
        ...current,
        appointments: current.appointments.map((appointment) =>
          appointment.id === id ? updated : appointment
        ),
        notifications: [{ id: createId(), title: `وضعیت نوبت ${status === "cancelled" ? "لغو شد" : "به‌روزرسانی شد"}`, description: reason || "وضعیت یک نوبت در داده‌های دمو تغییر کرد.", type: "appointment", isRead: false, createdAt: timestamp }, ...current.notifications],
      }));
  
      return updated;
    },

    updateAppointment(id: string, input: Partial<Omit<Appointment, "id" | "createdAt" | "updatedAt" | "statusHistory">>): Appointment {
      const state = getAdminMockState();
      const existing = state.appointments.find((item) => item.id === id);
      ensureExists(!!existing, "نوبت موردنظر پیدا نشد.");
      const updated = { ...existing!, ...input, updatedAt: now() };
      const start = new Date(updated.startAt).getTime(); const end = new Date(updated.endAt).getTime();
      ensureExists(Number.isFinite(start) && Number.isFinite(end) && end > start, "بازه زمانی نوبت معتبر نیست.");
      const service = state.services.find((item) => item.id === updated.serviceId);
      const specialist = state.specialists.find((item) => item.id === updated.specialistId);
      ensureExists(!!service && !!specialist?.isActive && specialist.serviceIds.includes(updated.serviceId), "خدمت یا متخصص انتخاب‌شده با هم سازگار نیست.");
      ensureExists(!state.appointments.some((item) => item.id !== id && item.specialistId === updated.specialistId && !["cancelled", "no_show"].includes(item.status) && start < new Date(item.endAt).getTime() && end > new Date(item.startAt).getTime()), "این بازه زمانی برای متخصص انتخاب‌شده قبلاً رزرو شده است.");
      const changed = updated.status !== existing!.status;
      const withHistory = changed ? { ...updated, statusHistory: [...existing!.statusHistory, { status: updated.status, changedAt: updated.updatedAt }] } : updated;
      updateAdminMockState((current) => ({ ...current, appointments: current.appointments.map((item) => item.id === id ? withHistory : item) }));
      return updated;
    },

    deleteAppointment(id: string): void {
      updateAdminMockState((current) => ({ ...current, appointments: current.appointments.filter((item) => item.id !== id), payments: current.payments.filter((item) => item.appointmentId !== id) }));
    },

    recordPayment(appointmentId: string, paidAmount: number, method: string): void {
      const state = getAdminMockState();
      const appointment = state.appointments.find((item) => item.id === appointmentId);
      ensureExists(!!appointment, "نوبت پیدا نشد.");
      ensureExists(paidAmount > 0 && paidAmount <= (appointment!.price ?? 0), "مبلغ پرداخت معتبر نیست.");
      const previous = state.payments.find((item) => item.appointmentId === appointmentId);
      const totalPaid = Math.min((appointment!.price ?? 0), (previous?.paidAmount ?? 0) + paidAmount);
      const payment = { id: previous?.id ?? createId(), appointmentId, amount: appointment!.price ?? 0, paidAmount: totalPaid, status: totalPaid >= (appointment!.price ?? 0) ? "paid" as const : "partially_paid" as const, method, createdAt: previous?.createdAt ?? now(), updatedAt: now() };
      updateAdminMockState((current) => ({ ...current, payments: [...current.payments.filter((item) => item.appointmentId !== appointmentId), payment] }));
    },

    markNotificationRead(id: string): void {
      updateAdminMockState((current) => ({ ...current, notifications: current.notifications.map((item) => item.id === id ? { ...item, isRead: true } : item) }));
    },

    markAllNotificationsRead(): void {
      updateAdminMockState((current) => ({ ...current, notifications: current.notifications.map((item) => ({ ...item, isRead: true })) }));
    },

    updateSettings(settings: AdminMockState["settings"]): void {
      updateAdminMockState((current) => ({ ...current, settings }));
    },
  };
  
