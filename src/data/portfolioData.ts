/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  THE ONLY FILE YOU NEED TO EDIT FOR TEXT CONTENT             ║
 * ║  (images live in /public – see README.md)                    ║
 * ╚══════════════════════════════════════════════════════════════╝
 */

/* ───────────── 1. BASIC INFO ───────────── */
export const SITE = {
  name: 'R HAMITHRAN', // shown in navbar, footer, hero, about
  pageTitle: 'R HAMITHRAN – AI & Data Science Developer | UI/UX Designer', // browser tab title
  role: 'CSE (AI & DS) STUDENT • UI/UX DESIGNER', // footer subtitle
  email: 'rhamithran@gmail.com',
  // digits only, with country code, no + or spaces (e.g. 919876543210)
  phone: '919894667219',
  whatsappMessage: 'Hi Hamithran, I visited your portfolio and would like to connect.',
  available: true,
};

/* ───────────── 2. HERO (top of page) ───────────── */
export const HERO = {
  eyebrow: 'AI & DATA SCIENCE • UI/UX DESIGN',
  headline: 'HAMITHRAN', // big text, use CAPS
  roles: ['AI & DATA SCIENCE DEVELOPER', 'UI/UX & CREATIVE DESIGNER'] as [string, string],
  tagline: 'Building modern web applications, AI-powered solutions, and intuitive digital experiences.',
  primaryButton: 'EXPLORE MY WORK',
  secondaryButton: 'Get In Touch',
  image: '/assets/hero-red-bg.png', // 1920x1080, subject on the RIGHT side
  imageAlt: 'Portrait of R Hamithran',
  imagePosition: '69% center', // CSS object-position fallback
};

/* ───────────── 3. LOADING SCREEN ───────────── */
export const LOADER = {
  statement: 'CRAFTING INTELLIGENT APPS & VISUAL STORIES',
  redWords: ['INTELLIGENT', 'VISUAL'], // words highlighted in red
};

/* ───────────── 4. ABOUT ───────────── */
export const ABOUT = {
  eyebrow: 'CSE (AI & DS) · Full-Stack Web · UI/UX Design',
  portrait: '/media/profile.png', // 4:5 portrait photo
  portraitAlt: 'Portrait of R Hamithran',
  portraitCaption: 'AI & DS Student • HITS', // small red text under the name on the photo
  paragraphs: [
    "I'm R Hamithran, a first-year B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Data Science at Hindustan Institute of Technology and Science, Chennai.",
    "I'm passionate about building modern web applications, AI-powered solutions, and intuitive digital experiences, while also exploring cinematography, photography, poster design, and visual storytelling.",
  ],
  technologies: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'Python',
    'React',
    'Firebase',
    'Git & GitHub',
    'Google AI Studio',
    'Gemini AI',
    'Vercel',
  ],
  focus: [
    'AI & Machine Learning Development',
    'Full-Stack Web Development',
    'UI/UX Design & Creative Technology',
  ],
};

/* ───────────── 5. SOCIAL LINKS (footer) ───────────── */
export const SOCIALS = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/rhamithran' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/rhamithran' },
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/hamithran' },
] as const;

/* ───────────── 6. TECHNICAL SKILLS (6 cards look best) ───────────── */
export const SKILL_CARDS: { name: string; category: string; level: string }[] = [
  { name: 'UI/UX Design', category: 'Wireframing · Interactive Layouts', level: 'Proficient' },
  { name: 'Frontend Development', category: 'React · HTML5 · CSS3 · JS', level: 'Proficient' },
  { name: 'AI-Assisted App Dev', category: 'Python · Gemini AI · Google AI Studio', level: 'Proficient' },
  { name: 'Creative & Poster Design', category: 'Visual Identity · Typography', level: 'Proficient' },
  { name: 'Cinematography & Photo', category: 'Visual Storytelling · Framing', level: 'Proficient' },
  { name: 'Problem Solving', category: 'Algorithms · Competitive Coding', level: 'Proficient' },
];

/* ───────────── 6b. TECH STACK STRIP (logos under the skills) ─────────────
 * Use names with a built-in logo: React, JavaScript, Python, FastAPI, PostgreSQL,
 * Supabase, SQLite, Three.js, GSAP. Any other name still shows as a lettered badge. */
export const TECH_STACK: string[] = ['React', 'JavaScript', 'Python', 'PostgreSQL', 'Three.js', 'GSAP'];

/* ───────────── 7. PROJECTS ─────────────
 * Thumbnails: put project-<n>-1.jpg, -2.jpg, -3.jpg in /public/assets/thumbnails/
 * (card cycles through 1-3). Set poster to the "-1.jpg" file.
 * Add liveUrl / repoUrl to show "View Live" / "View Code" buttons.
 * 6 or 9 projects fill the 3D grid best. */
