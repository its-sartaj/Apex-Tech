import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Compass, Briefcase, Star, HelpCircle, PhoneCall, Users } from 'lucide-react';
import { SERVICES, CASE_STUDIES } from '../data';

interface PageCardItem {
  to: string;
  title: string;
  eyebrow: string;
  description: string;
  cta: string;
  icon: typeof Layers;
  accent: string;
}

const PAGE_CARDS: PageCardItem[] = [
  {
    to: '/services',
    title: 'Services',
    eyebrow: `${SERVICES.length} Core Disciplines`,
    description: 'Modern web development, UI/UX design systems, technical SEO, and conversion landing pages.',
    cta: 'View All Services',
    icon: Layers,
    accent: 'text-[#714B67] bg-[#714B67]/10 border-[#714B67]/20',
  },
  {
    to: '/process',
    title: 'Our Process',
    eyebrow: 'Step-by-Step Ascent',
    description: 'From discovery and Figma prototyping to clean frontend engineering and launch QA.',
    cta: 'Explore Process',
    icon: Compass,
    accent: 'text-[#017E84] bg-[#017E84]/10 border-[#017E84]/20',
  },
  {
    to: '/work',
    title: 'Featured Work',
    eyebrow: `${CASE_STUDIES.length} Case Studies`,
    description: 'Production websites, interactive web apps, design portfolios, and SEO growth stories.',
    cta: 'Browse Portfolio',
    icon: Briefcase,
    accent: 'text-[#714B67] bg-[#714B67]/10 border-[#714B67]/20',
  },
  {
    to: '/reviews',
    title: 'Client Reviews',
    eyebrow: '5.0 Star Rating',
    description: 'Verified testimonials from founders, creative directors, and business leaders.',
    cta: 'Read Reviews',
    icon: Star,
    accent: 'text-[#017E84] bg-[#017E84]/10 border-[#017E84]/20',
  },
  {
    to: '/faq',
    title: 'FAQ',
    eyebrow: 'Clear Answers',
    description: 'Everything about turnaround timelines, code ownership, SEO migrations, and warranties.',
    cta: 'View FAQ',
    icon: HelpCircle,
    accent: 'text-[#714B67] bg-[#714B67]/10 border-[#714B67]/20',
  },
  {
    to: '/contact',
    title: 'Contact Us',
    eyebrow: '2h Fast Response',
    description: 'Reach our team directly via phone, WhatsApp, email, or the project inquiry form.',
    cta: 'Get in Touch',
    icon: PhoneCall,
    accent: 'text-[#017E84] bg-[#017E84]/10 border-[#017E84]/20',
  },
];

export default function HomeOverview() {
  return (
    <section className="py-16 sm:py-20 bg-slate-50/70 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#017E84] mb-2.5 block">
              Explore Apex Tech
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Dedicated pages for every part of our studio.
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Jump directly to about us, services, our build process, selected case studies, client reviews, FAQs, or contact details.
            </p>
          </div>

          {/* About Spotlight Strip */}
          <Link
            to="/about"
            className="mb-6 group bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 hover:border-[#714B67]/50 hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-5"
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#714B67]/10 border border-[#714B67]/20 text-[#714B67] flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#017E84]">
                  Who We Are
                </span>
                <h3 className="font-display font-bold text-xl text-slate-900 group-hover:text-[#714B67] transition-colors">
                  About Apex Tech
                </h3>
                <p className="text-sm text-slate-600 mt-0.5 max-w-2xl">
                  Direct engineer communication, 100% client code ownership, performance-first builds, and a 30-day post-launch warranty.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#714B67] group-hover:text-[#017E84] transition-colors shrink-0">
              <span>Learn More About Us</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PAGE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group bg-white rounded-3xl p-7 border border-slate-200 hover:border-[#714B67]/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${card.accent}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {card.eyebrow}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-xl text-slate-900 group-hover:text-[#714B67] transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mt-1.5">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#017E84] group-hover:text-[#714B67] transition-colors">
                    <span>{card.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Direct Links to Individual Services & Featured Case Studies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#714B67]">
              Direct Service Pages
            </h3>
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="px-3.5 py-2 rounded-full bg-slate-50 hover:bg-[#714B67] text-slate-800 hover:text-white border border-slate-200 text-xs font-semibold transition-colors"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#017E84]">
              Direct Case Study Pages
            </h3>
            <div className="flex flex-wrap gap-2">
              {CASE_STUDIES.map((project) => (
                <Link
                  key={project.slug}
                  to={`/work/${project.slug}`}
                  className="px-3.5 py-2 rounded-full bg-slate-50 hover:bg-[#017E84] text-slate-800 hover:text-white border border-slate-200 text-xs font-semibold transition-colors"
                >
                  {project.client}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
