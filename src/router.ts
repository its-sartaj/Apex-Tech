import { useState, useEffect, useCallback } from 'react';

export type PageRoute =
  | '/'
  | '/services'
  | '/process'
  | '/work'
  | '/reviews'
  | '/faq'
  | '/contact';

export interface RouteMeta {
  title: string;
  label: string;
  href: string;
  description: string;
}

export const ROUTE_META: Record<PageRoute, RouteMeta> = {
  '/': {
    title: 'Apex Tech | Modern Web Development, UI/UX Design & SEO Agency',
    label: 'Home',
    href: '#/',
    description:
      'Apex Tech is a premier digital studio offering modern web development, UI/UX design systems, technical SEO, and conversion marketing.',
  },
  '/services': {
    title: 'Services | Apex Tech — Web Development, UI/UX & SEO',
    label: 'Services',
    href: '#/services',
    description:
      'Explore our four core disciplines: Modern Web Development, UI/UX & Brand Design, Technical SEO & Speed Optimization, and Conversion Landing Pages.',
  },
  '/process': {
    title: 'Our Process | Apex Tech — How We Build',
    label: 'Process',
    href: '#/process',
    description:
      'See how every project climbs from Discovery & Scope to UI/UX Design, Agile Build, and Summit Launch.',
  },
  '/work': {
    title: 'Featured Work & Case Studies | Apex Tech',
    label: 'Work',
    href: '#/work',
    description:
      'Explore real production websites, UI/UX design systems, and technical SEO case studies built by Apex Tech.',
  },
  '/reviews': {
    title: 'Client Reviews | Apex Tech',
    label: 'Reviews',
    href: '#/reviews',
    description:
      'Read verified feedback from founders, creative directors, and partners who worked with Apex Tech.',
  },
  '/faq': {
    title: 'FAQ | Apex Tech — Frequently Asked Questions',
    label: 'FAQ',
    href: '#/faq',
    description:
      'Clear answers about starting a project, turnaround timelines, code ownership, SEO, and post-launch warranties.',
  },
  '/contact': {
    title: 'Contact Us | Apex Tech — Start Your Project',
    label: 'Contact',
    href: '#/contact',
    description:
      'Reach Apex Tech directly by phone, WhatsApp, email, or project inquiry form. Response within 2 hours.',
  },
};

export const NAV_ITEMS: { label: string; route: PageRoute; href: string }[] = [
  { label: 'Home', route: '/', href: '#/' },
  { label: 'Services', route: '/services', href: '#/services' },
  { label: 'Process', route: '/process', href: '#/process' },
  { label: 'Work', route: '/work', href: '#/work' },
  { label: 'Reviews', route: '/reviews', href: '#/reviews' },
  { label: 'FAQ', route: '/faq', href: '#/faq' },
  { label: 'Contact', route: '/contact', href: '#/contact' },
];

export function parseHashRoute(hash: string): PageRoute {
  const cleaned = hash
    .replace(/^#/, '')
    .split('?')[0]
    .replace(/\/+$/, '')
    .toLowerCase();

  if (!cleaned || cleaned === '/') return '/';

  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;

  switch (normalized) {
    case '/services':
      return '/services';
    case '/process':
      return '/process';
    case '/work':
      return '/work';
    case '/reviews':
    case '/testimonials':
      return '/reviews';
    case '/faq':
      return '/faq';
    case '/contact':
      return '/contact';
    default:
      return '/';
  }
}

export function getRouteHref(route: PageRoute): string {
  return ROUTE_META[route].href;
}

export function useRoute() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : '/'
  );

  useEffect(() => {
    const syncRoute = () => {
      const next = parseHashRoute(window.location.hash);
      setRoute(next);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    document.title = ROUTE_META[route].title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', ROUTE_META[route].description);
    }
  }, [route]);

  const navigate = useCallback((nextRoute: PageRoute) => {
    const targetHash = getRouteHref(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

  return { route, navigate };
}
