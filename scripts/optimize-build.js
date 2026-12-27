import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const indexPath = path.join(distDir, 'index.html');

const SITE_ORIGIN = 'https://its-sartaj.github.io';
const SITE_BASE = (process.env.VITE_BASE_PATH || '/Apex-Tech/').replace(/\/+$/, '');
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

  return out;
}

// 4. Dynamically read centralized services & projects data (Node 20 compatible JSON)
const services = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/services.json'), 'utf8'));
const projects = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/projects.json'), 'utf8'));

const topLevelRoutes = [
  {
    path: '/',
    title: 'Apex Tech | Modern Web Development, UI/UX Design & SEO Agency',
    description:
      'Apex Tech is a premier digital studio offering modern web development, UI/UX design systems, technical SEO, and conversion marketing. Call +91 7979968347 to start your project.',
    priority: '1.0',
    changefreq: 'weekly',
  },
  {
    path: '/about',
    title: 'About Us | Apex Tech — Digital Studio & Engineering Team',
    description:
      'Learn about Apex Tech — direct engineer communication, 100% client code ownership, Core Web Vitals performance-first builds, and a 30-day post-launch warranty.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/services',
    title: 'Services | Apex Tech — Web Development, UI/UX & SEO',
    description:
      'Explore our four core disciplines: Modern Web Development, UI/UX & Brand Design, Technical SEO & Speed Optimization, and Conversion Landing Pages.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/process',
    title: 'Our Process | Apex Tech — How We Build',
    description:
      'See how every project climbs from Discovery & Scope to UI/UX Design, Agile Build, and Summit Launch.',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    path: '/work',
    title: 'Featured Work & Case Studies | Apex Tech',
    description:
      'Explore real production websites, UI/UX design systems, and technical SEO case studies built by Apex Tech.',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    path: '/reviews',
    title: 'Client Reviews | Apex Tech',
    description:
      'Read verified feedback from founders, creative directors, and partners who worked with Apex Tech.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/faq',
    title: 'FAQ | Apex Tech — Frequently Asked Questions',
    description:
      'Clear answers about starting a project, turnaround timelines, code ownership, SEO, and post-launch warranties.',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/contact',
    title: 'Contact Us | Apex Tech — Start Your Project',
    description:
      'Reach Apex Tech directly by phone, WhatsApp, email, or project inquiry form. Response within 2 hours.',
    priority: '0.9',
    changefreq: 'monthly',
  },
];

const serviceRoutes = services.map((s) => ({
  path: `/services/${s.slug}`,
  title: s.seoTitle,
  description: s.seoDescription,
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
