// =========================================================================
// Duibits Completed Projects Data Layer
// Add, edit, or reorder projects here—no UI code changes needed.
// Drop real screenshots into /public/projects/ and set `image: "/projects/name.jpg"`.
// When `image` is empty or fails to load, a custom abstract visual renders automatically.
// Strictly attributed to the Duibits team collectively (no per-developer tags).
// =========================================================================

export type ProjectCategory =
  | "Full-Stack Apps"
  | "Interactive & 3D"
  | "Websites & Tools";

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  tagline: string;
  problem: string;
  solution: string;
  result: string;
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  image?: string;
  accentVariant:
    | "marketplace"
    | "blackhole"
    | "photobooth"
    | "calculator"
    | "clubops"
    | "carnival"
    | "lifeline"
    | "pcbuilder"
    | "footwear";
  highlights: string[];
  featuredInGateway?: boolean;
}

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Full-Stack Apps",
  "Interactive & 3D",
  "Websites & Tools",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "iterantic",
    title: "Iterantic",
    category: "Full-Stack Apps",
    year: "2026",
    tagline: "Full-stack marketplace for jobs, services, bookings, and messaging.",
    problem:
      "Local clients and skilled professionals lacked a single trusted, bilingual platform to discover services, compare transparent pricing, and coordinate bookings securely.",
    solution:
      "Architected a full-stack marketplace with category discovery, provider profiles, direct messaging, booking workflows, and English/Bengali bilingual support.",
    result:
      "Live production marketplace streamlining service discovery and client-to-professional communication in one cohesive interface.",
    techStack: ["React", "TanStack Start", "Supabase", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://iterantic.com",
    image: "/projects/iterantic.jpg",
    accentVariant: "marketplace",
    highlights: [
      "Category browsing with transparent service pricing",
      "End-to-end booking workflows and direct messaging",
      "Full English & Bengali bilingual interface support",
      "Supabase-backed auth, data modeling, and real-time updates",
    ],
    featuredInGateway: true,
  },
  {
    id: "black-hole-event-horizon",
    title: "Black Hole: Beyond the Event Horizon",
    category: "Interactive & 3D",
    year: "2026",
    tagline: "Interactive 3D black hole simulation with real-time gravitational lensing.",
    problem:
      "Communicating complex relativistic visuals on the web usually relies on pre-rendered videos that lose interactivity and break immersion.",
    solution:
      "Engineered a real-time WebGL experience powered by custom GLSL shaders simulating accretion disk glow, ray-bent light distortion, and scroll-linked camera choreography.",
    result:
      "Smooth interactive exploration running right in the browser with cinematic motion and crisp frame pacing.",
    techStack: ["Three.js", "GLSL", "GSAP", "WebGL"],
    image: "",
    accentVariant: "blackhole",
    highlights: [
      "Custom GLSL shader math for gravitational lensing effect",
      "Real-time accretion disk turbulence and starfield depth",
      "Fluid GSAP-driven orbital camera choreography",
      "Optimized GPU rendering for responsive laptop playback",
    ],
    featuredInGateway: false,
  },
  {
    id: "nexus-club-ops",
    title: "Nexus Club Ops",
    category: "Full-Stack Apps",
    year: "2026",
    tagline: "Event & club operations platform with Form Studio, passes, and QR gate check-in.",
    problem:
      "Student clubs and festival organizers juggled spreadsheets, disconnected forms, and manual paper tickets across multi-event schedules.",
    solution:
      "Built an all-in-one dark-mode operations portal featuring a festival directory, custom registration Form Studio, digital passes, QR gate scanner, and live attendee dashboard.",
    result:
      "Replaced fragmented event spreadsheets with a live, unified command center from registration to venue check-in.",
    techStack: ["React", "Next.js", "TypeScript", "Supabase", "QR Scanner"],
    liveUrl: "https://nexus-club-ops.vercel.app/",
    image: "/projects/nexus-club-ops.jpg",
    accentVariant: "clubops",
    highlights: [
      "Custom registration Form Studio for dynamic event fields",
      "Automated digital attendee passes with scannable QR codes",
      "Gate check-in scanner paired with live attendance metrics",
      "Multi-festival directory built for fast volunteer onboarding",
    ],
    featuredInGateway: true,
  },
  {
    id: "snapstudio",
    title: "SnapStudio",
    category: "Interactive & 3D",
    year: "2025",
    tagline: "Browser-based photo booth with live filters, custom frames, and instant collages.",
    problem:
      "Creating stylized photo strips and collages typically required installing heavy desktop software or uploading private photos to third-party servers.",
    solution:
      "Developed a zero-install WebRTC camera booth with real-time HTML5 Canvas image filters, customizable frame templates, timer bursts, and instant client-side collage exports.",
    result:
      "Fast, privacy-first creative tool running 100% locally in the browser across desktop and mobile cameras.",
    techStack: ["React", "Canvas", "WebRTC", "TypeScript"],
    image: "",
    accentVariant: "photobooth",
    highlights: [
      "Low-latency live camera preview via WebRTC streams",
      "Real-time Canvas filter pipeline and custom frame overlays",
      "Multi-shot photo strip and collage composition engine",
      "Private client-side processing with instant downloads",
    ],
  },
  {
    id: "casio-fx991cw-pro-ai",
    title: "Casio FX-991CW Pro & AI",
    category: "Websites & Tools",
    year: "2026",
    tagline: "High-precision web scientific calculator paired with a voice-enabled AI task assistant.",
    problem:
      "Students and engineers needed a faithful, fast scientific calculator online with textbook math rendering plus intelligent voice-driven workflow assistance.",
    solution:
      "Combined a precision Math.js & KaTeX calculation engine inspired by the Casio fx-991CW layout with an LLM-powered voice assistant layer for hands-free task execution.",
    result:
      "Delivers crisp LaTeX equation output, accurate symbolic computation, and responsive keyboard/voice ergonomics.",
    techStack: ["React", "TypeScript", "Math.js", "KaTeX", "LLM API"],
    image: "",
    accentVariant: "calculator",
    highlights: [
      "Crisp textbook-style formula rendering via KaTeX",
      "High-precision scientific math engine powered by Math.js",
      "Voice-input LLM assistant for guided task execution",
      "Keyboard-friendly responsive layout styled with precision",
    ],
  },
  {
    id: "lifeline",
    title: "Lifeline",
    category: "Full-Stack Apps",
    year: "2025",
    tagline: "Bilingual community blood donation app connecting urgent requests with nearby donors.",
    problem:
      "During urgent blood shortages, families relied on scattered social media posts with no structured way to filter blood groups, location, or donor availability.",
    solution:
      "Created a bilingual English/Bengali web app featuring an interactive donor map, urgent request feed, blood-group filtering, and a guided donor sign-up workflow.",
    result:
      "Turned chaotic social threads into a calm, searchable emergency network built for rapid mobile access.",
    techStack: ["React", "Next.js", "TypeScript", "Supabase", "Maps"],
    liveUrl: "https://blood-donation-jet.vercel.app/",
    image: "/projects/lifeline.jpg",
    accentVariant: "lifeline",
    highlights: [
      "Urgent blood request feed filtered by blood group & area",
      "Interactive donor map for quick location-aware outreach",
      "Bilingual English & Bengali accessibility throughout",
      "Frictionless guided onboarding for first-time donors",
    ],
  },
  {
    id: "scpsc-ntc",
    title: "SCPSC National Tech Carnival 1.0",
    category: "Websites & Tools",
    year: "2026",
    tagline: "Official event portal with custom pixel-tech visual identity for national tech carnival.",
    problem:
      "A flagship multi-day national carnival needed a memorable, high-speed web portal that stood out visually while presenting clear event schedules and updates.",
    solution:
      "Designed and launched a bespoke pixel-tech themed event site with structured segment info, responsive navigation, and instant access to participant announcements.",
    result:
      "Delivered a distinctive live identity built to handle student and sponsor traffic reliably on mobile and desktop.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://scpscntc.com",
    image: "/projects/scpsc-ntc.jpg",
    accentVariant: "carnival",
    highlights: [
      "Custom pixel-tech visual language crafted from scratch",
      "Mobile-first schedule, rules & participant update hub",
      "SEO & Open Graph metadata for clean social link previews",
      "Deployed on Vercel for fast nationwide loading",
    ],
  },
  {
    id: "ex-beez",
    title: "Ex beez",
    category: "Websites & Tools",
    year: "2025",
    tagline: "Custom PC hardware storefront with search, order tracking, multi-currency, and PC Builder.",
    problem:
      "Hardware buyers struggled to verify component compatibility and compare multi-currency pricing across cluttered legacy computer retail sites.",
    solution:
      "Engineered a sharp e-commerce storefront featuring instant product search, order tracking, multi-currency display, and a dedicated interactive PC Builder flow.",
    result:
      "Streamlined component discovery and end-to-end build planning into a fast, modern shopping experience.",
    techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://findit.works",
    image: "/projects/ex-beez.jpg",
    accentVariant: "pcbuilder",
    highlights: [
      "Dedicated step-by-step PC Builder configuration flow",
      "Instant product search across GPUs, RAM, and peripherals",
      "Multi-currency pricing toggle and live order tracking",
      "Clean, dark-accented hardware storefront UI",
    ],
    featuredInGateway: true,
  },
  {
    id: "solex-ladies-shoes",
    title: "Solex Ladies Shoes",
    category: "Websites & Tools",
    year: "2025",
    tagline: "Minimalist women's footwear e-commerce storefront designed for effortless discovery.",
    problem:
      "Boutique fashion brands lose mobile shoppers when cluttered templates distract from product photography and slow down bag interactions.",
    solution:
      "Crafted a refined minimalist storefront with an editorial campaign hero, quick-access menu, instant search, customer account panel, and smooth shopping bag controls.",
    result:
      "Crisp, distraction-free retail presentation optimized for fast browsing and confident checkout readiness.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://duibitsdev-solex.vercel.app/",
    image: "/projects/solex.jpg",
    accentVariant: "footwear",
    highlights: [
      "Editorial campaign hero with announcement bar & quick menu",
      "Responsive product discovery, search & account flows",
      "Streamlined shopping bag drawer experience",
      "Lightweight performance tuned for mobile shoppers",
    ],
  },
];
