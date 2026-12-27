import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Globe,
  Palette,
  Search,
  TrendingUp,
  Layers,
  Check,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Award,
  Home,
  ChevronRight,
  Phone,
} from 'lucide-react';
import {
  SERVICES,
  PROCESS_STAGES,
  COMPANY_DETAILS,
  getServiceBySlug,
  getProjectsBySlugs,
} from '../data';
import NotFound from './NotFound';

function getServiceIcon(name: string) {
  switch (name) {
    case 'Globe':
      return <Globe className="w-6 h-6" />;
    case 'Palette':
      return <Palette className="w-6 h-6" />;
    case 'Search':
      return <Search className="w-6 h-6" />;
    case 'TrendingUp':
      return <TrendingUp className="w-6 h-6" />;
    default:
      return <Layers className="w-6 h-6" />;
  }
}

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  useEffect(() => {
    if (service) {
      document.title = service.seoTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', service.seoDescription);
    }
  }, [service]);

  if (!service) {
    return (
      <NotFound
        title="Service not found"
        message="This service URL doesn't exist. Browse our four core services or explore our featured case studies."
      />
    );
  }

  const currentIndex = SERVICES.findIndex((s) => s.slug === service.slug);
  const prevService = SERVICES[(currentIndex - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(currentIndex + 1) % SERVICES.length];
  const relatedProjects = getProjectsBySlugs(service.relatedProjectSlugs);

  return (
    <div className="bg-white">
      {/* Breadcrumb Bar */}
      <div className="pt-24 sm:pt-28 pb-4 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-[#714B67] transition-colors">
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <Link to="/services" className="hover:text-[#714B67] transition-colors">
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[#714B67] font-bold" aria-current="page">
              {service.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-slate-50/80 to-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={service.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl space-y-6"
          >
            <div className="flex flex-wrap items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#714B67] text-white flex items-center justify-center shadow-[0_4px_14px_rgba(113,75,103,0.3)]">
                {getServiceIcon(service.iconName)}
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#017E84]/10 border border-[#017E84]/25 text-[#005f63]">
                <Clock className="w-3.5 h-3.5" />
                <span>Typical Timeline: {service.timeline}</span>
              </span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.08]">
              {service.title}
            </h1>

            <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
              {service.longDesc}
            </p>

            <div className="text-xs sm:text-sm text-slate-600">
              Ideal for: <strong className="text-slate-900">{service.popularFor}</strong>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={`/contact?service=${service.slug}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#714B67] hover:bg-[#885B7C] text-white text-sm font-bold transition-all shadow-[0_4px_14px_rgba(113,75,103,0.3)]"
              >
                <span>Start This Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-200 hover:border-[#714B67] text-slate-800 hover:text-[#714B67] text-sm font-semibold transition-all shadow-xs"
              >
                <span>Explore Featured Work</span>
              </Link>
              <a
                href={`tel:${COMPANY_DETAILS.phoneTel}`}
                className="inline-flex items-center gap-2 px-4 py-3 text-xs font-bold text-slate-700 hover:text-[#017E84] transition-colors font-mono"
              >
                <Phone className="w-4 h-4 text-[#017E84]" />
                <span>{COMPANY_DETAILS.phone}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities, Deliverables & Tech Stack */}
      <section className="py-14 sm:py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-7 sm:p-9 border border-slate-200 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#017E84] block mb-2">
                  Scope &amp; Capabilities
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 flex items-center gap-2.5">
                  <Award className="w-6 h-6 text-[#714B67] shrink-0" />
                  <span>What's included in {service.title}</span>
                </h2>
              </div>

              <div className="space-y-3">
                {service.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-3 p-3.5 bg-white rounded-2xl border border-slate-200 text-sm text-slate-800 shadow-2xs"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#017E84]/10 text-[#017E84] flex items-center justify-center shrink-0 mt-0.5 border border-[#017E84]/30">
                      <Check className="w-3 h-3" />
                    </div>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-5">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">
                  Standard Deliverables
                </h3>
                <ul className="space-y-3 text-sm text-slate-700 font-medium">
                  {service.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-[#017E84] mt-1.5 shrink-0" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900">
                  Verified Tech Stack &amp; Tooling
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-[#017E84]/10 border border-[#017E84]/20 rounded-lg text-xs font-semibold text-[#005f63]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-14 sm:py-16 bg-slate-50/70 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#017E84] block mb-2">
                Execution Framework
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight">
                How we deliver this service
              </h2>
            </div>
            <Link
              to="/process"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#714B67] hover:text-[#017E84] transition-colors shrink-0"
            >
              <span>Full process breakdown</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.number}
                className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-xl bg-[#714B67] text-white font-display font-extrabold text-sm flex items-center justify-center">
                    {stage.number}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                    {stage.duration}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 leading-snug">
                  {stage.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedProjects.length > 0 && (
        <section className="py-14 sm:py-16 bg-white border-t border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#017E84] block mb-2">
                  Related Case Studies
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight">
                  See this work in production
                </h2>
              </div>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#714B67] hover:text-[#017E84] transition-colors shrink-0"
              >
                <span>View all case studies</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-[#714B67]/50 hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                    <img
                      src={project.imageUrl}
                      alt={`${project.title} — ${project.client}`}
                      width={600}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-black/15" />
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#714B67] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                    <div className="absolute bottom-3 left-4 right-4">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#00BCD4]">
                        {project.client}
                      </div>
                      <h3 className="font-display font-bold text-base text-white leading-snug mt-0.5">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {project.summary}
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#017E84] group-hover:text-[#714B67] transition-colors">
                      <span>Read Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Previous / Next Service Navigation */}
      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to={`/services/${prevService.slug}`}
              className="group p-6 rounded-3xl bg-white border border-slate-200 hover:border-[#714B67]/50 hover:shadow-md transition-all flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-[#714B67] group-hover:text-white text-slate-700 flex items-center justify-center transition-colors shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Previous Service
                </div>
                <div className="font-display font-bold text-base sm:text-lg text-slate-900 group-hover:text-[#714B67] transition-colors leading-snug">
                  {prevService.title}
                </div>
              </div>
            </Link>

            <Link
              to={`/services/${nextService.slug}`}
              className="group p-6 rounded-3xl bg-white border border-slate-200 hover:border-[#714B67]/50 hover:shadow-md transition-all flex items-center justify-between gap-4 text-right sm:flex-row-reverse"
            >
              <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-[#714B67] group-hover:text-white text-slate-700 flex items-center justify-center transition-colors shrink-0">
                <ArrowRight className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Next Service
                </div>
                <div className="font-display font-bold text-base sm:text-lg text-slate-900 group-hover:text-[#714B67] transition-colors leading-snug">
                  {nextService.title}
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
