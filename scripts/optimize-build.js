import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const indexPath = path.join(distDir, 'index.html');

const SITE_ORIGIN = 'https://www.apextech.publicvm.com';
const SITE_BASE = (process.env.VITE_BASE_PATH || '/').replace(/\/+$/, '');
const SITE_URL = `${SITE_ORIGIN}${SITE_BASE}`;
const DEFAULT_OG_IMAGE = 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80';
const ABOUT_STUDIO_IMAGE = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80&fm=webp';

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found!');
  process.exit(1);
}

let html = fs.readFileSync(indexPath, 'utf8');

// 1. Inline all CSS files into <head>
const assetsDir = path.join(distDir, 'assets');
let inlinedStyles = '';
if (fs.existsSync(assetsDir)) {
  const cssFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith('.css'));

  for (const file of cssFiles) {
    const cssPath = path.join(assetsDir, file);
    const cssContent = fs.readFileSync(cssPath, 'utf8');
    inlinedStyles += `<style data-inlined="apex-core">${cssContent}</style>`;

    const linkRegex = new RegExp(`<link[^>]*rel=["']stylesheet["'][^>]*href=["'][^"']*${file}["'][^>]*>`, 'gi');
    html = html.replace(linkRegex, '');
    console.log(`Inlining CSS: ${file} (${(cssContent.length / 1024).toFixed(1)} kB)`);
  }
}

if (inlinedStyles) {
  html = html.replace('</head>', `${inlinedStyles}\n</head>`);
}

// 2. Move module scripts to the bottom of <body> for instant LCP
const scriptRegex = /<script\s+type="module"[^>]*src="[^"]*"[^>]*><\/script>/gi;
const scripts = [];
let match;
while ((match = scriptRegex.exec(html)) !== null) {
  scripts.push(match[0]);
}

if (scripts.length > 0) {
  html = html.replace(scriptRegex, '');
  const scriptTags = scripts.join('\n');
  html = html.replace('</body>', `${scriptTags}\n</body>`);
  console.log(`Moved ${scripts.length} module script(s) to end of body for instant LCP`);
}

// 3. Move JSON-LD script from <head> to before </body> to keep <head> ultra-lean
const jsonLdRegex = /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/gi;
const jsonLds = [];
let ldMatch;
while ((ldMatch = jsonLdRegex.exec(html)) !== null) {
  jsonLds.push(ldMatch[0]);
}

if (jsonLds.length > 0) {
  html = html.replace(jsonLdRegex, '');
  const jsonLdTags = jsonLds.join('\n');
  html = html.replace('</body>', `${jsonLdTags}\n</body>`);
  console.log('Moved JSON-LD structured data to end of body');
}

// Write optimized Home dist/index.html (retains pre-rendered Hero shell for Frame-0 LCP)
fs.writeFileSync(indexPath, html, 'utf8');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Load real centralized data (Node 20 compatible JSON)
const services = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/services.json'), 'utf8'));
const projects = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/projects.json'), 'utf8'));

// Real verified reviews matching src/data/index.ts
const REAL_REVIEWS = [
  {
    name: 'Rajesh Sharma',
    role: 'Founder & Managing Director',
    company: 'UrbanKnot Living',
    content: 'Apex Tech took our brand concept and built an outstanding modern website in record time. Their direct communication via phone and WhatsApp, combined with exceptional design quality, made all the difference. Our customer inquiries doubled in 30 days.',
    rating: 5,
    projectType: 'Website Design & On-Page SEO',
  },
  {
    name: 'Ananya Deshmukh',
    role: 'Creative Director',
    company: 'Zenith Studio',
    content: 'The Figma design system and responsive website Apex Tech delivered exceeded our expectations. Clean code, rock-solid responsiveness on every mobile device, and super fast page loading. Highly recommended!',
    rating: 5,
    projectType: 'UI/UX Design & Frontend Development',
  },
  {
    name: 'Vikram Mehta',
    role: 'Partner',
    company: 'Credence Capital',
    content: 'Their SEO and technical execution is leagues ahead of traditional marketing agencies. They treat search visibility and speed as an engineering problem and delivered a 320% increase in high-ticket organic leads.',
    rating: 5,
    projectType: 'SEO Strategy & Speed Optimization',
  },
];

