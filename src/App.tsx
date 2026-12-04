import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { SERVICES } from './data/siteContent';
import { Layout } from './components/Layout';
import { ContactPage } from './pages/ContactPage';
import { CreditsPage } from './pages/CreditsPage';
import { DoctorPage } from './pages/DoctorPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { HealthToolsPage } from './pages/HealthToolsPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PatientGuidePage } from './pages/PatientGuidePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Dr Gautam Gorityala | General Physician & Diabetologist | Hyderabad',
  '/doctor': 'About Dr Gautam Gorityala | Consultant Physician & Diabetologist',
  '/services': 'Treatments & Services | Dr Gautam Gorityala',
  '/facilities': 'Care Approach | Dr Gautam Gorityala',
  '/gallery': 'Gallery | Dr Gautam Gorityala',
  '/patient-guide': 'Patient Guide & FAQs | Dr Gautam Gorityala',
  '/health-tools': 'Health Tools (IDRS & BMI) | Dr Gautam Gorityala',
  '/contact': 'Contact & Appointments | Dr Gautam Gorityala',
  '/privacy': 'Privacy Policy | Dr Gautam Gorityala',
  '/terms': 'Terms of Use | Dr Gautam Gorityala',
  '/disclaimer': 'Medical Disclaimer | Dr Gautam Gorityala',
  '/credits': 'Image Credits | Dr Gautam Gorityala',
};

function RouteTitleSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    const matchedService = pathname.startsWith('/services/')
      ? SERVICES.find((s) => `/services/${s.slug}` === pathname)
      : undefined;
    document.title = matchedService
      ? `${matchedService.title} | Dr Gautam Gorityala`
      : ROUTE_TITLES[pathname] ?? 'Dr Gautam Gorityala | General Physician & Diabetologist | Hyderabad';
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <RouteTitleSync />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="doctor" element={<DoctorPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/:slug" element={<ServiceDetailPage />} />
          <Route path="facilities" element={<FacilitiesPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="patient-guide" element={<PatientGuidePage />} />
          <Route path="health-tools" element={<HealthToolsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="privacy" element={<LegalPage kind="privacy" />} />
          <Route path="terms" element={<LegalPage kind="terms" />} />
          <Route path="disclaimer" element={<LegalPage kind="disclaimer" />} />
          <Route path="credits" element={<CreditsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
