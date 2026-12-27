import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import HomeOverview from './components/HomeOverview';
import LazySection from './components/LazySection';
import { SERVICES } from './data';

// Lazy-load page components to keep initial bundle lean and fast
const Services = lazy(() => import('./components/Services'));
const ServiceDetail = lazy(() => import('./components/ServiceDetail'));
const Process = lazy(() => import('./components/Process'));
const WorkPortfolio = lazy(() => import('./components/WorkPortfolio'));
const CaseStudyDetail = lazy(() => import('./components/CaseStudyDetail'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const FAQ = lazy(() => import('./components/FAQ'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const NotFound = lazy(() => import('./components/NotFound'));
const ConsultationModal = lazy(() => import('./components/ConsultationModal'));
const Footer = lazy(() => import('./components/Footer'));
const FloatingContactBar = lazy(() => import('./components/FloatingContactBar'));
const BackToTop = lazy(() => import('./components/BackToTop'));

const ROUTE_SEO: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Apex Tech | Modern Web Development, UI/UX Design & SEO Agency',
    description:
      'Apex Tech is a premier digital studio offering modern web development, UI/UX design systems, technical SEO, and conversion marketing. Call +91 7979968347 to start your project.',
  },
  '/services': {
    title: 'Services | Apex Tech — Web Development, UI/UX & SEO',
    description:
      'Explore our four core disciplines: Modern Web Development, UI/UX & Brand Design, Technical SEO & Speed Optimization, and Conversion Landing Pages.',
  },
  '/process': {
    title: 'Our Process | Apex Tech — How We Build',
    description:
      'See how every project climbs from Discovery & Scope to UI/UX Design, Agile Build, and Summit Launch.',
  },
  '/work': {
    title: 'Featured Work & Case Studies | Apex Tech',
    description:
      'Explore real production websites, UI/UX design systems, and technical SEO case studies built by Apex Tech.',
  },
  '/reviews': {
    title: 'Client Reviews | Apex Tech',
    description:
      'Read verified feedback from founders, creative directors, and partners who worked with Apex Tech.',
  },
  '/faq': {
    title: 'FAQ | Apex Tech — Frequently Asked Questions',
    description:
      'Clear answers about starting a project, turnaround timelines, code ownership, SEO, and post-launch warranties.',
  },
  '/contact': {
    title: 'Contact Us | Apex Tech — Start Your Project',
    description:
      'Reach Apex Tech directly by phone, WhatsApp, email, or project inquiry form. Response within 2 hours.',
  },
};

function PageFallback() {
  return (
    <div className="min-h-[60vh] w-full flex items-center justify-center">
      <div
        className="w-8 h-8 rounded-full border-2 border-[#714B67] border-t-transparent animate-spin"
        aria-label="Loading page"
      />
    </div>
  );
}

function Breadcrumb({ label }: { label: string }) {
  return (
    <div className="pt-24 sm:pt-28 pb-4 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-[#714B67] transition-colors">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
          <span className="text-[#714B67] font-bold" aria-current="page">
            {label}
          </span>
        </nav>
      </div>
    </div>
  );
}

function ScrollAndMetaManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = ROUTE_SEO[normalizedPath];
    if (meta) {
      document.title = meta.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', meta.description);
    }
  }, [pathname]);

  return null;
}

export default function App() {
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

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col selection:bg-[#714B67] selection:text-white">
      <ScrollAndMetaManager />

      {/* Primary Navigation Header */}
      <Header onOpenConsultation={handleOpenConsultation} />

      {/* Main Content Area — Renders the Active Clean URL Page */}
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <HomeOverview />
                </>
              }
            />
            <Route
              path="/services"
              element={
                <>
                  <Breadcrumb label="Services" />
                  <Services onSelectService={handleOpenConsultation} />
                </>
              }
            />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route
              path="/process"
              element={
                <>
                  <Breadcrumb label="Process" />
                  <Process />
                </>
              }
            />
            <Route
              path="/work"
              element={
                <>
                  <Breadcrumb label="Work" />
                  <WorkPortfolio />
                </>
              }
            />
            <Route path="/work/:slug" element={<CaseStudyDetail />} />
            <Route
              path="/reviews"
              element={
                <>
                  <Breadcrumb label="Reviews" />
                  <Testimonials />
                </>
              }
            />
            <Route path="/testimonials" element={<Navigate to="/reviews" replace />} />
            <Route
              path="/faq"
              element={
                <>
                  <Breadcrumb label="FAQ" />
                  <FAQ />
                </>
              }
            />
            <Route
              path="/contact"
              element={
                <>
                  <Breadcrumb label="Contact" />
                  <ContactSection preselectedService={selectedServiceForModal} />
                </>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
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
