import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import HomeOverview from './components/HomeOverview';
import LazySection from './components/LazySection';
import PageBanner from './components/PageBanner';
import PageSkeleton from './components/PageSkeleton';
import { SERVICES } from './data';

// Lazy-load page components to keep initial bundle lean and fast
const About = lazy(() => import('./components/About'));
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
  '/about': {
    title: 'About Us | Apex Tech — Digital Studio & Engineering Team',
    description:
      'Learn about Apex Tech — direct engineer communication, 100% client code ownership, Core Web Vitals performance-first builds, and a 30-day post-launch warranty.',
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

      {/* Primary Navigation Header with Expandable Submenus */}
      <Header onOpenConsultation={handleOpenConsultation} />

      {/* Main Content Area — Instant Client-Side Switching with Subtle Skeleton Fallback */}
      <main className="flex-1">
        <Suspense fallback={<PageSkeleton />}>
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
              path="/about"
              element={
                <>
                  <PageBanner items={[{ label: 'About' }]} />
                  <About />
                </>
              }
            />
            <Route
              path="/services"
              element={
                <>
                  <PageBanner items={[{ label: 'Services' }]} />
                  <Services onSelectService={handleOpenConsultation} />
                </>
              }
            />
            {/* Legacy service slug redirects */}
            <Route
              path="/services/technical-seo-speed-optimization"
              element={<Navigate to="/services/technical-seo-speed" replace />}
            />
            <Route
              path="/services/conversion-landing-pages-growth"
              element={<Navigate to="/services/conversion-landing-pages" replace />}
            />
            <Route path="/services/:slug" element={<ServiceDetail />} />

            <Route
              path="/process"
              element={
                <>
                  <PageBanner items={[{ label: 'Process' }]} />
                  <Process />
                </>
              }
            />

            <Route
              path="/work"
              element={
                <>
                  <PageBanner items={[{ label: 'Work' }]} />
                  <WorkPortfolio />
                </>
              }
            />
            {/* Legacy case study slug redirects */}
            <Route
              path="/work/velvet-oak"
              element={<Navigate to="/work/velvet-oak-lifestyle" replace />}
            />
            <Route
              path="/work/pulse-wellness"
              element={<Navigate to="/work/pulse-wellness-network" replace />}
            />
            <Route
              path="/work/credence-wealth"
              element={<Navigate to="/work/credence-wealth-advisory" replace />}
            />
            <Route
              path="/work/aura-skin-wellness"
              element={<Navigate to="/work/aura-skin-wellness-clinic" replace />}
            />
            <Route
              path="/work/vortex-analytics"
              element={<Navigate to="/work/vortex-analytics-apps" replace />}
            />
            <Route path="/work/:slug" element={<CaseStudyDetail />} />

            <Route
              path="/reviews"
              element={
                <>
                  <PageBanner items={[{ label: 'Reviews' }]} />
                  <Testimonials />
                </>
              }
            />
            <Route path="/testimonials" element={<Navigate to="/reviews" replace />} />

            <Route
              path="/faq"
              element={
                <>
                  <PageBanner items={[{ label: 'FAQ' }]} />
                  <FAQ />
                </>
              }
            />

            <Route
              path="/contact"
              element={
                <>
                  <PageBanner items={[{ label: 'Contact' }]} />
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
