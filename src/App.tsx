
import { BrowserRouter, Routes, Route } from "react-router";

import MainLayout from "./components/layout/MainLayout";
import AdminLayout from "./components/admin/AdminLayout";

import HomePage from "@/pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { ContactPage } from "@/components/contact/ContactPage";
import { BookingPage } from "@/pages/Booking";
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

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/specialists" element={<SpecialistsPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route
            path="/booking"
            element={
              <BookingPage
                onSubmitBooking={() =>
                  Promise.resolve({ trackingCode: "" })
                }
              />
            }
          />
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
