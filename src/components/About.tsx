import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  MessageSquare,
  Code2,
  MapPin,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { COMPANY_DETAILS, SERVICES } from '../data';

const CORE_VALUES = [
  {
    icon: MessageSquare,
    title: 'Direct Communication',
    description:
      'You speak directly with the designers and engineers building your product via phone, WhatsApp, and email — no account manager layers or endless ticket queues.',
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
      {/* Studio Story Hero */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-slate-50/80 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#017E84]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About {COMPANY_DETAILS.name}</span>
              </span>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.08]">
                {COMPANY_DETAILS.tagline}
              </h1>

              <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
                {COMPANY_DETAILS.subheadline} We combine modern frontend engineering, bespoke Figma UI/UX design systems, and technical SEO under one integrated team — without agency fluff.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Whether launching a high-converting campaign landing page, redesigning a brand portal without losing search rankings, or building a full multi-page web platform, every project moves through clear sprints with live staging links and guaranteed deliverables.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#714B67] hover:bg-[#885B7C] text-white text-sm font-bold transition-colors shadow-[0_4px_14px_rgba(113,75,103,0.3)]"
                >
                  <span>Start a project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-200 hover:border-[#714B67] text-slate-800 hover:text-[#714B67] text-sm font-semibold transition-colors shadow-xs"
                >
                  <span>Explore Featured Work</span>
                </Link>
              </div>
            </motion.div>

            {/* Studio Snapshot Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl bg-gradient-to-b from-[#11141C] to-[#0d0f16] text-white p-7 sm:p-8 shadow-2xl border border-white/10 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-[#2DD4BF]">
                      Studio Profile
                    </div>
                    <div className="font-display font-extrabold text-2xl mt-0.5">
                      {COMPANY_DETAILS.name}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-400/20 px-3 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Available</span>
                  </span>
                </div>

                <div className="space-y-4 text-sm text-slate-200">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#2DD4BF] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                        Location
                      </div>
                      <div>{COMPANY_DETAILS.location}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#2DD4BF] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                        Working Hours
                      </div>
                      <div>{COMPANY_DETAILS.hours}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#2DD4BF] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                        Direct Desk
                      </div>
                      <a
                        href={`tel:${COMPANY_DETAILS.phoneTel}`}
                        className="font-mono font-bold text-white hover:text-[#2DD4BF] transition-colors"
                      >
                        {COMPANY_DETAILS.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#2DD4BF] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                        Email
                      </div>
                      <a
                        href={`mailto:${COMPANY_DETAILS.email}`}
                        className="font-mono text-white hover:text-[#2DD4BF] transition-colors break-all"
                      >
                        {COMPANY_DETAILS.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-[#2DD4BF] shrink-0" />
                  <span>{COMPANY_DETAILS.responseTime}</span>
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
              How We Operate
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

      {/* What We Do — Links to Individual Service Pages */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#017E84] block mb-2">
                Our Capabilities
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
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-14 p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display font-bold text-2xl text-slate-900">
                Ready to build with Apex Tech?
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Book a free 20-minute discovery call and get a clear scope roadmap within 24 hours.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#714B67] hover:bg-[#885B7C] text-white text-sm font-bold transition-colors shadow-[0_2px_10px_rgba(113,75,103,0.3)] shrink-0"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
