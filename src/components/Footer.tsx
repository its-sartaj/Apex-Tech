import { Link } from 'react-router-dom';
import { Phone, Mail, MessageSquare, ArrowUp } from 'lucide-react';
import { COMPANY_DETAILS, SERVICES } from '../data';
import Logo from './Logo';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <footer id="site-footer" className="bg-slate-50 text-slate-700 pt-16 pb-20 sm:pb-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex focus:outline-none">
              <Logo size="lg" />
            </Link>

            <p className="text-sm text-slate-600 max-w-sm leading-relaxed font-normal">
              Full-service digital studio specializing in modern web development, UI/UX design systems, technical SEO, and high-conversion digital marketing.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Taking Q3/Q4 Projects</span>
              </div>
            </div>
          </div>

          {/* Disciplines Col */}
          <div>
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-slate-900 mb-4">
              Disciplines
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-600">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-[#714B67] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/reviews" className="hover:text-[#714B67] transition-colors">
                  Verified Client Reviews
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#714B67] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Ascent Process Col */}
          <div>
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-slate-900 mb-4">
              The Ascent
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li>
                <Link to="/process" className="hover:text-[#714B67] transition-colors">
                  01 Discovery &amp; Scope
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-[#714B67] transition-colors">
                  02 Route &amp; UI/UX Design
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-[#714B67] transition-colors">
                  03 Agile Climb &amp; Build
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-[#714B67] transition-colors">
                  04 Summit Launch &amp; Scale
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-[#714B67] transition-colors">
                  Selected Case Studies
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact Col */}
          <div>
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-slate-900 mb-4">
              Direct Contact
            </h3>
            <div className="space-y-3 text-xs">
              <a
                href={`tel:${COMPANY_DETAILS.phoneTel}`}
                className="flex items-center gap-2 text-slate-800 hover:text-[#714B67] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#714B67]" />
                <span className="font-bold font-mono text-sm">{COMPANY_DETAILS.phone}</span>
              </a>

              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="flex items-center gap-2 text-slate-700 hover:text-[#714B67] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#017E84]" />
                <span className="font-mono">{COMPANY_DETAILS.email}</span>
              </a>

              <a
                href={COMPANY_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-emerald-700 hover:underline font-bold pt-1"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp: {COMPANY_DETAILS.phoneRaw}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright & back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {COMPANY_DETAILS.name}. All rights reserved. 100% client code ownership.
          </div>

          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-[#714B67] text-slate-600 transition-colors">Home</Link>
            <Link to="/about" className="hover:text-[#714B67] text-slate-600 transition-colors">About</Link>
            <Link to="/services" className="hover:text-[#714B67] text-slate-600 transition-colors">Services</Link>
            <Link to="/work" className="hover:text-[#714B67] text-slate-600 transition-colors">Portfolio</Link>
            <Link to="/contact" className="hover:text-[#714B67] text-slate-600 transition-colors">Contact</Link>
            <button
              onClick={scrollToTop}
              className="w-11 h-11 flex items-center justify-center rounded-full bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-sm transition-colors cursor-pointer"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
