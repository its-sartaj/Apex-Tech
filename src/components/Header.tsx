import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, Menu, X, ArrowRight, MessageSquare } from 'lucide-react';
import { COMPANY_DETAILS } from '../data';
import Logo from './Logo';

interface HeaderProps {
  onOpenConsultation: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'Work', to: '/work' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export default function Header({ onOpenConsultation }: HeaderProps) {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isNavActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm py-3'
          : 'bg-white/85 backdrop-blur-sm border-b border-slate-100 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            id="brand-logo"
            className="focus:outline-none inline-flex items-center shrink-0"
          >
            <Logo size="md" />
          </Link>

          {/* Desktop Nav Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-6 text-[14px] xl:text-[15px] font-semibold text-slate-700">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap transition-all py-1 relative group ${
                    isActive
                      ? 'text-[#714B67]'
                      : 'hover:text-[#714B67] hover:-translate-y-0.5'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#714B67] transition-all ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {/* Direct Phone link */}
            <a
              id="header-phone-btn"
              href={`tel:${COMPANY_DETAILS.phoneTel}`}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-bold bg-slate-50 hover:bg-slate-100 text-slate-800 transition-all hover:scale-[1.03] active:scale-[0.97] border border-slate-200 whitespace-nowrap"
              title="Direct Call to Apex Tech"
            >
              <Phone className="w-3.5 h-3.5 text-[#017E84]" />
              <span className="font-mono tracking-tight">{COMPANY_DETAILS.phone}</span>
            </a>

            {/* Direct Email link */}
            <a
              id="header-email-btn"
              href={`mailto:${COMPANY_DETAILS.email}`}
              className="hidden xl:inline-flex items-center gap-2 px-3 py-2 rounded-full text-xs font-bold bg-slate-50 hover:bg-slate-100 text-slate-800 transition-all hover:scale-[1.03] active:scale-[0.97] border border-slate-200 whitespace-nowrap"
              title="Send email to Apex Tech"
            >
              <Mail className="w-3.5 h-3.5 text-[#017E84]" />
              <span>{COMPANY_DETAILS.email}</span>
            </a>

            {/* Primary CTA */}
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
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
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

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          role="navigation"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-b border-slate-200 px-5 pt-4 pb-6 space-y-4 shadow-xl overflow-hidden transition-all duration-200 animate-fadeIn"
        >
          <div className="pb-2 border-b border-slate-100">
            <Logo size="sm" />
          </div>

          <div className="flex flex-col space-y-2 font-semibold text-slate-700 text-base">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 px-3 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-[#714B67]/10 text-[#714B67] font-bold'
                      : 'hover:text-[#714B67] hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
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
