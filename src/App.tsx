import { BrowserRouter, Routes, Route } from "react-router";
import { lazy, Suspense } from "react";

import MainLayout from "./components/layout/MainLayout";
import AdminLayout from "./components/admin/AdminLayout";

import HomePage from "@/pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { ContactPage } from "@/components/contact/ContactPage";
import { BookingPage } from "@/pages/Booking";
import BookingTrackingPage from "@/pages/BookingTrackingPage";
import { SpecialistsPage } from "./pages/SpecialistsPage";
import DashboardPage from "@/features/admin/dashboard/DashboardPage";
import AppointmentsPage from "@/features/admin/appointments/AppointmentsPage";
import CustomersPage from "@/features/admin/customers/CustomersPage";
import AdminSpecialistsPage from "@/features/admin/specialists/SpecialistsPage";
import AdminServicesPage from "@/features/admin/services/ServicesPage";
import CalendarPage from "@/features/admin/calendar/CalendarPage";
import ReportsPage from "@/features/admin/reports/ReportsPage";
import FinancePage from "@/features/admin/finance/FinancePage";
import NotificationsPage from "@/features/admin/notifications/NotificationsPage";
import SettingsPage from "@/features/admin/settings/SettingsPage";
import { apiRequest } from "@/lib/api";
import { invalidateAvailability } from "@/lib/public-queries";

const AboutPage = lazy(() => import("@/pages/AboutPage"));

async function submitBooking(
  data: import("@/components/booking/booking-data").BookingFormData,
) {
  const [firstName, ...rest] = data.name.trim().split(/\s+/);
  if (!data.slot) throw new Error("یک زمان مراجعه انتخاب کنید.");
  const result = await apiRequest<{ trackingCode: string }>(
    "/public/bookings",
    {
      method: "POST",
      headers: { "Idempotency-Key": crypto.randomUUID() },
      body: JSON.stringify({
        serviceId: data.serviceId,
        specialistId: data.doctorId,
        startsAt: data.slot.start.toISOString(),
        customer: {
          firstName,
          lastName: rest.join(" ") || firstName,
          mobile: data.phone,
        },
        customerNote: data.note || null,
      }),
    },
  );
  invalidateAvailability();
  return result;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<Suspense fallback={<p className="mx-auto max-w-7xl px-5 py-12 text-muted-foreground">در حال بارگذاری…</p>}><AboutPage /></Suspense>} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/specialists" element={<SpecialistsPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route
            path="/booking"
            element={<BookingPage onSubmitBooking={submitBooking} />}
          />
          <Route path="/booking/track" element={<BookingTrackingPage />} />
        </Route>

        {/* Admin Panel */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="appointments" element={<AppointmentsPage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="specialists" element={<AdminSpecialistsPage />} />
          <Route path="services" element={<AdminServicesPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="finance" element={<FinancePage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
