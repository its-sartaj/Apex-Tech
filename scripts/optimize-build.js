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

    // Remove external stylesheet link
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

// Helper: Escape HTML attribute values safely
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Helper: Build subpage HTML with empty root (no Home Hero flash) and per-route SEO meta tags
function createSubpageHtml(template, route) {
  const canonicalUrl = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  const title = escapeHtml(route.title);
  const description = escapeHtml(route.description);
  const image = escapeHtml(route.image || DEFAULT_OG_IMAGE);

  let out = template;
  // Inject clean subtle grey skeleton placeholder inside <div id="root"> so direct URL loads look polished immediately
  const staticSkeleton = `<div id="root"><div style="min-height:100vh;background:#ffffff"><div style="height:72px;border-bottom:1px solid #f1f5f9;background:#ffffff"></div><div style="padding:28px 24px 16px;background:#f8fafc;border-bottom:1px solid #e2e8f0"><div style="max-width:80rem;margin:0 auto;display:flex;gap:10px;align-items:center"><div style="height:14px;width:56px;border-radius:6px;background:#e2e8f0"></div><div style="height:14px;width:120px;border-radius:6px;background:#cbd5e1"></div></div></div><div style="max-width:80rem;margin:0 auto;padding:56px 24px"><div style="height:40px;width:min(520px,85%);border-radius:14px;background:#e2e8f0;margin-bottom:16px"></div><div style="height:18px;width:min(680px,95%);border-radius:8px;background:#f1f5f9;margin-bottom:44px"></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px"><div style="height:260px;border-radius:24px;background:#f8fafc;border:1px solid #e2e8f0"></div><div style="height:260px;border-radius:24px;background:#f8fafc;border:1px solid #e2e8f0"></div><div style="height:260px;border-radius:24px;background:#f8fafc;border:1px solid #e2e8f0"></div></div></div></div></div>\n    `;
  out = out.replace(
    /<div id="root">[\s\S]*?<\/div>\s*(?=<script\b)/i,
    staticSkeleton
  );

  // Update <title>
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  // Update meta description
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${description}" />`
  );
  // Update canonical URL
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  // Update Open Graph tags
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${title}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${description}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${canonicalUrl}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${image}" />`
  );
  // Update Twitter tags
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${title}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${description}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${image}" />`
  );

  // Inject per-route structured JSON-LD (FAQPage on /faq, Service on /services/*)
  if (route.jsonLd) {
    const ldScript = `\n    <script type="application/ld+json">\n${JSON.stringify(route.jsonLd, null, 2)}\n    </script>`;
    out = out.replace('</body>', `${ldScript}\n</body>`);
  }

  return out;
}

// 4. Dynamically read centralized services & projects data (Node 20 compatible JSON)
const services = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/services.json'), 'utf8'));
const projects = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/projects.json'), 'utf8'));

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/faq#faq`,
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do I start a project with Apex Tech?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Simply call us directly at +91 7979968347, send a WhatsApp message, or drop an email to apextech.servicess@gmail.com. We schedule a free 20-minute discovery discussion to understand your requirements and deliver a clear scope and timeline roadmap within 24 hours.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is your typical turnaround timeline for a website or landing page?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'High-converting marketing landing pages typically take 5 to 10 business days. Full multi-page brand websites with custom UI/UX design, interactive components, responsive testing, and on-page SEO setup take 2 to 4 weeks. We provide staging links from week one so you see continuous progress.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I get 100% ownership of the code and Figma design files?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, absolutely. Once final delivery is completed and approved, you own 100% of all intellectual property, source code repositories (GitHub/GitLab), Figma design systems, visual assets, and deployment configurations. There are no lock-ins or proprietary licensing fees.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do you guarantee 95+ Google Core Web Vitals and lightning page speed?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We build with modern frameworks like React, Next.js, and lightweight Tailwind CSS. We optimize WebP/AVIF image compression, bundle splitting, clean semantic HTML5 markup, and CDN edge delivery. Every build is rigorously tested across mobile and desktop Lighthouse audits before launch.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is your design revision process during the UI/UX stage?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Before writing any code, we craft high-fidelity Figma prototypes representing the exact layout, typography, and responsive breakpoints. We iterate collaboratively with you through live feedback until you are 100% satisfied with the visual direction.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you redesign our existing website without hurting our current SEO rankings?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. When redesigning an existing site, we audit your top-ranking URLs, preserve URL structures and meta titles, implement 301 redirects where needed, and enhance your semantic JSON-LD schema so you maintain and improve your Google search authority.',
      },
    },
    {
      '@type': 'Question',
      name: 'How does direct communication work during active development?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You have direct contact with the actual designers and developers via dedicated phone calls (+91 7979968347), WhatsApp, and email. No endless ticket queues, account manager layers, or delayed communication.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide post-launch support and a warranty?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Every project comes with a complimentary 30-day post-launch warranty for bug fixes, speed calibration, and minor content adjustments. We also offer flexible on-demand support for future feature expansions.',
      },
    },
  ],
};

