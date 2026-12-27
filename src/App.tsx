import { useState, lazy, Suspense } from 'react';
import { ChevronRight, Home } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import HomeOverview from './components/HomeOverview';
import LazySection from './components/LazySection';
import { SERVICES } from './data';
import { useRoute, ROUTE_META, getRouteHref } from './router';

// Lazy-load page components to keep initial bundle lean and fast
const Services = lazy(() => import('./components/Services'));
const Process = lazy(() => import('./components/Process'));
const WorkPortfolio = lazy(() => import('./components/WorkPortfolio'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const FAQ = lazy(() => import('./components/FAQ'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const ConsultationModal = lazy(() => import('./components/ConsultationModal'));
const Footer = lazy(() => import('./components/Footer'));
const FloatingContactBar = lazy(() => import('./components/FloatingContactBar'));
const BackToTop = lazy(() => import('./components/BackToTop'));

function PageFallback() {
  return (
    <div className="min-h-[60vh] w-full flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-[#714B67] border-t-transparent animate-spin" aria-label="Loading page" />
    </div>
  );
}

export default function App() {
  const { route } = useRoute();
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedServiceForModal, setSelectedServiceForModal] = useState<string>(SERVICES[0].title);

  const handleOpenConsultation = (serviceName?: string) => {
    if (typeof serviceName === 'string' && serviceName.trim()) {
      setSelectedServiceForModal(serviceName.trim());
    }
    setConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setConsultationOpen(false);
  };

  const renderPageContent = () => {
    if (route === '/') {
      return (
        <>
          <Hero onOpenConsultation={handleOpenConsultation} />
          <HomeOverview />
        </>
      );
    }

    const currentMeta = ROUTE_META[route];

    return (
      <>
        {/* Subpage Breadcrumb Bar */}
        <div className="pt-24 sm:pt-28 pb-4 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <a
                href={getRouteHref('/')}
                className="inline-flex items-center gap-1 hover:text-[#714B67] transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-[#714B67] font-bold" aria-current="page">
                {currentMeta.label}
              </span>
            </nav>
          </div>
        </div>

        <Suspense fallback={<PageFallback />}>
          {route === '/services' && <Services onSelectService={handleOpenConsultation} />}
          {route === '/process' && <Process onOpenConsultation={handleOpenConsultation} />}
          {route === '/work' && <WorkPortfolio onOpenConsultation={handleOpenConsultation} />}
          {route === '/reviews' && <Testimonials />}
          {route === '/faq' && <FAQ onOpenConsultation={handleOpenConsultation} />}
          {route === '/contact' && <ContactSection preselectedService={selectedServiceForModal} />}
        </Suspense>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-[#714B67] selection:text-white">
      {/* Primary Navigation Header */}
      <Header currentRoute={route} onOpenConsultation={handleOpenConsultation} />

      {/* Main Content Area — Renders the Active Dedicated Page */}
      <main className="flex-1">
        {renderPageContent()}
      </main>

      {/* Persistent Footer & Floating Utilities */}
      <LazySection rootMargin="300px" minHeight="260px">
        <Suspense fallback={null}>
          <Footer />
          <FloatingContactBar onOpenConsultation={handleOpenConsultation} />
          <BackToTop />
        </Suspense>
      </LazySection>

      {/* Consultation Discovery Modal (Code-split) */}
      {consultationOpen && (
        <Suspense fallback={null}>
          <ConsultationModal
            isOpen={consultationOpen}
            onClose={handleCloseConsultation}
            defaultService={selectedServiceForModal}
          />
        </Suspense>
      )}
    </div>
  );
}