export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  videoUrl?: string;
  embedUrl?: string;
  driveUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  kind?: 'video' | 'software';
  poster?: string;
  description?: string;
  tags?: string[];
}

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'cocuket-brand-web',
    kind: 'software',
    title: 'Cocuket — Coconut Milk Brand Experience',
    subtitle: 'Interactive 3D-inspired product storytelling & e-commerce web app',
    category: 'Web Design & Frontend',
    poster: '/assets/thumbnails/project-1-1.jpg',
    liveUrl: 'https://cocuket.inishchithava.workers.dev/',
    description: 'Built an interactive brand experience for Cocuket organic coconut milk featuring floating product visuals, a step-by-step "From palm to pour" process showcase, and recipe pairings.',
    tags: ['Next.js', 'Interactive UI', 'Responsive Web'],
  },
  {
    id: 'bruva-filter-coffee',
    kind: 'software',
    title: 'Bruva — Filter Coffee Brand Experience',
    subtitle: 'Interactive storytelling & product showcase for traditional South Indian filter coffee',
    category: 'UI/UX & Web Design',
    poster: '/assets/thumbnails/project-2-1.jpg',
    liveUrl: 'https://filter-coffee.inishchithava.workers.dev/',
    description: 'Designed an editorial, interactive brand showcase for Bruva Filter Coffee featuring a four-step ritual timeline (Lift, Tilt, Pour, Froth), smooth scroll transitions, and product packaging highlights.',
    tags: ['UI/UX Design', 'Interactive Web', 'Brand Storytelling'],
  },
  {
    id: 'ragiva-ragi-malt',
    kind: 'software',
    title: 'Ragiva — Ragi Malt Brand Experience',
    subtitle: 'Clean, earthy e-commerce & product storytelling site for a 7-millet blend',
    category: 'UI/UX & Web Design',
    poster: '/assets/thumbnails/project-3-1.jpg',
    liveUrl: 'https://ragiva.inishchithava.workers.dev/',
    description: 'Designed a warm, minimalist brand experience for Ragiva Ragi Malt featuring organic nutrition badges, product packaging highlights, and a visual 3-step preparation guide.',
    tags: ['UI/UX Design', 'Frontend Web', 'Brand Identity'],
  },
  {
    id: 'herbal-perfume-store',
    kind: 'software',
    title: 'Scented by the Garden — Herbal Perfume UI',
    subtitle: 'Botanical luxury fragrance storefront with 3D-style product carousel',
    category: 'UI/UX & Web Design',
    poster: '/assets/thumbnails/project-4-1.jpg',
    liveUrl: 'https://herbal-perfume.inishchithava.workers.dev/',
    description: 'Designed an immersive botanical fragrance storefront featuring layered hero typography, inline perfume-bottle editorial storytelling, and an interactive dark-mode collection carousel.',
    tags: ['UI/UX Design', 'Interactive Web', 'E-Commerce'],
  },
  {
    id: 'avanio-menswear-ui',
    kind: 'software',
    title: 'AVANIO — Contemporary Menswear E-Commerce',
    subtitle: 'Editorial fashion storefront with interactive lookbook spotlight & color swatches',
    category: 'UI/UX & Web Design',
    poster: '/assets/thumbnails/project-5-1.jpg',
    liveUrl: 'https://avanio.inishchithava.workers.dev/',
    description: 'Designed a minimalist luxury menswear storefront featuring a high-contrast editorial hero, depth-blurred lookbook carousel, and interactive product cards with live color-swatch selectors.',
    tags: ['UI/UX Design', 'E-Commerce', 'Frontend Web'],
  },
  {
    id: 'interior-design-studio',
    kind: 'software',
    title: 'Interior Design Studio — Architectural Showcase',
    subtitle: 'Full-bleed residential portfolio with 3D category gallery & lead capture',
    category: 'UI/UX & Web Design',
    poster: '/assets/thumbnails/project-6-1.jpg',
    description: 'Designed an architectural interior studio web experience featuring full-bleed room photography, floating trust metrics, quick-quote CTAs, and a curved 3D perspective category carousel.',
    tags: ['UI/UX Design', 'Interactive Web', 'Architecture'],
  },
];

/* ───────────── 8. EXPERIENCE & EDUCATION ───────────── */
export const SERVICES_PRICING = [
  {
    id: 'service-1',
    title: 'B.Tech CSE (AI & Data Science) — HITS, Chennai',
    priceLabel: 'Hindustan Institute of Technology & Science',
    price: '2026 – Present',
    featured: true,
  },
  {
    id: 'service-2',
    title: 'AI Vidyasetu — Coding Round Winner',
    priceLabel: 'AI & Algorithmic Programming',
    price: 'Winner',
    featured: false,
  },
  {
    id: 'service-3',
    title: 'Coding Competitions — Regional & Zonal Recognition',
    priceLabel: 'Competitive Programming',
    price: 'Honors',
    featured: false,
  },
] as const;

/* ───────────── 9. HEADLINE NUMBERS (under hero) ───────────── */
export const CLIENT_STATS = [
  { id: 'stat-1', value: 6, suffix: '', label: 'Featured Projects' },
  { id: 'stat-2', value: 10, suffix: '+', label: 'Technologies & Tools' },
  { id: 'stat-3', value: 3, suffix: '', label: 'Experience & Honors' },
] as const;

/* Derived – do not edit */
export const WHATSAPP_URL = `https://wa.me{SITE.phone}?text=${encodeURIComponent(SITE.whatsappMessage)}`;
