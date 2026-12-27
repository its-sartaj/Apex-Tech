import { ArrowRight, Layers, Compass, Briefcase, Star, HelpCircle, PhoneCall } from 'lucide-react';
import { PageRoute, getRouteHref } from '../router';

interface PageCardItem {
  route: PageRoute;
  title: string;
  eyebrow: string;
  description: string;
  cta: string;
  icon: typeof Layers;
  accent: string;
}

const PAGE_CARDS: PageCardItem[] = [
  {
    route: '/services',
    title: 'Services',
    eyebrow: '4 Core Disciplines',
    description: 'Modern web development, UI/UX design systems, technical SEO, and conversion landing pages.',
    cta: 'View Services',
    icon: Layers,
    accent: 'text-[#714B67] bg-[#714B67]/10 border-[#714B67]/20',
  },
  {
    route: '/process',
    title: 'Our Process',
    eyebrow: 'Step-by-Step Ascent',
    description: 'From discovery and Figma prototyping to clean frontend engineering and launch QA.',
    cta: 'Explore Process',
    icon: Compass,
    accent: 'text-[#017E84] bg-[#017E84]/10 border-[#017E84]/20',
  },
  {
    route: '/work',
    title: 'Featured Work',
    eyebrow: '6 Case Studies',
    description: 'Production websites, interactive web apps, design portfolios, and SEO growth stories.',
    cta: 'Browse Portfolio',
    icon: Briefcase,
    accent: 'text-[#714B67] bg-[#714B67]/10 border-[#714B67]/20',
  },
  {
    route: '/reviews',
    title: 'Client Reviews',
    eyebrow: '5.0 Star Rating',
    description: 'Verified testimonials from founders, creative directors, and business leaders.',
    cta: 'Read Reviews',
    icon: Star,
    accent: 'text-[#017E84] bg-[#017E84]/10 border-[#017E84]/20',
  },
  {
    route: '/faq',
    title: 'FAQ',
    eyebrow: 'Clear Answers',
    description: 'Everything about turnaround timelines, code ownership, SEO migrations, and warranties.',
    cta: 'View FAQ',
    icon: HelpCircle,
    accent: 'text-[#714B67] bg-[#714B67]/10 border-[#714B67]/20',
  },
  {
    route: '/contact',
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#017E84] mb-2.5 block">
            Explore Apex Tech
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Dedicated pages for every part of our studio.
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Jump directly to services, our build process, selected case studies, client reviews, FAQs, or contact details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PAGE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <a
                key={card.route}
                href={getRouteHref(card.route)}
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
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
