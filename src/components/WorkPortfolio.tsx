import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CASE_STUDIES, COMPANY_DETAILS } from '../data';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import AutoSlideGallery from './AutoSlideGallery';

export default function WorkPortfolio() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'web' | 'uiux' | 'seo'>('all');

  const filteredProjects = activeFilter === 'all'
    ? CASE_STUDIES
    : CASE_STUDIES.filter((item) => item.category === activeFilter);

  return (
    <section id="work" className="py-16 sm:py-20 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header and Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#017E84] mb-3 block">
              Featured Case Studies &amp; Work
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight">
              Crafted websites &amp; design systems.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 mt-3 font-normal">
              Explore our real production websites, modern UI/UX design prototypes, and technical search visibility projects.
            </p>
          </div>

          {/* Filter Pills */}
          <div role="tablist" aria-label="Filter case studies" className="flex flex-wrap items-center gap-2 lg:justify-end">
            <button
              role="tab"
              aria-selected={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[#714B67] text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-[#714B67]'
              }`}
            >
              All Work ({CASE_STUDIES.length})
            </button>
            <button
              role="tab"
              aria-selected={activeFilter === 'web'}
              onClick={() => setActiveFilter('web')}
              className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === 'web'
                  ? 'bg-[#714B67] text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-[#714B67]'
              }`}
            >
              Websites
            </button>
            <button
              role="tab"
              aria-selected={activeFilter === 'uiux'}
              onClick={() => setActiveFilter('uiux')}
              className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === 'uiux'
                  ? 'bg-[#714B67] text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-[#714B67]'
              }`}
            >
              UI/UX &amp; Brand
            </button>
            <button
              role="tab"
              aria-selected={activeFilter === 'seo'}
              onClick={() => setActiveFilter('seo')}
              className={`px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFilter === 'seo'
                  ? 'bg-[#714B67] text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:border-[#714B67]'
              }`}
            >
              SEO &amp; Speed
            </button>
          </div>
        </motion.div>

        {/* Work Grid — Each Card Navigates to Its Dedicated Clean URL Page */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex"
            >
              <Link
                id={`case-study-${project.id}`}
                to={`/work/${project.slug}`}
                aria-label={`View ${project.title} case study details`}
                className="w-full bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-[#714B67]/40 hover:shadow-xl transition-all duration-300 flex flex-col group focus:outline-none focus:ring-2 focus:ring-[#714B67]"
              >
                {/* Auto-Sliding Photo Showcase Container */}
                <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                  <AutoSlideGallery
                    images={
                      project.galleryImages && project.galleryImages.length > 0
                        ? project.galleryImages
                        : [project.imageUrl]
                    }
                    alt={`${project.title} - ${project.category.toUpperCase()} Project by Apex Tech`}
                    intervalMs={3800}
                    initialDelayMs={index * 600}
                    showDots
                    dotsPosition="top-center"
                    imgClassName="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700 ease-out"
                  />

                  {/* Dark Vignette Overlay for Crisp Typography on photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-black/20 pointer-events-none z-10" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-black/70 md:backdrop-blur-md text-white border border-white/20">
                      {project.category.toUpperCase()}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-black/65 md:backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#714B67] group-hover:text-white transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Client Label on Photo */}
                  <div className="absolute bottom-3 left-4 right-4 z-10">
                    <div className="text-[11px] font-bold uppercase tracking-widest text-[#00BCD4] drop-shadow-sm">
                      {project.client}
                    </div>
                    <h2 className="font-display font-bold text-base sm:text-[17px] text-white leading-snug mt-0.5 drop-shadow-md">
                      {project.title}
                    </h2>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal line-clamp-3">
                    {project.summary}
                  </p>

                  {/* Metrics Highlight */}
                  <div className="grid grid-cols-3 gap-2 px-2.5 py-3 bg-slate-50 rounded-2xl border border-slate-200">
                    {project.impactMetrics.map((metric) => (
                      <div key={metric.label} className="text-center min-w-0 flex flex-col justify-between">
                        <div className="font-display font-extrabold text-xs sm:text-[13px] text-slate-900 leading-tight">
                          {metric.value}
                        </div>
                        <div className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wide text-slate-500 mt-1 leading-tight break-words">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech chips & Action */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <div className="flex flex-wrap gap-1.5 max-w-[68%]">
                      {project.techStack.slice(0, 2).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-[11px] text-slate-700 font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 2 && (
                        <span className="px-1.5 py-0.5 bg-slate-100 rounded text-[10px] text-slate-500">
                          +{project.techStack.length - 2}
                        </span>
                      )}
                    </div>
                    <span className="font-bold text-[#017E84] group-hover:text-[#714B67] group-hover:translate-x-1 transition-all inline-flex items-center gap-1 shrink-0">
                      <span>View Project</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom Contact Callout */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 p-8 rounded-3xl bg-white border border-slate-200 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h2 className="font-display font-bold text-2xl text-slate-900">
              Have a product idea or overhaul in mind?
            </h2>
            <p className="text-sm text-slate-600 mt-1 font-normal">
              Direct engineering line:{' '}
              <a href={`tel:${COMPANY_DETAILS.phoneTel}`} className="text-slate-900 font-mono font-bold underline">
                {COMPANY_DETAILS.phone}
              </a>{' '}
              • Response within 2 hours.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-6 py-3.5 bg-[#714B67] hover:bg-[#885B7C] text-white text-xs font-bold rounded-full transition-colors shrink-0 inline-flex items-center gap-2 shadow-[0_2px_10px_rgba(113,75,103,0.3)]"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
