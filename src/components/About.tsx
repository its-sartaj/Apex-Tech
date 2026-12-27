import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  MessageSquare,
  Code2,
  Sparkles,
} from 'lucide-react';
import { COMPANY_DETAILS, SERVICES } from '../data';

const ABOUT_STUDIO_IMAGE =
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80&fm=webp';

const CORE_VALUES = [
  {
    icon: MessageSquare,
    title: 'Direct Communication',
    description:
      'You speak directly with the designers and engineers building your product — no account manager layers or endless ticket queues.',
    accent: 'text-[#017E84] bg-[#017E84]/10 border-[#017E84]/25',
  },
  {
    icon: Code2,
    title: '100% Ownership',
    description:
      'Upon delivery, you own 100% of all source code repositories, Figma design systems, visual assets, and deployment configurations with zero lock-ins.',
    accent: 'text-[#714B67] bg-[#714B67]/10 border-[#714B67]/25',
  },
  {
    icon: Zap,
    title: 'Performance-First Builds',
    description:
      'Every site is engineered with React, Next.js, TypeScript, and Tailwind CSS — tuned for clean semantic markup and 95+ Google Core Web Vitals speed.',
    accent: 'text-[#017E84] bg-[#017E84]/10 border-[#017E84]/25',
  },
  {
    icon: ShieldCheck,
    title: '30-Day Post-Launch Warranty',
    description:
      'Fixed scope, clear milestones, live staging links from week one, and a complimentary 30-day warranty for bug fixes, calibration, and minor adjustments.',
    accent: 'text-[#714B67] bg-[#714B67]/10 border-[#714B67]/25',
  },
];

export default function About() {
  return (
    <div className="bg-white">
      {/* Company Overview Hero */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-slate-50/80 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#017E84]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About {COMPANY_DETAILS.name}</span>
              </span>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[56px] text-slate-900 tracking-tight leading-[1.08]">
                {COMPANY_DETAILS.tagline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {COMPANY_DETAILS.subheadline} We are a focused digital studio uniting modern frontend engineering, bespoke Figma UI/UX design systems, and technical SEO under one integrated team — without agency fluff.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                From high-converting campaign landing pages to full multi-page brand websites and redesigns that preserve search authority, every build moves through clear sprints with clean code, transparent milestones, and live staging links from week one.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#714B67] hover:bg-[#885B7C] text-white text-sm font-bold transition-colors shadow-[0_4px_14px_rgba(113,75,103,0.3)]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-200 hover:border-[#714B67] text-slate-800 hover:text-[#714B67] text-sm font-semibold transition-colors shadow-xs"
                >
                  <span>View Featured Work</span>
                </Link>
              </div>
            </motion.div>

            {/* Studio Team Photo */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-2xl bg-slate-100 aspect-[4/3]">
                <img
                  src={ABOUT_STUDIO_IMAGE}
                  alt="Apex Tech engineering and design team collaborating on laptops"
                  width={1000}
                  height={750}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-[#2DD4BF]">
                    {COMPANY_DETAILS.name}
                  </div>
                  <div className="font-display font-bold text-lg sm:text-xl leading-snug mt-0.5">
                    Designers &amp; engineers working as one integrated studio.
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Real Stats Row */}
          <div className="mt-14 pt-10 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-7">
            {COMPANY_DETAILS.stats.map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:bg-white hover:shadow-md hover:border-[#714B67]/50 transition-all space-y-1.5"
              >
                <div className="font-display font-black text-3xl sm:text-5xl text-slate-900 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#017E84] block mb-2.5">
              Our Approach
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Built on clarity, speed, and full ownership.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 hover:border-[#714B67]/40 hover:shadow-lg transition-all space-y-4"
                >
                  <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${item.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Four Integrated Disciplines */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#017E84] block mb-2">
                What We Build
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight">
                Four integrated disciplines
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#714B67] hover:text-[#017E84] transition-colors shrink-0"
            >
              <span>View all services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group bg-slate-50 hover:bg-white rounded-3xl p-6 border border-slate-200 hover:border-[#714B67]/50 hover:shadow-lg transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#017E84]">
                    {service.timeline}
                  </span>
                  <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-[#714B67] transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {service.shortDesc}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#017E84] group-hover:text-[#714B67] transition-colors">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
