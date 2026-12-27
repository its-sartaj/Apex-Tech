import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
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
    title: 'Apex Tech | Web Development, UI/UX & SEO Agency',
    description:
      'Apex Tech builds high-performing websites, UI/UX design systems, and technical SEO for ambitious brands. Call +91 7979968347 to start your project today.',
  },
  '/about': {
    title: 'About Apex Tech | Web & UI/UX Digital Studio',
    description:
      'Meet Apex Tech — a focused digital studio uniting React engineering, Figma UI/UX design systems, and technical SEO with 40+ shipped websites and designs.',
  },
  '/services': {
    title: 'Services | Web Dev, UI/UX & SEO | Apex Tech',
    description:
      'Explore four core disciplines from Apex Tech: Modern Web Development, UI/UX & Brand Design, Technical SEO & Speed Optimization, and Conversion Pages.',
  },
  '/process': {
    title: 'Our Process | How We Build | Apex Tech',
    description:
      'See how Apex Tech delivers every project across four clear sprints: Discovery & Scope, Figma UI/UX Design, Agile Frontend Build, and Summit Launch QA.',
  },
  '/work': {
    title: 'Featured Work & Case Studies | Apex Tech',
    description:
      'Explore six real production websites, SaaS web apps, editorial UI/UX design systems, and technical SEO growth case studies built by Apex Tech.',
  },
  '/reviews': {
    title: 'Client Reviews & Testimonials | Apex Tech',
    description:
      'Read verified 5-star testimonials from founders, creative directors, and partners who scaled their web presence and organic leads with Apex Tech.',
  },
  '/faq': {
    title: 'FAQ | Pricing, Ownership & SEO | Apex Tech',
    description:
      'Get clear answers on starting a project with Apex Tech, turnaround timelines, 100% code ownership, Core Web Vitals speed, SEO migrations, and warranties.',
  },
  '/contact': {
    title: 'Contact Apex Tech | Start Your Web Project',
    description:
      'Contact Apex Tech directly by phone (+91 7979968347), WhatsApp, email, or our project inquiry form. Guaranteed response within 2 hours, Mon–Sat.',
  },
};

function ScrollAndMetaManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);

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
    <MotionConfig reducedMotion="user">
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
    </MotionConfig>
  );
}
