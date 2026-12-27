import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Home,
  Layers,
  Target,
  Lightbulb,
  TrendingUp,
  Image as ImageIcon,
  Phone,
} from 'lucide-react';
import { CASE_STUDIES, COMPANY_DETAILS, getProjectBySlug } from '../data';
import NotFound from './NotFound';

const CATEGORY_LABELS: Record<string, string> = {
  web: 'Websites',
  uiux: 'UI/UX & Brand',
  seo: 'SEO & Speed',
  marketing: 'Growth & Marketing',
};

export default function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  useEffect(() => {
    setActiveGalleryIndex(0);
    if (project) {
      document.title = project.seoTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', project.seoDescription);
    }
  }, [project]);

  if (!project) {
    return (
      <NotFound
        title="Case study not found"
        message="This project URL doesn't exist. Browse our featured work or explore our core services."
      />
    );
  }

  const currentIndex = CASE_STUDIES.findIndex((p) => p.slug === project.slug);
  const prevProject = CASE_STUDIES[(currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length];
  const nextProject = CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length];

  const gallery = project.galleryImages && project.galleryImages.length > 0
    ? project.galleryImages
    : [project.imageUrl];
  const activeImage = gallery[activeGalleryIndex] || project.imageUrl;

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
            <Link to="/work" className="hover:text-[#714B67] transition-colors">
              Work
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
            <span className="text-[#714B67] font-bold" aria-current="page">
              {project.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-slate-50/80 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div className="max-w-4xl space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#714B67] text-white">
                  {CATEGORY_LABELS[project.category] || project.category.toUpperCase()}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-[#005f63] bg-[#017E84]/10 border border-[#017E84]/25 px-3.5 py-1.5 rounded-full">
                  {project.client}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.08]">
                {project.title}
              </h1>

              <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-3xl">
                {project.summary}
              </p>
            </div>

            {/* Hero Image & Gallery */}
            <div className="space-y-4">
              <div className="relative w-full h-72 sm:h-[420px] lg:h-[480px] rounded-3xl overflow-hidden bg-slate-900 shadow-2xl border border-slate-200">
                <img
                  src={activeImage}
                  alt={`${project.title} — ${project.client}`}
                  width={1200}
                  height={675}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
              </div>

              {gallery.length > 1 && (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 mr-1">
                    <ImageIcon className="w-3.5 h-3.5 text-[#017E84]" />
                    <span>Visuals:</span>
                  </span>
                  {gallery.map((img, idx) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveGalleryIndex(idx)}
                      aria-label={`View visual ${idx + 1} for ${project.title}`}
                      className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        activeGalleryIndex === idx
                          ? 'border-[#714B67] scale-105 shadow-md'
                          : 'border-slate-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${project.client} screenshot ${idx + 1}`}
                        width={96}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Structured Case Study Sections */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Challenge & Approach */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            <div className="bg-slate-50 rounded-3xl p-7 sm:p-9 border border-slate-200 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#714B67]">
                <Target className="w-4 h-4" />
                <span>Challenge</span>
              </div>
              <h2 className="font-display font-bold text-2xl text-slate-900">
                What {project.client} needed
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-7 sm:p-9 border border-slate-200 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#017E84]">
                <Lightbulb className="w-4 h-4" />
                <span>Approach &amp; Solution</span>
              </div>
              <h2 className="font-display font-bold text-2xl text-slate-900">
                How we built it
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {project.approach}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-200">
                {project.fullDescription}
              </p>
            </div>
          </div>

          {/* Outcome / Results */}
          <div className="bg-slate-50 rounded-3xl p-7 sm:p-9 border border-slate-200 space-y-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#017E84]">
              <TrendingUp className="w-4 h-4" />
              <span>Outcome &amp; Results</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.impactMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white rounded-2xl p-6 border border-slate-200 text-center shadow-2xs"
                >
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-[#017E84] leading-tight">
                    {metric.value}
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-600 mt-2">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Deliverables / Tech Stack */}
          <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-900">
              <Layers className="w-4 h-4 text-[#714B67]" />
              <span>Deliverables &amp; Production Tech Stack</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#11141C] to-[#1C1420] text-white shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#2DD4BF] block">
                Build Something Similar
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
                Ready to launch a project like {project.client}?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Speak directly with our engineering desk at{' '}
                <a href={`tel:${COMPANY_DETAILS.phoneTel}`} className="font-mono font-bold text-white underline hover:text-[#2DD4BF]">
                  {COMPANY_DETAILS.phone}
                </a>{' '}
                or send your scope for a response within 2 hours.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#714B67] hover:bg-[#885B7C] text-white text-sm font-bold transition-colors shadow-md"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${COMPANY_DETAILS.phoneTel}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-colors font-mono"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Previous / Next Case Study Navigation */}
      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to={`/work/${prevProject.slug}`}
              className="group p-6 rounded-3xl bg-white border border-slate-200 hover:border-[#714B67]/50 hover:shadow-md transition-all flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-[#714B67] group-hover:text-white text-slate-700 flex items-center justify-center transition-colors shrink-0">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Previous Case Study • {prevProject.client}
                </div>
                <div className="font-display font-bold text-base sm:text-lg text-slate-900 group-hover:text-[#714B67] transition-colors leading-snug">
                  {prevProject.title}
                </div>
              </div>
            </Link>

            <Link
              to={`/work/${nextProject.slug}`}
              className="group p-6 rounded-3xl bg-white border border-slate-200 hover:border-[#714B67]/50 hover:shadow-md transition-all flex items-center justify-between gap-4 text-right sm:flex-row-reverse"
            >
              <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-[#714B67] group-hover:text-white text-slate-700 flex items-center justify-center transition-colors shrink-0">
                <ArrowRight className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Next Case Study • {nextProject.client}
                </div>
                <div className="font-display font-bold text-base sm:text-lg text-slate-900 group-hover:text-[#714B67] transition-colors leading-snug">
                  {nextProject.title}
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
