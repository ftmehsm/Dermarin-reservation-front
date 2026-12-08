import { BrowserRouter, Route, Routes } from "react-router"
import HomePage from "@/app/page"
import BookingPage from "@/app/booking/page"
import ContactPage from "@/app/contact/page"
import DoctorsPage from "@/app/doctors/page"
import ServicesPage from "@/app/services/page"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/booking" element={<BookingPage />} />
      </Routes>
    </BrowserRouter>
  )
}
