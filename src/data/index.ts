import { ProcessStage, Testimonial, FAQItem } from '../types';

export { SERVICES, getServiceBySlug } from './services';
export { CASE_STUDIES, getProjectBySlug, getProjectsBySlugs } from './projects';

export const COMPANY_DETAILS = {
  name: 'Apex Tech',
  tagline: 'We build the climb to your apex.',
  subheadline: 'Apex Tech designs and crafts high-performing websites, modern UI/UX design systems, and organic search visibility for ambitious brands.',
  phone: '+91 7979968347',
  phoneRaw: '7979968347',
  phoneTel: '+917979968347',
  email: 'apextech.servicess@gmail.com',
  whatsappUrl: 'https://wa.me/917979968347?text=Hi%20Apex%20Tech%20team%2C%20I%20would%20like%20to%20discuss%20a%20website%20or%20design%20project.',
  location: 'Tech Hub, Cyber Valley, India',
  hours: 'Monday – Saturday: 9:00 AM – 8:00 PM IST',
  responseTime: '< 2 hours response time guaranteed',
  stats: [
    { value: '40+', label: 'Websites & Designs Shipped' },
    { value: '4', label: 'Core Disciplines' },
    { value: '99.4%', label: 'On-time delivery' },
    { value: '100%', label: 'Client-owned code & assets' },
  ],
};

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    name: 'Base Camp — Discovery',
    subtitle: 'Brand Goals, Scope & Content Strategy',
    description: 'We align on your target audience, brand aesthetic, content structure, and key call-to-action goals before design begins.',
    activities: [
      'Brand discovery & target audience analysis',
      'Page structure & content architecture planning',
      'Visual style direction (colors, typography, tone)',
      'Project timeline and milestone definition'
    ],
    deliverable: 'Project Scope Summary & Sitemap Blueprint',
    duration: 'Sprint 1',
  },
  {
    number: '02',
    name: 'Route — UI/UX Design',
    subtitle: 'Interactive Wireframes & Figma Prototypes',
    description: 'We craft high-fidelity Figma visual designs and interactive prototypes tailored specifically to your brand identity.',
    activities: [
      'Wireframing layout hierarchy and conversion sections',
      'Typography pairing, color palette, and component design',
      'Interactive Figma prototype review & client feedback',
      'Responsive design review for desktop, tablet, and mobile'
    ],
    deliverable: 'Approved Figma Design Prototype & Asset Library',
    duration: 'Sprint 2',
  },
  {
    number: '03',
    name: 'Climb — Frontend Crafting',
    subtitle: 'Clean Code & Responsive Development',
    description: 'We turn approved designs into clean, responsive, fast-loading code using React, Next.js, TypeScript, and modern CSS.',
    activities: [
      'Component-driven frontend development',
      'Fluid micro-animations and interactive UI elements',
      'Direct WhatsApp, calling, and contact form integration',
      'Live staging URL reviews for continuous client feedback'
    ],
    deliverable: 'Live Staging Environment & Functional Website',
    duration: 'Sprint 3',
  },
  {
    number: '04',
    name: 'Summit — Launch & Speed QA',
    subtitle: 'Lighthouse 95+, SEO Schema & Go-Live',
    description: 'Rigorous pre-launch QA: speed optimization, mobile testing, cross-browser checks, SEO schema validation, and domain setup.',
    activities: [
      'Lighthouse 95+ Core Web Vitals speed optimization',
      'Meta tags, OpenGraph previews, and JSON-LD schema setup',
      'Custom domain connection & SSL deployment',
      'Handoff: 100% source code ownership & 30-day warranty'
    ],
    deliverable: 'Live Production Website, 100% Code Ownership & Warranty',
    duration: 'Launch & Handoff',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rajesh Sharma',
    role: 'Founder & Managing Director',
    company: 'UrbanKnot Living',
    content: 'Apex Tech took our brand concept and built an outstanding modern website in record time. Their direct communication via phone and WhatsApp, combined with exceptional design quality, made all the difference. Our customer inquiries doubled in 30 days.',
    rating: 5,
    projectType: 'Website Design & On-Page SEO',
  },
  {
    id: '2',
    name: 'Ananya Deshmukh',
    role: 'Creative Director',
    company: 'Zenith Studio',
    content: 'The Figma design system and responsive website Apex Tech delivered exceeded our expectations. Clean code, rock-solid responsiveness on every mobile device, and super fast page loading. Highly recommended!',
    rating: 5,
    projectType: 'UI/UX Design & Frontend Development',
  },
  {
    id: '3',
    name: 'Vikram Mehta',
    role: 'Partner',
    company: 'Credence Capital',
    content: 'Their SEO and technical execution is leagues ahead of traditional marketing agencies. They treat search visibility and speed as an engineering problem and delivered a 320% increase in high-ticket organic leads.',
    rating: 5,
    projectType: 'SEO Strategy & Speed Optimization',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'How do I start a project with Apex Tech?',
    answer: 'Simply call us directly at +91 7979968347, send a WhatsApp message, or drop an email to apextech.servicess@gmail.com. We schedule a free 20-minute discovery discussion to understand your requirements and deliver a clear scope and timeline roadmap within 24 hours.',
    category: 'Process & Timelines',
  },
  {
    question: 'What is your typical turnaround timeline for a website or landing page?',
    answer: 'High-converting marketing landing pages typically take 5 to 10 business days. Full multi-page brand websites with custom UI/UX design, interactive components, responsive testing, and on-page SEO setup take 2 to 4 weeks. We provide staging links from week one so you see continuous progress.',
    category: 'Process & Timelines',
  },
  {
    question: 'Do I get 100% ownership of the code and Figma design files?',
    answer: 'Yes, absolutely. Once final delivery is completed and approved, you own 100% of all intellectual property, source code repositories (GitHub/GitLab), Figma design systems, visual assets, and deployment configurations. There are no lock-ins or proprietary licensing fees.',
    category: 'Web Development',
  },
  {
    question: 'How do you guarantee 95+ Google Core Web Vitals and lightning page speed?',
    answer: 'We build with modern frameworks like React, Next.js, and lightweight Tailwind CSS. We optimize WebP/AVIF image compression, bundle splitting, clean semantic HTML5 markup, and CDN edge delivery. Every build is rigorously tested across mobile and desktop Lighthouse audits before launch.',
    category: 'Web Development',
  },
  {
    question: 'What is your design revision process during the UI/UX stage?',
    answer: 'Before writing any code, we craft high-fidelity Figma prototypes representing the exact layout, typography, and responsive breakpoints. We iterate collaboratively with you through live feedback until you are 100% satisfied with the visual direction.',
    category: 'UI/UX & Design',
  },
  {
    question: 'Can you redesign our existing website without hurting our current SEO rankings?',
    answer: 'Yes. When redesigning an existing site, we audit your top-ranking URLs, preserve URL structures and meta titles, implement 301 redirects where needed, and enhance your semantic JSON-LD schema so you maintain and improve your Google search authority.',
    category: 'SEO & Warranties',
  },
  {
    question: 'How does direct communication work during active development?',
    answer: 'You have direct contact with the actual designers and developers via dedicated phone calls (+91 7979968347), WhatsApp, and email. No endless ticket queues, account manager layers, or delayed communication.',
    category: 'Process & Timelines',
  },
  {
    question: 'Do you provide post-launch support and a warranty?',
    answer: 'Every project comes with a complimentary 30-day post-launch warranty for bug fixes, speed calibration, and minor content adjustments. We also offer flexible on-demand support for future feature expansions.',
    category: 'SEO & Warranties',
  },
];
