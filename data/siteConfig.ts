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
  tagline: "Websites & Web Apps Built by Two Developers. Zero Middlemen.",
  description:
    "Duibits is a two-person web development studio building fast business websites, full-stack web applications, and interactive 3D web experiences directly with both founders.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://duibits.vercel.app",

  // ---- Swap Contact Details Here ----
  email: "duibits.dev@gmail.com",
  whatsappOrBookingLabel: "duibits.dev@gmail.com",
  whatsappOrBookingUrl: "mailto:duibits.dev@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Duibits",
  responseTime: "We reply within 24 hours",
  timezone: "UTC+6 · Working with clients globally",

  // ---- Shared Hero Content ----
  eyebrow: "2-Developer Web Studio • Direct From Idea to Production",
  heroSubheadline:
    "We design, engineer, and launch fast websites, full-stack platforms, and interactive 3D experiences together—no account managers, no hand-offs, just the two people building your product.",

  // ---- Equal Co-Founders (Strictly identical title, structure & weight) ----
  developers: [
    {
      id: "sami",
      name: "Md Samin Yasir Sami",
      title: "Co-Founder & Full-Stack Developer",
      bio: "Designs and ships fast web storefronts, full-stack platforms, and interactive interfaces end-to-end with a focus on clarity, performance, and reliability.",
      portfolioUrl: "https://mdsaminyasirsami.vercel.app/",
      initials: "MS",
    },
    {
      id: "rayeed",
      name: "Rayeed Ashrafee",
      title: "Co-Founder & Full-Stack Developer",
      bio: "Builds clean, responsive web applications, real-time interactive visuals, and scalable full-stack systems engineered for speed and long-term maintainability.",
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
        "Fast, mobile-first, SEO-ready websites crafted around your brand story and engineered to turn first-time visitors into qualified client inquiries.",
      outcome: "Conversion-focused & lightning fast",
      icon: "globe",
    },
    {
      id: "fullstack",
      number: "02",
      title: "Full-Stack Web Applications",
      description:
        "Authentication, databases, admin dashboards, booking systems, event portals, and custom marketplaces architected and shipped end-to-end.",
      outcome: "Production-ready from database to UI",
      icon: "layers",
    },
    {
      id: "interactive-3d",
      number: "03",
      title: "Interactive & 3D Web Experiences",
      description:
        "Custom Three.js worlds, GLSL shader visuals, WebRTC tools, and fluid scroll-linked choreography that make your brand unforgettable.",
      outcome: "60fps craft across desktop & mobile",
      icon: "orbit",
    },
    {
      id: "optimization",
      number: "04",
      title: "Redesigns, Speed & Optimization",
      description:
        "Modernizing slow or dated websites into clean, accessible, secure, and high-scoring experiences with measurable Core Web Vitals gains.",
      outcome: "Cleaner architecture & faster loads",
      icon: "gauge",
    },
  ] as ServiceItem[],

  // ---- 4-Step Process Timeline ----
  processSteps: [
    {
      number: "01",
      title: "Discovery & Scope",
      description:
        "We sit down with you to clarify goals, target users, required features, timeline, and a transparent project plan—directly with both developers.",
      deliverable: "Clear scope, milestone schedule & quote",
    },
    {
      number: "02",
      title: "Design & Architecture",
      description:
        "We map wireframes, establish a cohesive visual direction, design responsive layouts, and blueprint the full-stack technical foundation.",
      deliverable: "Interactive layout direction & system spec",
    },
    {
      number: "03",
      title: "Collaborative Development",
      description:
        "Both co-founders build together directly against shared standards, sending live Vercel preview links at every milestone for fast feedback.",
      deliverable: "Live preview URLs & continuous iteration",
    },
    {
      number: "04",
      title: "Launch & Handover",
      description:
        "Final speed and accessibility audits, SEO & Open Graph setup, production deployment, documentation, and dedicated post-launch support.",
      deliverable: "Production launch, source access & support",
    },
  ] as ProcessStep[],

  // ---- Swap Starting Pricing Tiers Here ----
  pricingTiers: [
    {
      id: "landing",
      name: "Landing / Business Site",
      price: "$450",
      priceSuffix: "starting at",
      description:
        "Ideal for startups, creators, and growing businesses that need a fast, high-converting web presence.",
      projectTypeValue: "Business Website",
      featured: false,
      ctaLabel: "Choose Business Site",
      features: [
        "Custom responsive UI/UX across all screen sizes",
        "Fast turnaround with live preview links",
        "Technical SEO, Open Graph & analytics ready",
        "Validated contact form with direct email routing",
        "Vercel deployment & post-launch handover",
      ],
    },
    {
      id: "fullstack",
      name: "Full-Stack Web App",
      price: "$1,400",
      priceSuffix: "starting at",
      description:
        "End-to-end web products with user auth, relational databases, dashboards, and custom business logic.",
      projectTypeValue: "Full-Stack Web App",
      featured: true,
      ctaLabel: "Choose Full-Stack App",
      features: [
        "Custom frontend + backend & Supabase/PostgreSQL",
        "Authentication, roles, & protected routes",
        "Admin dashboard, bookings, or marketplace flows",
        "Clean TypeScript architecture built for scale",
        "Security review, performance tuning & launch support",
      ],
    },
    {
      id: "custom-3d",
      name: "Custom / Interactive 3D",
      price: "$2,500",
      priceSuffix: "starting at",
      description:
        "Flagship agency launches, WebGL product experiences, shader visuals, and bespoke multi-system builds.",
      projectTypeValue: "Interactive / 3D Site",
      featured: false,
      ctaLabel: "Request Custom Quote",
      features: [
        "Custom Three.js / WebGL scenes & GLSL shaders",
        "Scroll-driven GSAP camera & motion choreography",
        "Fallback rendering & reduced-motion accessibility",
        "Complex API, realtime, or WebRTC integrations",
        "Dedicated direct collaboration from kickoff to launch",
      ],
    },
  ] as PricingTier[],

  // ---- Social Proof Metrics ----
  trustMetrics: [
    {
      value: 2,
      suffix: "",
      label: "Founders on Every Build",
      detail: "Direct engineering access with zero account-manager layers.",
    },
    {
      value: 9,
      suffix: "+",
      label: "Shipped Team Builds",
      detail: "Marketplaces, event portals, storefronts, 3D labs & web tools.",
    },
    {
      value: 7,
      suffix: "+",
      label: "Verified Certifications",
      detail: "Collective credentials spanning IBM, Meta, AWS & Harvard CS50.",
    },
    {
      value: 24,
      suffix: "h",
      label: "Response Guarantee",
      detail: "Clear async updates and fast milestone feedback worldwide.",
    },
  ] as TrustMetric[],

  // ---- Placeholder Testimonials (Replace with verified client quotes) ----
  testimonials: [
    {
      id: "t1",
      quote:
        "Working directly with both developers completely changed the pace. Feedback turned into live preview updates the same day instead of disappearing into a ticket queue.",
      author: "Placeholder Client Name",
      role: "Founder, SaaS Startup",
      project: "Full-Stack Web Platform",
      isPlaceholder: true,
    },
    {
      id: "t2",
      quote:
        "They balanced striking motion and clean engineering effortlessly. Our new site loads fast on mobile and immediately elevated how prospective partners view our brand.",
      author: "Placeholder Client Name",
      role: "Organizer, Tech Event",
      project: "Event Portal & Registration",
      isPlaceholder: true,
    },
    {
      id: "t3",
      quote:
        "Transparent scope from day one, thoughtful architecture decisions, and zero surprises at launch. It felt like having a dedicated founding engineering duo on our team.",
      author: "Placeholder Client Name",
      role: "Director, E-Commerce Brand",
      project: "Custom Storefront Redesign",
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