const REAL_FAQS = [
  {
    q: 'How do I start a project with Apex Tech?',
    a: 'Simply call us directly at +91 7979968347, send a WhatsApp message, or drop an email to apextech.servicess@gmail.com. We schedule a free 20-minute discovery discussion to understand your requirements and deliver a clear scope and timeline roadmap within 24 hours.',
  },
  {
    q: 'What is your typical turnaround timeline for a website or landing page?',
    a: 'High-converting marketing landing pages typically take 5 to 10 business days. Full multi-page brand websites with custom UI/UX design, interactive components, responsive testing, and on-page SEO setup take 2 to 4 weeks. We provide staging links from week one so you see continuous progress.',
  },
  {
    q: 'Do I get 100% ownership of the code and Figma design files?',
    a: 'Yes, absolutely. Once final delivery is completed and approved, you own 100% of all intellectual property, source code repositories (GitHub/GitLab), Figma design systems, visual assets, and deployment configurations. There are no lock-ins or proprietary licensing fees.',
  },
  {
    q: 'How do you guarantee 95+ Google Core Web Vitals and lightning page speed?',
    a: 'We build with modern frameworks like React, Next.js, and lightweight Tailwind CSS. We optimize WebP/AVIF image compression, bundle splitting, clean semantic HTML5 markup, and CDN edge delivery. Every build is rigorously tested across mobile and desktop Lighthouse audits before launch.',
  },
  {
    q: 'What is your design revision process during the UI/UX stage?',
    a: 'Before writing any code, we craft high-fidelity Figma prototypes representing the exact layout, typography, and responsive breakpoints. We iterate collaboratively with you through live feedback until you are 100% satisfied with the visual direction.',
  },
  {
    q: 'Can you redesign our existing website without hurting our current SEO rankings?',
    a: 'Yes. When redesigning an existing site, we audit your top-ranking URLs, preserve URL structures and meta titles, implement 301 redirects where needed, and enhance your semantic JSON-LD schema so you maintain and improve your Google search authority.',
  },
  {
    q: 'How does direct communication work during active development?',
    a: 'You have direct contact with the actual designers and developers via dedicated phone calls (+91 7979968347), WhatsApp, and email. No endless ticket queues, account manager layers, or delayed communication.',
  },
  {
    q: 'Do you provide post-launch support and a warranty?',
    a: 'Every project comes with a complimentary 30-day post-launch warranty for bug fixes, speed calibration, and minor content adjustments. We also offer flexible on-demand support for future feature expansions.',
  },
];

function buildBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// Render real visible semantic pre-rendered shell matching React (instant LCP + Wave-1 Googlebot/AI readability)
function renderHeaderShell() {
  return `<header style="position:fixed;top:0;left:0;right:0;z-index:50;background:#ffffff;border-bottom:1px solid #f1f5f9;padding:14px 16px"><div style="max-width:80rem;margin:0 auto;display:flex;align-items:center;justify-content:space-between"><a href="/" style="display:inline-flex;align-items:center;gap:10px;text-decoration:none"><img src="/logo.jpg" alt="Apex Tech" width="40" height="40" style="border-radius:9999px;object-fit:cover" /><span style="font-weight:900;font-size:20px;color:#0f172a">Apex <span style="color:#017E84">Tech</span></span></a><nav aria-label="Primary navigation" style="display:flex;gap:18px;font-size:14px;font-weight:600;color:#334155"><a href="/" style="color:inherit;text-decoration:none">Home</a><a href="/about" style="color:inherit;text-decoration:none">About</a><a href="/services" style="color:inherit;text-decoration:none">Services</a><a href="/process" style="color:inherit;text-decoration:none">Process</a><a href="/work" style="color:inherit;text-decoration:none">Work</a><a href="/reviews" style="color:inherit;text-decoration:none">Reviews</a><a href="/faq" style="color:inherit;text-decoration:none">FAQ</a><a href="/contact" style="color:inherit;text-decoration:none">Contact</a></nav></div></header>`;
}

