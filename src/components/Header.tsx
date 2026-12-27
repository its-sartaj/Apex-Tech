import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Menu, X, ArrowRight, MessageSquare, ChevronDown } from 'lucide-react';
import { COMPANY_DETAILS, SERVICES, CASE_STUDIES } from '../data';
import Logo from './Logo';

interface HeaderProps {
  onOpenConsultation: () => void;
}

type DropdownKey = 'services' | 'work' | null;

const CATEGORY_LABEL: Record<string, string> = {
  web: 'Websites',
  uiux: 'UI/UX & Brand',
  seo: 'SEO & Speed',
  marketing: 'Growth',
};

export default function Header({ onOpenConsultation }: HeaderProps) {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    setMobileAccordion(null);
  }, [pathname]);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const isNavActive = (to: string) => {
    if (to === '/') return normalizedPath === '/';
    return normalizedPath === to || normalizedPath.startsWith(`${to}/`);
  };

  const toggleMobileAccordion = (key: Exclude<DropdownKey, null>) => {
    setMobileAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-200 ${
        isScrolled
          ? 'bg-white/98 md:bg-white/95 md:backdrop-blur-md border-b border-slate-200 shadow-sm py-3'
          : 'bg-white/98 md:bg-white/90 md:backdrop-blur-sm border-b border-slate-100 py-3.5 md:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={navRef}>
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            id="brand-logo"
            className="focus:outline-none inline-flex items-center shrink-0"
          >
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation with Expandable Dropdowns */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-4 lg:gap-5 xl:gap-6 text-[14px] xl:text-[15px] font-semibold text-slate-700"
          >
            {/* Home */}
            <Link
              to="/"
              aria-current={isNavActive('/') ? 'page' : undefined}
              className={`whitespace-nowrap transition-all py-1.5 relative group ${
                isNavActive('/') ? 'text-[#714B67]' : 'hover:text-[#714B67]'
              }`}
            >
              <span>Home</span>
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-[#714B67] transition-all ${
                  isNavActive('/') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>

            {/* About */}
            <Link
              to="/about"
              aria-current={isNavActive('/about') ? 'page' : undefined}
              className={`whitespace-nowrap transition-all py-1.5 relative group ${
                isNavActive('/about') ? 'text-[#714B67]' : 'hover:text-[#714B67]'
              }`}
            >
              <span>About</span>
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-[#714B67] transition-all ${
                  isNavActive('/about') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('services')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'services' ? null : prev))}
            >
              <div className="inline-flex items-center gap-0.5">
                <Link
                  to="/services"
                  aria-current={isNavActive('/services') ? 'page' : undefined}
                  className={`whitespace-nowrap transition-all py-1.5 relative group ${
                    isNavActive('/services') ? 'text-[#714B67]' : 'hover:text-[#714B67]'
                  }`}
                >
                  <span>Services</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#714B67] transition-all ${
                      isNavActive('/services') ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
                <button
                  type="button"
                  aria-label="Toggle Services submenu"
                  aria-expanded={openDropdown === 'services'}
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
                  }
                  className={`p-1 rounded-md transition-colors cursor-pointer ${
                    isNavActive('/services')
                      ? 'text-[#714B67]'
                      : 'text-slate-500 hover:text-[#714B67]'
                  }`}
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      openDropdown === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {openDropdown === 'services' && (
                <div className="absolute left-0 top-full pt-2 w-80 max-w-[calc(100vw-32px)] z-50">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-2 max-h-[70vh] overflow-y-auto overflow-x-hidden">
                    <Link
                      to="/services"
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors mb-1 border-b border-slate-100 ${
                        normalizedPath === '/services'
                          ? 'bg-[#714B67]/10 text-[#714B67]'
                          : 'text-[#017E84] hover:bg-slate-50'
                      }`}
                    >
                      <span>All Services ({SERVICES.length})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <div className="space-y-0.5">
                      {SERVICES.map((service) => {
                        const target = `/services/${service.slug}`;
                        const active = normalizedPath === target;
                        return (
                          <Link
                            key={service.slug}
                            to={target}
                            aria-current={active ? 'page' : undefined}
                            className={`block px-3.5 py-2.5 rounded-xl transition-colors ${
                              active
                                ? 'bg-[#714B67]/10 text-[#714B67]'
                                : 'text-slate-800 hover:bg-slate-50 hover:text-[#714B67]'
                            }`}
                          >
                            <div className="text-sm font-bold leading-snug">{service.title}</div>
                            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
                              {service.timeline}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Process */}
            <Link
              to="/process"
              aria-current={isNavActive('/process') ? 'page' : undefined}
              className={`whitespace-nowrap transition-all py-1.5 relative group ${
                isNavActive('/process') ? 'text-[#714B67]' : 'hover:text-[#714B67]'
              }`}
            >
              <span>Process</span>
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-[#714B67] transition-all ${
                  isNavActive('/process') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>

            {/* Work Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('work')}
              onMouseLeave={() => setOpenDropdown((prev) => (prev === 'work' ? null : prev))}
            >
              <div className="inline-flex items-center gap-0.5">
                <Link
                  to="/work"
                  aria-current={isNavActive('/work') ? 'page' : undefined}
                  className={`whitespace-nowrap transition-all py-1.5 relative group ${
                    isNavActive('/work') ? 'text-[#714B67]' : 'hover:text-[#714B67]'
                  }`}
                >
                  <span>Work</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#714B67] transition-all ${
                      isNavActive('/work') ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
                <button
                  type="button"
                  aria-label="Toggle Work submenu"
                  aria-expanded={openDropdown === 'work'}
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === 'work' ? null : 'work'))
                  }
                  className={`p-1 rounded-md transition-colors cursor-pointer ${
                    isNavActive('/work')
                      ? 'text-[#714B67]'
                      : 'text-slate-500 hover:text-[#714B67]'
                  }`}
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      openDropdown === 'work' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {openDropdown === 'work' && (
                <div className="absolute right-0 left-auto top-full pt-2 w-80 max-w-[calc(100vw-32px)] z-50">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-2 max-h-[70vh] overflow-y-auto overflow-x-hidden">
                    <Link
                      to="/work"
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors mb-1 border-b border-slate-100 ${
                        normalizedPath === '/work'
                          ? 'bg-[#714B67]/10 text-[#714B67]'
                          : 'text-[#017E84] hover:bg-slate-50'
                      }`}
                    >
                      <span>All Case Studies ({CASE_STUDIES.length})</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <div className="space-y-0.5">
                      {CASE_STUDIES.map((project) => {
                        const target = `/work/${project.slug}`;
                        const active = normalizedPath === target;
                        return (
                          <Link
                            key={project.slug}
                            to={target}
                            aria-current={active ? 'page' : undefined}
                            className={`block px-3.5 py-2.5 rounded-xl transition-colors ${
                              active
                                ? 'bg-[#714B67]/10 text-[#714B67]'
                                : 'text-slate-800 hover:bg-slate-50 hover:text-[#714B67]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2 min-w-0">
                              <span className="text-sm font-bold leading-snug min-w-0 break-words">
                                {project.client}
                              </span>
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 shrink-0 whitespace-nowrap">
                                {CATEGORY_LABEL[project.category] || project.category}
                              </span>
                            </div>
                            <div className="text-[11px] font-medium text-slate-500 mt-0.5 line-clamp-1">
                              {project.title}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Reviews */}
            <Link
              to="/reviews"
              aria-current={isNavActive('/reviews') ? 'page' : undefined}
              className={`whitespace-nowrap transition-all py-1.5 relative group ${
                isNavActive('/reviews') ? 'text-[#714B67]' : 'hover:text-[#714B67]'
              }`}
            >
              <span>Reviews</span>
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-[#714B67] transition-all ${
                  isNavActive('/reviews') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>

            {/* FAQ */}
            <Link
              to="/faq"
              aria-current={isNavActive('/faq') ? 'page' : undefined}
              className={`whitespace-nowrap transition-all py-1.5 relative group ${
                isNavActive('/faq') ? 'text-[#714B67]' : 'hover:text-[#714B67]'
              }`}
            >
              <span>FAQ</span>
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-[#714B67] transition-all ${
                  isNavActive('/faq') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>

            {/* Contact */}
            <Link
              to="/contact"
              aria-current={isNavActive('/contact') ? 'page' : undefined}
              className={`whitespace-nowrap transition-all py-1.5 relative group ${
                isNavActive('/contact') ? 'text-[#714B67]' : 'hover:text-[#714B67]'
              }`}
            >
              <span>Contact</span>
              <span
                className={`absolute bottom-0 left-0 h-[2px] bg-[#714B67] transition-all ${
                  isNavActive('/contact') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          </nav>

          {/* Right Action button */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              id="header-start-project-btn"
              onClick={() => onOpenConsultation()}
              className="inline-flex items-center gap-2 bg-[#714B67] hover:bg-[#885B7C] text-white text-xs font-bold px-4 py-2.5 rounded-full transition-all hover:scale-[1.03] active:scale-[0.97] shadow-[0_2px_10px_rgba(113,75,103,0.3)] cursor-pointer whitespace-nowrap"
            >
              <span>Start a project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={`tel:${COMPANY_DETAILS.phoneTel}`}
              className="w-11 h-11 flex items-center justify-center rounded-full bg-slate-100 text-[#714B67] border border-slate-200"
              aria-label="Call Apex Tech"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="w-11 h-11 flex items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer with Accordion Submenus */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          role="navigation"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-b border-slate-200 px-5 pt-4 pb-6 space-y-4 shadow-xl max-h-[calc(100vh-4.5rem)] overflow-y-auto animate-fadeIn"
        >
          <div className="pb-2 border-b border-slate-100">
            <Logo size="sm" />
          </div>

          <div className="flex flex-col space-y-1 font-semibold text-slate-700 text-base">
            {/* Home */}
            <Link
              to="/"
              aria-current={isNavActive('/') ? 'page' : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2.5 px-3 rounded-xl transition-colors ${
                isNavActive('/')
                  ? 'bg-[#714B67]/10 text-[#714B67] font-bold'
                  : 'hover:text-[#714B67] hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            {/* About */}
            <Link
              to="/about"
              aria-current={isNavActive('/about') ? 'page' : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2.5 px-3 rounded-xl transition-colors ${
                isNavActive('/about')
                  ? 'bg-[#714B67]/10 text-[#714B67] font-bold'
                  : 'hover:text-[#714B67] hover:bg-slate-50'
              }`}
            >
              About
            </Link>

            {/* Services Accordion */}
            <div className="rounded-xl overflow-hidden">
              <div
                className={`flex items-center justify-between rounded-xl transition-colors ${
                  isNavActive('/services')
                    ? 'bg-[#714B67]/10 text-[#714B67] font-bold'
                    : 'hover:bg-slate-50'
                }`}
              >
                <Link
                  to="/services"
                  aria-current={isNavActive('/services') ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 py-2.5 px-3 min-h-[44px] flex items-center"
                >
                  Services
                </Link>
                <button
                  type="button"
                  aria-label="Expand Services submenu"
                  aria-expanded={mobileAccordion === 'services'}
                  onClick={() => toggleMobileAccordion('services')}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-600 hover:text-[#714B67] cursor-pointer"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileAccordion === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {mobileAccordion === 'services' && (
                <div className="ml-3 mt-1 mb-2 pl-3 border-l-2 border-slate-200 space-y-1 max-h-56 overflow-y-auto overscroll-contain">
                  <Link
                    to="/services"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-2 px-2.5 rounded-lg text-xs font-bold uppercase tracking-wider ${
                      normalizedPath === '/services'
                        ? 'text-[#714B67] bg-[#714B67]/10'
                        : 'text-[#017E84] hover:bg-slate-50'
                    }`}
                  >
                    All Services ({SERVICES.length})
                  </Link>
                  {SERVICES.map((service) => {
                    const target = `/services/${service.slug}`;
                    const active = normalizedPath === target;
                    return (
                      <Link
                        key={service.slug}
                        to={target}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block py-2 px-2.5 rounded-lg text-sm transition-colors ${
                          active
                            ? 'bg-[#714B67]/10 text-[#714B67] font-bold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-[#714B67]'
                        }`}
                      >
                        {service.title}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Process */}
            <Link
              to="/process"
              aria-current={isNavActive('/process') ? 'page' : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2.5 px-3 rounded-xl transition-colors ${
                isNavActive('/process')
                  ? 'bg-[#714B67]/10 text-[#714B67] font-bold'
                  : 'hover:text-[#714B67] hover:bg-slate-50'
              }`}
            >
              Process
            </Link>

            {/* Work Accordion */}
            <div className="rounded-xl overflow-hidden">
              <div
                className={`flex items-center justify-between rounded-xl transition-colors ${
                  isNavActive('/work')
                    ? 'bg-[#714B67]/10 text-[#714B67] font-bold'
                    : 'hover:bg-slate-50'
                }`}
              >
                <Link
                  to="/work"
                  aria-current={isNavActive('/work') ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 py-2.5 px-3 min-h-[44px] flex items-center"
                >
                  Work
                </Link>
                <button
                  type="button"
                  aria-label="Expand Work submenu"
                  aria-expanded={mobileAccordion === 'work'}
                  onClick={() => toggleMobileAccordion('work')}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-600 hover:text-[#714B67] cursor-pointer"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileAccordion === 'work' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {mobileAccordion === 'work' && (
                <div className="ml-3 mt-1 mb-2 pl-3 border-l-2 border-slate-200 space-y-1 max-h-56 overflow-y-auto overscroll-contain">
                  <Link
                    to="/work"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-2 px-2.5 rounded-lg text-xs font-bold uppercase tracking-wider ${
                      normalizedPath === '/work'
                        ? 'text-[#714B67] bg-[#714B67]/10'
                        : 'text-[#017E84] hover:bg-slate-50'
                    }`}
                  >
                    All Case Studies ({CASE_STUDIES.length})
                  </Link>
                  {CASE_STUDIES.map((project) => {
                    const target = `/work/${project.slug}`;
                    const active = normalizedPath === target;
                    return (
                      <Link
                        key={project.slug}
                        to={target}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block py-2 px-2.5 rounded-lg text-sm transition-colors ${
                          active
                            ? 'bg-[#714B67]/10 text-[#714B67] font-bold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-[#714B67]'
                        }`}
                      >
                        <div className="font-semibold">{project.client}</div>
                        <div className="text-[11px] text-slate-500 line-clamp-1">
                          {project.title}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Reviews */}
            <Link
              to="/reviews"
              aria-current={isNavActive('/reviews') ? 'page' : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2.5 px-3 rounded-xl transition-colors ${
                isNavActive('/reviews')
                  ? 'bg-[#714B67]/10 text-[#714B67] font-bold'
                  : 'hover:text-[#714B67] hover:bg-slate-50'
              }`}
            >
              Reviews
            </Link>

            {/* FAQ */}
            <Link
              to="/faq"
              aria-current={isNavActive('/faq') ? 'page' : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2.5 px-3 rounded-xl transition-colors ${
                isNavActive('/faq')
                  ? 'bg-[#714B67]/10 text-[#714B67] font-bold'
                  : 'hover:text-[#714B67] hover:bg-slate-50'
              }`}
            >
              FAQ
            </Link>

            {/* Contact */}
            <Link
              to="/contact"
              aria-current={isNavActive('/contact') ? 'page' : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={`py-2.5 px-3 rounded-xl transition-colors ${
                isNavActive('/contact')
                  ? 'bg-[#714B67]/10 text-[#714B67] font-bold'
                  : 'hover:text-[#714B67] hover:bg-slate-50'
              }`}
            >
              Contact
            </Link>
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2.5">
            <a
              href={`tel:${COMPANY_DETAILS.phoneTel}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-slate-900 font-semibold text-sm border border-slate-200"
            >
              <div className="w-8 h-8 rounded-lg bg-[#714B67]/10 flex items-center justify-center text-[#714B67]">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-slate-500">Call us directly</div>
                <div className="font-mono">{COMPANY_DETAILS.phone}</div>
              </div>
            </a>

            <a
              href={`mailto:${COMPANY_DETAILS.email}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 text-slate-900 font-semibold text-sm border border-slate-200"
            >
              <div className="w-8 h-8 rounded-lg bg-[#017E84]/10 flex items-center justify-center text-[#017E84]">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-slate-500">Email us</div>
                <div>{COMPANY_DETAILS.email}</div>
              </div>
            </a>

            <a
              href={COMPANY_DETAILS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] text-white rounded-xl font-bold text-sm shadow-sm hover:bg-[#1EBE5D] transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp ({COMPANY_DETAILS.phoneRaw})</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-3 bg-[#714B67] hover:bg-[#885B7C] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-[0_2px_10px_rgba(113,75,103,0.3)] cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
