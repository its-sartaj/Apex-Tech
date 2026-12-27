import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Globe, Palette, Search, TrendingUp, ArrowRight, Layers, Check } from 'lucide-react';
import { SERVICES, COMPANY_DETAILS } from '../data';

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Globe':
        return <Globe className="w-5 h-5" />;
      case 'Palette':
        return <Palette className="w-5 h-5" />;
      case 'Search':
        return <Search className="w-5 h-5" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5" />;
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-16 sm:py-20 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#017E84] mb-3 block">
            What We Do
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight">
            Four disciplines, one integrated team.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 mt-4 leading-relaxed font-normal">
            No endless handoffs between disconnected agencies. Select any discipline below to explore full scope, deliverables, process steps, and related case studies.
          </p>
        </motion.div>

        {/* 4 Service Cards — Each Links to Its Dedicated Clean URL Detail Page */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.slug}
              id={`service-card-${service.id}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-3xl p-8 transition-all duration-200 border border-slate-200 hover:border-[#714B67]/60 hover:shadow-xl bg-white flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#714B67]/10 border border-[#714B67]/20 text-[#714B67] group-hover:bg-[#714B67] group-hover:text-white transition-colors flex items-center justify-center shadow-sm">
                    {getServiceIcon(service.iconName)}
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    {service.timeline}
                  </span>
                </div>

                <Link to={`/services/${service.slug}`} className="block focus:outline-none">
                  <h2 className="font-display font-bold text-2xl text-slate-900 group-hover:text-[#714B67] transition-colors mb-2.5">
                    {service.title}
                  </h2>
                </Link>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {service.shortDesc}
                </p>

                {/* Key Highlights */}
                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-[#017E84] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {service.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-semibold text-[#017E84] bg-[#017E84]/10 border border-[#017E84]/20 px-2.5 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                  {service.technologies.length > 4 && (
                    <span className="text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-2 py-1 rounded-md">
                      +{service.technologies.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 text-xs font-semibold">
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#714B67] hover:bg-[#885B7C] text-white font-bold transition-colors shadow-xs"
                >
                  <span>View Service Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                {onSelectService ? (
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1 text-[#017E84] hover:text-[#714B67] font-bold transition-colors cursor-pointer"
                  >
                    <span>Quick Inquiry</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    to={`/contact?service=${service.slug}`}
                    className="inline-flex items-center gap-1 text-[#017E84] hover:text-[#714B67] font-bold transition-colors"
                  >
                    <span>Discuss Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-900">
              Need a custom combination of services?
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Direct engineering line:{' '}
              <a href={`tel:${COMPANY_DETAILS.phoneTel}`} className="font-mono font-bold text-slate-900 underline">
                {COMPANY_DETAILS.phone}
              </a>{' '}
              • Response within 2 hours.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#714B67] hover:bg-[#885B7C] text-white text-xs font-bold transition-colors shadow-[0_2px_10px_rgba(113,75,103,0.3)] shrink-0"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
