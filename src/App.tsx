import { BrowserRouter, Routes, Route } from "react-router";
import MainLayout from "./components/layout/MainLayout";
import HomePage from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { DoctorsPage } from "./components/sites/clinic-site/doctors";
import { ContactPage } from "./components/sites/clinic-site/contact";
import { BookingPage } from "./pages/Booking";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/booking"
            element={
              <BookingPage
                onSubmitBooking={() => Promise.resolve({ trackingCode: "" })}
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
