// =========================================================================
// Duibits Studio Configuration
// Edit agency name, email, booking link, developers, pricing, and proof here.
// =========================================================================

export interface DeveloperProfile {
  id: string;
  name: string;
  title: string;
  bio: string;
  portfolioUrl: string;
  initials: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  outcome: string;
  icon: "globe" | "layers" | "orbit" | "gauge";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  priceSuffix: string;
  description: string;
  projectTypeValue: string;
  featured: boolean;
  ctaLabel: string;
  features: string[];
}

export interface TrustMetric {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  detail: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  project: string;
  isPlaceholder: boolean;
}

export const SITE_CONFIG = {
  // ---- Swap Agency Identity Here ----
  agencyName: "Duibits",
  agencyWordmark: "duibits",
  tagline: "Crafting Fast Websites & Modern Web Apps.",
  description:
    "Duibits is a web development studio building fast websites, full-stack applications, and interactive 3D experiences.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://duibits.vercel.app",

  // ---- Swap Contact Details Here ----
  email: "duibits.dev@gmail.com",
  whatsappOrBookingLabel: "duibits.dev@gmail.com",
  whatsappOrBookingUrl: "mailto:duibits.dev@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Duibits",
  responseTime: "We reply within 24 hours",
  timezone: "UTC+6 · Working with clients globally",

  // ---- Shared Hero Content ----
  eyebrow: "",
  heroSubheadline:
    "Fast websites, full-stack apps, and interactive 3D experiences — designed and shipped for modern brands.",

  // ---- Equal Co-Founders (Strictly identical title, structure & weight) ----
  developers: [
    {
      id: "sami",
      name: "Md Samin Yasir Sami",
      title: "Co-Founder & Full-Stack Developer",
      bio: "Builds fast storefronts, full-stack apps, and clean interactive interfaces end-to-end.",
      portfolioUrl: "https://mdsaminyasirsami.vercel.app/",
      initials: "MS",
    },
    {
      id: "rayeed",
      name: "Rayeed Ashrafee",
      title: "Co-Founder & Full-Stack Developer",
      bio: "Builds responsive web apps, real-time visuals, and scalable full-stack systems.",
      portfolioUrl: "https://rayeed-ashrafee.vercel.app/",
      initials: "RA",
    },
  ] as DeveloperProfile[],

  // ---- Shared Team Capabilities (Presented Collectively) ----
  sharedCapabilities: [
    "Full-stack web applications, databases & authentication (React, Next.js, TypeScript, TanStack Start, Supabase)",
    "Fast, responsive, SEO-ready business websites & custom UI/UX",
    "Interactive 3D & motion web experiences (Three.js, GLSL, GSAP, Canvas, WebRTC)",
    "Performance optimization, deployment (Vercel), and clean maintainable architecture",
  ],

  // ---- Shared Tech Stack Marquee (Never Split by Person) ----
  techMarqueeRowA: [
    "Next.js",
    "React",
    "TypeScript",
    "TanStack Start",
    "Tailwind CSS",
    "Three.js",
    "GLSL Shaders",
    "GSAP",
    "Framer Motion",
    "Lenis",
  ],
  techMarqueeRowB: [
    "Supabase",
    "PostgreSQL",
    "Node.js",
    "REST & GraphQL",
    "WebRTC",
    "HTML5 Canvas",
    "Vercel",
    "Docker",
    "SEO & Core Web Vitals",
    "Git",
  ],

  // ---- Services Section ----
  services: [
    {
      id: "websites",
      number: "01",
      title: "Custom Business Websites",
      description:
        "Mobile-first, SEO-ready websites built to convert visitors into leads.",
      outcome: "Fast & conversion-focused",
      icon: "globe",
    },
    {
      id: "fullstack",
      number: "02",
      title: "Full-Stack Web Apps",
      description:
        "Auth, databases, dashboards, bookings, and marketplaces shipped end-to-end.",
      outcome: "Database to UI",
      icon: "layers",
    },
    {
      id: "interactive-3d",
      number: "03",
      title: "Interactive & 3D Web",
      description:
        "Three.js, GLSL shaders, and fluid scroll motion that stand out.",
      outcome: "Smooth 60fps craft",
      icon: "orbit",
    },
    {
      id: "optimization",
      number: "04",
      title: "Redesigns & Speed",
      description:
        "Turning slow, outdated sites into crisp, modern experiences.",
      outcome: "Stronger Core Web Vitals",
      icon: "gauge",
    },
  ] as ServiceItem[],

  // ---- 4-Step Process Timeline ----
  processSteps: [
    {
      number: "01",
      title: "Discovery",
      description:
        "Goals, scope, timeline, and a clear plan.",
      deliverable: "Scope & quote",
    },
    {
      number: "02",
      title: "Design",
      description:
        "Layouts, visual direction, and technical blueprint.",
      deliverable: "UI & architecture",
    },
    {
      number: "03",
      title: "Build",
      description:
        "Live preview links as your site comes together.",
      deliverable: "Preview builds",
    },
    {
      number: "04",
      title: "Launch",
      description:
        "Speed audit, SEO setup, deployment, and handover.",
      deliverable: "Live deployment",
    },
  ] as ProcessStep[],

  // ---- Swap Starting Pricing Tiers Here ----
  pricingTiers: [
    {
      id: "landing",
      name: "Business Site",
      price: "$450",
      priceSuffix: "starting at",
      description: "Fast, responsive site built to convert.",
      projectTypeValue: "Business Website",
      featured: false,
      ctaLabel: "Start Business Site",
      features: [
        "Responsive custom design",
        "SEO & Open Graph ready",
        "Contact form integration",
        "Vercel launch & handover",
      ],
    },
    {
      id: "fullstack",
      name: "Full-Stack App",
      price: "$1,400",
      priceSuffix: "starting at",
      description: "Custom frontend, backend, auth, and database.",
      projectTypeValue: "Full-Stack Web App",
      featured: true,
      ctaLabel: "Start Full-Stack App",
      features: [
        "Supabase / PostgreSQL backend",
        "Auth & protected dashboards",
        "Bookings, forms & marketplaces",
        "Performance tuning & support",
      ],
    },
    {
      id: "custom-3d",
      name: "Interactive 3D",
      price: "$2,500",
      priceSuffix: "starting at",
      description: "WebGL visuals, custom motion, and flagship builds.",
      projectTypeValue: "Interactive / 3D Site",
      featured: false,
      ctaLabel: "Request Custom Quote",
      features: [
        "Three.js & GLSL shaders",
        "Scroll-linked choreography",
        "Realtime & WebRTC support",
        "Fallback & mobile tuning",
      ],
    },
  ] as PricingTier[],

  // ---- Social Proof Metrics ----
  trustMetrics: [
    {
      value: 9,
      suffix: "+",
      label: "Shipped Builds",
      detail: "Marketplaces, portals, storefronts & 3D labs.",
    },
    {
      value: 7,
      suffix: "+",
      label: "Certifications",
      detail: "IBM, Meta, AWS & Harvard CS50.",
    },
    {
      value: 6,
      suffix: "",
      label: "Live Demos",
      detail: "Production apps running right now.",
    },
    {
      value: 24,
      suffix: "h",
      label: "Reply Time",
      detail: "Clear updates across timezones.",
    },
  ] as TrustMetric[],

  // ---- Placeholder Testimonials (Replace with verified client quotes) ----
  testimonials: [
    {
      id: "t1",
      quote:
        "Fast communication and live previews the same day. Couldn't ask for a smoother build.",
      author: "Placeholder Client Name",
      role: "Founder, SaaS Startup",
      project: "Full-Stack Platform",
      isPlaceholder: true,
    },
    {
      id: "t2",
      quote:
        "Sharp visuals, super fast on mobile, and immediately leveled up our launch.",
      author: "Placeholder Client Name",
      role: "Organizer, Tech Event",
      project: "Event Portal",
      isPlaceholder: true,
    },
    {
      id: "t3",
      quote:
        "Clear scope, clean code, and zero surprises on launch day.",
      author: "Placeholder Client Name",
      role: "Director, E-Commerce Brand",
      project: "Storefront Redesign",
      isPlaceholder: true,
    },
  ] as Testimonial[],

  // ---- Contact Form Dropdown Options ----
  projectTypes: [
    "Business Website",
    "Full-Stack Web App",
    "Interactive / 3D Site",
    "Redesign / Optimization",
    "Other",
  ],
  budgetRanges: [
    "Under $500",
    "$500 – $1,500",
    "$1,500 – $5,000",
    "$5,000+",
    "Let's Discuss",
  ],
};
