import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Briefcase, Home } from 'lucide-react';

interface NotFoundProps {
  title?: string;
  message?: string;
}

export default function NotFound({
  title = 'Page not found',
  message = "We couldn't find the page you're looking for. Explore our core services or browse our featured case studies below.",
}: NotFoundProps) {
  return (
    <section className="pt-32 pb-24 sm:pt-40 sm:pb-32 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#714B67]/10 border border-[#714B67]/25 text-[#714B67] text-xs font-bold uppercase tracking-widest">
          <span>404 • Route Unavailable</span>
        </div>

        <h1 className="font-display font-extrabold text-4xl sm:text-6xl text-slate-900 tracking-tight">
          {title}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
          {message}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#714B67] hover:bg-[#885B7C] text-white text-sm font-bold transition-colors shadow-[0_2px_10px_rgba(113,75,103,0.3)]"
          >
            <Compass className="w-4 h-4" />
            <span>Explore Services</span>
          </Link>

          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-200 hover:border-[#017E84] text-slate-800 hover:text-[#017E84] text-sm font-bold transition-colors shadow-xs"
          >
            <Briefcase className="w-4 h-4" />
            <span>Browse Case Studies</span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back Home</span>
          </Link>
        </div>

        <div className="pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#017E84] hover:text-[#714B67] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Apex Tech homepage</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
