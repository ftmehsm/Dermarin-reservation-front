import { BrowserRouter, Routes, Route } from "react-router";
import MainLayout from "./components/layout/MainLayout";
import HomePage from "@/pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { ContactPage } from "@/components/contact/ContactPage";
import { BookingPage } from "@/pages/Booking";
import { SpecialistsPage } from "./pages/SpecialistsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/specialists" element={<SpecialistsPage />} />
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