function renderBreadcrumbShell(items) {
  const parts = items
    .map((item, idx) =>
      idx < items.length - 1
        ? `<a href="${escapeHtml(item.href)}" style="color:#64748b;text-decoration:none">${escapeHtml(item.name)}</a>`
        : `<span style="color:#714B67;font-weight:700">${escapeHtml(item.name)}</span>`
    )
    .join(' <span style="color:#94a3b8">&gt;</span> ');
  return `<div style="padding:96px 16px 16px;background:#f8fafc;border-bottom:1px solid #e2e8f0"><div style="max-width:80rem;margin:0 auto;font-size:12px;font-weight:600">${parts}</div></div>`;
}

function renderSubpageRoot(route) {
  const bc = route.breadcrumbs
    ? renderBreadcrumbShell(route.breadcrumbs)
    : '';
  const bodyContent = route.bodyHtml || '';
  return `<div id="root"><div style="min-height:100vh;background:#ffffff;display:flex;flex-direction:column">${renderHeaderShell()}<main style="flex:1">${bc}<section style="max-width:80rem;margin:0 auto;padding:48px 16px 64px">${bodyContent}</section></main></div></div>\n    `;
}

function createSubpageHtml(template, route) {
  const canonicalUrl = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  const image = escapeHtml(route.image || DEFAULT_OG_IMAGE);
  const imageAlt = escapeHtml(route.imageAlt || route.title);
  const ogType = escapeHtml(route.ogType || 'website');

  let out = template;

  // Replace #root with real visible semantic content (zero blank skeleton flash, full crawlability)
  out = out.replace(
    /<div id="root">[\s\S]*?<\/div>\s*(?=<script\b)/i,
    renderSubpageRoot(route)
  );

  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  out = out.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${description}" />`);
  out = out.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${canonicalUrl}" />`);
  out = out.replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:type" content="${ogType}" />`);
  out = out.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${title}" />`);
  out = out.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${description}" />`);
  out = out.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
  out = out.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${image}" />`);
  out = out.replace(/<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image:alt" content="${imageAlt}" />`);
  out = out.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${title}" />`);
  out = out.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${description}" />`);
  out = out.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${image}" />`);
  out = out.replace(/<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image:alt" content="${imageAlt}" />`);

  if (route.noindex) {
    out = out.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="robots" content="noindex, nofollow" />'
    );
    out = out.replace(
      /<meta\s+name="googlebot"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="googlebot" content="noindex, nofollow" />'
    );
    out = out.replace(
      /<meta\s+name="bingbot"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="bingbot" content="noindex, nofollow" />'
    );
  }

  // Inject route-specific JSON-LD blocks (array or single object)
  const ldItems = Array.isArray(route.jsonLd)
    ? route.jsonLd
    : route.jsonLd
      ? [route.jsonLd]
      : [];
  for (const item of ldItems) {
    const ldScript = `\n    <script type="application/ld+json">\n${JSON.stringify(item, null, 2)}\n    </script>`;
    out = out.replace('</body>', `${ldScript}\n</body>`);
  }

  return out;
}

const topLevelRoutes = [
  {
    path: '/',
    title: 'Apex Tech | Web Development, UI/UX & SEO Agency',
    description:
      'Apex Tech builds high-performing websites, UI/UX design systems, and technical SEO for ambitious brands. Call +91 7979968347 to start your project today.',
    image: DEFAULT_OG_IMAGE,
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/about',
    title: 'About Apex Tech | Web & UI/UX Digital Studio',
    description:
      'Meet Apex Tech — a focused digital studio uniting React engineering, Figma UI/UX design systems, and technical SEO with 40+ shipped websites and designs.',
    image: ABOUT_STUDIO_IMAGE,
    imageAlt: 'Apex Tech engineering and design team collaborating on laptops',
    breadcrumbs: [{ name: 'Home', href: '/', url: `${SITE_URL}/` }, { name: 'About', href: '/about', url: `${SITE_URL}/about` }],
    bodyHtml: `<h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;color:#0f172a;margin:0 0 16px">We build the climb to your apex.</h1><p style="font-size:18px;color:#475569;max-width:44rem;line-height:1.6">Apex Tech designs and crafts high-performing websites, modern UI/UX design systems, and organic search visibility for ambitious brands. 40+ Websites &amp; Designs Shipped, 4 Core Disciplines, 99.4% On-time delivery, 100% Client-owned code &amp; assets.</p>`,
    jsonLd: [
      buildBreadcrumbJsonLd([{ name: 'Home', url: `${SITE_URL}/` }, { name: 'About', url: `${SITE_URL}/about` }]),
      { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'About Apex Tech', url: `${SITE_URL}/about` },
    ],
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/services',
    title: 'Services | Web Dev, UI/UX & SEO | Apex Tech',
    description:
      'Explore four core disciplines from Apex Tech: Modern Web Development, UI/UX & Brand Design, Technical SEO & Speed Optimization, and Conversion Pages.',
    breadcrumbs: [{ name: 'Home', href: '/', url: `${SITE_URL}/` }, { name: 'Services', href: '/services', url: `${SITE_URL}/services` }],
    bodyHtml: `<h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;color:#0f172a;margin:0 0 16px">Four disciplines, one integrated team.</h1><p style="font-size:18px;color:#475569;max-width:44rem;line-height:1.6;margin:0 0 28px">Select any discipline below to explore full scope, deliverables, process steps, and related case studies.</p><ul style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;list-style:none;padding:0;margin:0">${services.map((s) => `<li style="padding:24px;border:1px solid #e2e8f0;border-radius:20px;background:#ffffff"><h2 style="font-size:20px;margin:0 0 8px"><a href="/services/${escapeHtml(s.slug)}" style="color:#0f172a;text-decoration:none">${escapeHtml(s.title)}</a></h2><p style="font-size:14px;color:#475569;line-height:1.5;margin:0">${escapeHtml(s.shortDesc)}</p></li>`).join('')}</ul>`,
    jsonLd: [
      buildBreadcrumbJsonLd([{ name: 'Home', url: `${SITE_URL}/` }, { name: 'Services', url: `${SITE_URL}/services` }]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Apex Tech Services',
        url: `${SITE_URL}/services`,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: services.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: s.title,
            url: `${SITE_URL}/services/${s.slug}`,
          })),
        },
      },
    ],
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/process',
    title: 'Our Process | How We Build | Apex Tech',
    description:
      'See how Apex Tech delivers every project across four clear sprints: Discovery & Scope, Figma UI/UX Design, Agile Frontend Build, and Summit Launch QA.',
    breadcrumbs: [{ name: 'Home', href: '/', url: `${SITE_URL}/` }, { name: 'Process', href: '/process', url: `${SITE_URL}/process` }],
    bodyHtml: `<h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;color:#0f172a;margin:0 0 16px">The ascent, mapped out step-by-step.</h1><p style="font-size:18px;color:#475569;max-width:44rem;line-height:1.6">Every project climbs through four clearly defined stages: 01 Base Camp — Discovery, 02 Route — UI/UX Design, 03 Climb — Frontend Crafting, and 04 Summit — Launch &amp; Speed QA.</p>`,
    jsonLd: [
      buildBreadcrumbJsonLd([{ name: 'Home', url: `${SITE_URL}/` }, { name: 'Process', url: `${SITE_URL}/process` }]),
    ],
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/work',
    title: 'Featured Work & Case Studies | Apex Tech',
    description:
      'Explore six real production websites, SaaS web apps, editorial UI/UX design systems, and technical SEO growth case studies built by Apex Tech.',
    breadcrumbs: [{ name: 'Home', href: '/', url: `${SITE_URL}/` }, { name: 'Work', href: '/work', url: `${SITE_URL}/work` }],
    bodyHtml: `<h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;color:#0f172a;margin:0 0 16px">Crafted websites &amp; design systems.</h1><p style="font-size:18px;color:#475569;max-width:44rem;line-height:1.6;margin:0 0 28px">Explore our real production websites, modern UI/UX design prototypes, and technical search visibility projects.</p><ul style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;list-style:none;padding:0;margin:0">${projects.map((p) => `<li style="padding:20px;border:1px solid #e2e8f0;border-radius:20px;background:#ffffff"><div style="font-size:11px;font-weight:700;color:#017E84;text-transform:uppercase;letter-spacing:0.08em">${escapeHtml(p.client)}</div><h2 style="font-size:18px;margin:6px 0 8px"><a href="/work/${escapeHtml(p.slug)}" style="color:#0f172a;text-decoration:none">${escapeHtml(p.title)}</a></h2><p style="font-size:14px;color:#475569;line-height:1.5;margin:0">${escapeHtml(p.summary)}</p></li>`).join('')}</ul>`,
    jsonLd: [
      buildBreadcrumbJsonLd([{ name: 'Home', url: `${SITE_URL}/` }, { name: 'Work', url: `${SITE_URL}/work` }]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Apex Tech Featured Work & Case Studies',
        url: `${SITE_URL}/work`,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: projects.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${p.client} — ${p.title}`,
            url: `${SITE_URL}/work/${p.slug}`,
          })),
        },
      },
    ],
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/reviews',
    title: 'Client Reviews & Testimonials | Apex Tech',
    description:
      'Read verified 5-star testimonials from founders, creative directors, and partners who scaled their web presence and organic leads with Apex Tech.',
    breadcrumbs: [{ name: 'Home', href: '/', url: `${SITE_URL}/` }, { name: 'Reviews', href: '/reviews', url: `${SITE_URL}/reviews` }],
    bodyHtml: `<h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;color:#0f172a;margin:0 0 16px">Trusted by founders, product leaders &amp; marketers.</h1><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin-top:24px">${REAL_REVIEWS.map((r) => `<blockquote style="margin:0;padding:24px;border:1px solid #e2e8f0;border-radius:20px;background:#f8fafc"><p style="font-size:15px;color:#334155;line-height:1.6;margin:0 0 12px">"${escapeHtml(r.content)}"</p><footer style="font-size:13px;color:#0f172a"><strong>${escapeHtml(r.name)}</strong> — ${escapeHtml(r.role)}, ${escapeHtml(r.company)}</footer></blockquote>`).join('')}</div>`,
    jsonLd: [
      buildBreadcrumbJsonLd([{ name: 'Home', url: `${SITE_URL}/` }, { name: 'Reviews', url: `${SITE_URL}/reviews` }]),
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Apex Tech',
        review: REAL_REVIEWS.map((r) => ({
          '@type': 'Review',
          author: { '@type': 'Person', name: r.name },
          reviewRating: { '@type': 'Rating', ratingValue: String(r.rating), bestRating: '5' },
          reviewBody: r.content,
        })),
      },
    ],
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/faq',
    title: 'FAQ | Pricing, Ownership & SEO | Apex Tech',
    description:
      'Get clear answers on starting a project with Apex Tech, turnaround timelines, 100% code ownership, Core Web Vitals speed, SEO migrations, and warranties.',
    breadcrumbs: [{ name: 'Home', href: '/', url: `${SITE_URL}/` }, { name: 'FAQ', href: '/faq', url: `${SITE_URL}/faq` }],
    bodyHtml: `<h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;color:#0f172a;margin:0 0 24px">Clear answers about our services, timelines, and delivery.</h1>${REAL_FAQS.map((f) => `<article style="padding:18px 0;border-bottom:1px solid #e2e8f0"><h2 style="font-size:18px;color:#0f172a;margin:0 0 8px">${escapeHtml(f.q)}</h2><p style="font-size:15px;color:#475569;line-height:1.6;margin:0">${escapeHtml(f.a)}</p></article>`).join('')}`,
    jsonLd: [
      buildBreadcrumbJsonLd([{ name: 'Home', url: `${SITE_URL}/` }, { name: 'FAQ', url: `${SITE_URL}/faq` }]),
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/faq#faq`,
        mainEntity: REAL_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/contact',
    title: 'Contact Apex Tech | Start Your Web Project',
    description:
      'Contact Apex Tech directly by phone (+91 7979968347), WhatsApp, email, or our project inquiry form. Guaranteed response within 2 hours, Mon–Sat.',
    breadcrumbs: [{ name: 'Home', href: '/', url: `${SITE_URL}/` }, { name: 'Contact', href: '/contact', url: `${SITE_URL}/contact` }],
    bodyHtml: `<h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;color:#0f172a;margin:0 0 16px">Ready to start the climb to your apex?</h1><p style="font-size:18px;color:#475569;max-width:44rem;line-height:1.6">Call <a href="tel:+917979968347" style="color:#714B67;font-weight:700">+91 7979968347</a>, message us on WhatsApp, or email <a href="mailto:apextech.servicess@gmail.com" style="color:#017E84;font-weight:700">apextech.servicess@gmail.com</a>. Response within 2 hours, Monday–Saturday 9:00 AM – 8:00 PM IST.</p>`,
    jsonLd: [
      buildBreadcrumbJsonLd([{ name: 'Home', url: `${SITE_URL}/` }, { name: 'Contact', url: `${SITE_URL}/contact` }]),
      { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact Apex Tech', url: `${SITE_URL}/contact` },
    ],
    priority: '0.9',
    changefreq: 'monthly',
  },
];

const serviceRoutes = services.map((s) => ({
  path: `/services/${s.slug}`,
  title: s.seoTitle,
  description: s.seoDescription,
  imageAlt: `${s.title} by Apex Tech`,
  breadcrumbs: [
    { name: 'Home', href: '/', url: `${SITE_URL}/` },
    { name: 'Services', href: '/services', url: `${SITE_URL}/services` },
    { name: s.title, href: `/services/${s.slug}`, url: `${SITE_URL}/services/${s.slug}` },
  ],
  bodyHtml: `<h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;color:#0f172a;margin:0 0 16px">${escapeHtml(s.title)}</h1><p style="font-size:18px;color:#475569;max-width:44rem;line-height:1.6;margin:0 0 24px">${escapeHtml(s.longDesc)}</p><h2 style="font-size:22px;color:#0f172a;margin:0 0 12px">Key Capabilities</h2><ul style="color:#334155;line-height:1.8;margin:0 0 24px">${s.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul><h2 style="font-size:22px;color:#0f172a;margin:0 0 12px">Standard Deliverables</h2><ul style="color:#334155;line-height:1.8;margin:0 0 24px">${s.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul><p><a href="/contact?service=${escapeHtml(s.slug)}" style="display:inline-block;padding:12px 24px;border-radius:9999px;background:#714B67;color:#ffffff;font-weight:700;text-decoration:none">Start This Project</a></p>`,
  jsonLd: [
    buildBreadcrumbJsonLd([
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Services', url: `${SITE_URL}/services` },
      { name: s.title, url: `${SITE_URL}/services/${s.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${SITE_URL}/services/${s.slug}#service`,
      name: s.title,
      description: s.longDesc,
      serviceType: s.title,
      url: `${SITE_URL}/services/${s.slug}`,
      provider: {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#organization`,
        name: 'Apex Tech',
        telephone: '+917979968347',
        email: 'apextech.servicess@gmail.com',
      },
      areaServed: 'Global',
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${s.title} Deliverables`,
        itemListElement: s.deliverables.map((d) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: d,
          },
        })),
      },
    },
  ],
  priority: '0.9',
  changefreq: 'monthly',
}));

const projectRoutes = projects.map((p) => ({
  path: `/work/${p.slug}`,
  title: p.seoTitle,
  description: p.seoDescription,
  image: p.imageUrl,
  imageAlt: `${p.title} — ${p.client} case study by Apex Tech`,
  ogType: 'article',
  gallery: p.galleryImages || [p.imageUrl],
  breadcrumbs: [
    { name: 'Home', href: '/', url: `${SITE_URL}/` },
    { name: 'Work', href: '/work', url: `${SITE_URL}/work` },
    { name: p.client, href: `/work/${p.slug}`, url: `${SITE_URL}/work/${p.slug}` },
  ],
  bodyHtml: `<article><h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;color:#0f172a;margin:0 0 16px">${escapeHtml(p.title)}</h1><p style="font-size:18px;color:#475569;max-width:44rem;line-height:1.6;margin:0 0 24px">${escapeHtml(p.summary)}</p><img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.title)} — ${escapeHtml(p.client)}" width="1200" height="675" style="max-width:100%;height:auto;border-radius:20px;margin:0 0 24px" /><h2 style="font-size:22px;color:#0f172a;margin:0 0 8px">Challenge</h2><p style="color:#334155;line-height:1.6;margin:0 0 20px">${escapeHtml(p.challenge)}</p><h2 style="font-size:22px;color:#0f172a;margin:0 0 8px">How we built it</h2><p style="color:#334155;line-height:1.6;margin:0 0 20px">${escapeHtml(p.approach)}</p><h2 style="font-size:22px;color:#0f172a;margin:0 0 12px">Outcome &amp; Results</h2><ul style="color:#0f172a;line-height:1.8;margin:0 0 24px">${p.impactMetrics.map((m) => `<li><strong>${escapeHtml(m.value)}</strong> — ${escapeHtml(m.label)}</li>`).join('')}</ul></article>`,
  jsonLd: [
    buildBreadcrumbJsonLd([
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'Work', url: `${SITE_URL}/work` },
      { name: p.client, url: `${SITE_URL}/work/${p.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      '@id': `${SITE_URL}/work/${p.slug}#case-study`,
      headline: p.title,
      name: p.title,
      description: p.seoDescription,
      url: `${SITE_URL}/work/${p.slug}`,
      image: p.galleryImages || [p.imageUrl],
      keywords: p.techStack.join(', '),
      about: p.client,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
  priority: '0.8',
  changefreq: 'monthly',
}));

const allRoutes = [...topLevelRoutes, ...serviceRoutes, ...projectRoutes];

// 5. Generate static dist/<route>/index.html for every subpage route (HTTP 200 OK on GitHub Pages)
let generatedCount = 0;
for (const route of allRoutes) {
  if (route.path === '/') continue;
  const routeDir = path.join(distDir, route.path.replace(/^\//, ''));
  fs.mkdirSync(routeDir, { recursive: true });
  const subpageHtml = createSubpageHtml(html, route);
  fs.writeFileSync(path.join(routeDir, 'index.html'), subpageHtml, 'utf8');
  generatedCount++;
}
console.log(`Generated ${generatedCount} static route HTML files with pre-rendered content & rich JSON-LD.`);

// 6. Generate dist/404.html fallback (explicit noindex, nofollow so Google never indexes 404 page)
const fallbackHtml = createSubpageHtml(html, {
  path: '/404',
  title: 'Page Not Found | Apex Tech',
  description: 'Explore Apex Tech services and featured case studies.',
  noindex: true,
  bodyHtml: `<h1 style="font-size:clamp(2rem,5vw,3.5rem);font-weight:800;color:#0f172a;margin:0 0 16px">Page not found</h1><p style="font-size:18px;color:#475569;margin:0 0 24px">We couldn't find the page you're looking for.</p><p><a href="/services" style="color:#714B67;font-weight:700;margin-right:16px">Explore Services</a><a href="/work" style="color:#017E84;font-weight:700">Browse Case Studies</a></p>`,
});
fs.writeFileSync(path.join(distDir, '404.html'), fallbackHtml, 'utf8');
console.log('Generated dist/404.html SPA fallback (noindex, nofollow).');

// 7. Generate dynamic dist/sitemap.xml listing all 18 clean URLs with image entries
const today = new Date().toISOString().split('T')[0];
const urlEntries = allRoutes
  .map((route) => {
    const loc = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
    const imgs = route.gallery || (route.image ? [route.image] : []);
    const imageBlocks = imgs
      .map(
        (imgUrl) =>
          `\n    <image:image>\n      <image:loc>${escapeHtml(imgUrl)}</image:loc>\n      <image:title>${escapeHtml(route.imageAlt || route.title)}</image:title>\n    </image:image>`
      )
      .join('');
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>${imageBlocks}\n  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`Generated dist/sitemap.xml with ${allRoutes.length} clean URLs and image tags.`);