const topLevelRoutes = [
  {
    path: '/',
    title: 'Apex Tech | Web Development, UI/UX & SEO Agency',
    description:
      'Apex Tech builds high-performing websites, UI/UX design systems, and technical SEO for ambitious brands. Call +91 7979968347 to start your project today.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/about',
    title: 'About Apex Tech | Web & UI/UX Digital Studio',
    description:
      'Meet Apex Tech — a focused digital studio uniting React engineering, Figma UI/UX design systems, and technical SEO with 40+ shipped websites and designs.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/services',
    title: 'Services | Web Dev, UI/UX & SEO | Apex Tech',
    description:
      'Explore four core disciplines from Apex Tech: Modern Web Development, UI/UX & Brand Design, Technical SEO & Speed Optimization, and Conversion Pages.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/process',
    title: 'Our Process | How We Build | Apex Tech',
    description:
      'See how Apex Tech delivers every project across four clear sprints: Discovery & Scope, Figma UI/UX Design, Agile Frontend Build, and Summit Launch QA.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/work',
    title: 'Featured Work & Case Studies | Apex Tech',
    description:
      'Explore six real production websites, SaaS web apps, editorial UI/UX design systems, and technical SEO growth case studies built by Apex Tech.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/reviews',
    title: 'Client Reviews & Testimonials | Apex Tech',
    description:
      'Read verified 5-star testimonials from founders, creative directors, and partners who scaled their web presence and organic leads with Apex Tech.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/faq',
    title: 'FAQ | Pricing, Ownership & SEO | Apex Tech',
    description:
      'Get clear answers on starting a project with Apex Tech, turnaround timelines, 100% code ownership, Core Web Vitals speed, SEO migrations, and warranties.',
    jsonLd: FAQ_JSON_LD,
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/contact',
    title: 'Contact Apex Tech | Start Your Web Project',
    description:
      'Contact Apex Tech directly by phone (+91 7979968347), WhatsApp, email, or our project inquiry form. Guaranteed response within 2 hours, Mon–Sat.',
    priority: '0.9',
    changefreq: 'monthly',
  },
];

const serviceRoutes = services.map((s) => ({
  path: `/services/${s.slug}`,
  title: s.seoTitle,
  description: s.seoDescription,
  jsonLd: {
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
  priority: '0.9',
  changefreq: 'monthly',
}));

const projectRoutes = projects.map((p) => ({
  path: `/work/${p.slug}`,
  title: p.seoTitle,
  description: p.seoDescription,
  image: p.imageUrl,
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
console.log(`Generated ${generatedCount} static route HTML files for GitHub Pages clean URLs.`);

// 6. Generate dist/404.html fallback (clean empty-root HTML so React Router renders styled 404 view)
const fallbackHtml = createSubpageHtml(html, {
  path: '/404',
  title: 'Page Not Found | Apex Tech',
  description: 'Explore Apex Tech services and featured case studies.',
});
fs.writeFileSync(path.join(distDir, '404.html'), fallbackHtml, 'utf8');
console.log('Generated dist/404.html SPA fallback.');

// 7. Generate dynamic dist/sitemap.xml listing every top-level, service, and case study clean URL
const today = new Date().toISOString().split('T')[0];
const urlEntries = allRoutes
  .map((route) => {
    const loc = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
    const imageBlock = route.image
      ? `\n    <image:image>\n      <image:loc>${escapeHtml(route.image)}</image:loc>\n      <image:title>${escapeHtml(route.title)}</image:title>\n    </image:image>`
      : '';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>${imageBlock}\n  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
console.log(`Generated dist/sitemap.xml with ${allRoutes.length} clean URLs.`);

console.log('Build optimization complete: clean URLs, per-route SEO HTML, 404 fallback, and sitemap generated.');
