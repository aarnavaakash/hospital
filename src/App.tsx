import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { HospitalDataProvider } from './context/HospitalDataContext';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { ServicesPage } from './pages/ServicesPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { ContactPage } from './pages/ContactPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { LoginPage } from './pages/LoginPage';
import { PatientPortal } from './pages/PatientPortal';
import { AdminPanel } from './pages/AdminPanel';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'K.K. Hospital, Jiwdhara | के. के. हॉस्पिटल — Healthcare & Maternity Care',
  '/about': 'About Us | K.K. Hospital, Jiwdhara',
  '/doctors': 'Our Doctors — Dr. Sunny Kumar & Dr. Rashmi Kotoky | K.K. Hospital, Jiwdhara',
  '/services': 'Medical Services | K.K. Hospital, Jiwdhara',
  '/facilities': 'Hospital Facilities | K.K. Hospital, Jiwdhara',
  '/appointment': 'Book Appointment Inquiry | K.K. Hospital, Jiwdhara',
  '/contact': 'Contact & Location | K.K. Hospital, Jiwdhara',
  '/login': 'Login | K.K. Hospital, Jiwdhara',
  '/patient': 'Patient Portal | K.K. Hospital, Jiwdhara',
  '/admin': 'Admin Panel | K.K. Hospital, Jiwdhara',
};

function RouteMetaAndScroll() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title =
      ROUTE_TITLES[pathname] || 'K.K. Hospital, Jiwdhara | के. के. हॉस्पिटल';
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `https://kkhospitaljiwdhara.vercel.app${pathname}`);
    }
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <HospitalDataProvider>
      <BrowserRouter>
        <RouteMetaAndScroll />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/patient" element={<PatientPortal />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </HospitalDataProvider>
  );
}

export default App;
