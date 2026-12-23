export interface ServiceItem {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  summary: string;
  detail: string;
  deliverables: string[];
  tags: string[];
  modelId: "globe" | "neural" | "prism" | "frames" | "arcade" | "potato";
  stats: {
    triangles: string;
    drawCalls: string;
  };
}

export interface ProcessStep {
  id: string;
  number: string;
  filename: string;
  title: string;
  badge: string;
  duration: string;
  summary: string;
  lines: { kind: "prompt" | "output" | "comment" | "ok"; text: string }[];
  deliverables: string[];
}

export type ProjectCategory = "ALL" | "WEB" | "3D" | "AI" | "BRAND";

export interface ProjectItem {
  id: string;
  code: string;
  status: "SHIPPED" | "LIVE" | "DEMO";
  category: Exclude<ProjectCategory, "ALL">;
  title: string;
  client: string;
  year: string;
  summary: string;
  done: string[];
  tags: string[];
  liveUrl?: string;
  liveLabel?: string;
  caseStudy?: { label: string; text: string }[];
  metrics: { label: string; value: string }[];
  visualType: "telemetry" | "commerce" | "spatial" | "booth";
}

export interface TeamMember {
  id: string;
  code: string;
  scanLabel: string;
  name: string;
  role: string;
  bio: string;
  signal: string;
  output: string;
  tags: string[];
  isOpenRole?: boolean;
  status: string;
  portraitMode: "photo-particle" | "procedural-bust" | "open-role";
  photoUrl?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
  metric: string;
}

export type FaqCategory = "General" | "Scope" | "Pricing" | "Process" | "Ownership";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export interface ProofMetric {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  caption: string;
}

export interface AiQaEntry {
  id: string;
  prompt: string;
  keywords: string[];
  answer: string;
}

export const AGENCY_CONFIG = {
  name: "DUIBITS",
  displayName: "DUIBITS",
  tagline:
    "Not another generic agency. We build bold websites, brands & interactive experiences for teams that refuse to blend in.",
  email: "info@duibits.com",
  siteUrl: "https://duibits.vercel.app",
  city: "Dhaka, BD",
  timezone: "Asia/Dhaka",
  availability: "[TAKING 2 NEW PROJECTS THIS QUARTER]",
  availabilityShort: "2 SLOTS OPEN · Q4",
  accentColor: "#B81D0C",
  tickerText: "© BUILD RESPECT",
  monumentTickerItems: ["© BUILD RESPECT", "© DUIBITS"],
  copyrightYear: "2026",
  socials: [
    { label: "X / Twitter", href: "https://x.com" },
    { label: "GitHub", href: "https://github.com/duibitsdev" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
  ],
  navLinks: [
    { label: "MAIN", href: "#main" },
    { label: "ABOUT", href: "#about" },
    { label: "TEAM", href: "#team" },
    { label: "FAQ", href: "#faq" },
    { label: "SERVICES", href: "#services" },
    { label: "CONTACT", href: "#contact" },
  ],
  chapters: [
    { id: "main", num: "01", label: "MAIN" },
    { id: "about", num: "02", label: "ABOUT" },
    { id: "services", num: "03", label: "SERVICES" },
    { id: "process", num: "04", label: "PROCESS" },
    { id: "work", num: "05", label: "WORK" },
    { id: "team", num: "06", label: "TEAM" },
    { id: "arcade", num: "07", label: "ARCADE" },
    { id: "faq", num: "08", label: "FAQ" },
  ],
  preloaderLines: [
    "Stripping generic templates...",
    "Initializing Three.js obsidian rig...",
    "Loading crimson particle field...",
    "Installing good taste... already installed.",
  ],
  diagnosticCapabilities: [
    "SOLUTIONS AI",
    "+LIVE 3D",
    "BRANDING",
    "WEBSITE DESIGN",
    "WEBSITE DEVELOPMENT",
  ],
  proofMetrics: [
    {
      label: "SHIP TIME TO LIVE",
      value: 28,
      suffix: "D",
      caption: "Median sprint from brief lock to production URL",
    },
    {
      label: "LIGHTHOUSE TARGET",
      value: 98,
      suffix: "+",
      caption: "Custom code with zero bloatware page-builders",
    },
    {
      label: "CONVERSION LIFT",
      value: 3,
      suffix: ".4x",
      prefix: "",
      caption: "Average qualified-lead increase post relaunch",
    },
  ] satisfies ProofMetric[],
  services: [
    {
      id: "websites",
      number: "01",
      eyebrow: "A DIFFERENT GAME",
      title: "WEBSITE CREATION",
      shortTitle: "Websites",
      summary:
        "Custom Next.js marketing engines, product sites, and interactive launch experiences built from zero.",
      detail:
        "No Webflow cookie-cutters, no sluggish WordPress themes. Every grid line, shader pass, and scroll transition is hand-tuned to convert skeptical buyers in seconds.",
      deliverables: [
        "Information architecture & sharp copywriting",
        "Custom React / Next.js + TypeScript build",
        "Sub-second assets & SEO technical baseline",
        "CMS & analytics wiring with full handoff",
      ],
      tags: ["CustomWebsites", "NoTemplates", "CleanCode", "NextJS"],
      modelId: "globe",
      stats: { triangles: "3,420", drawCalls: "4" },
    },
    {
      id: "ai",
      number: "02",
      eyebrow: "THE FUTURE, ALREADY HERE",
      title: "+AI INTEGRATIONS",
      shortTitle: "AI Systems",
      summary:
        "Purpose-built LLM assistants, smart workflows, and interactive product demos wired directly into your stack.",
      detail:
        "Skip the novelty chatbot widgets. We ship fast, grounded AI interfaces — from sales qualification concierges to internal automation pipelines with strict guardrails.",
      deliverables: [
        "Domain-grounded Q&A & lead-intake drawers",
        "Structured API routes & RAG knowledge indexing",
        "Prompt evaluation harnesses & fallback states",
        "Streaming UI built for instant perceived speed",
      ],
      tags: ["AIAgents", "RAG", "Automation", "ToolCalling"],
      modelId: "neural",
      stats: { triangles: "4,860", drawCalls: "3" },
    },
    {
      id: "branding",
      number: "03",
      eyebrow: "BRANDS PEOPLE REMEMBER",
      title: "BRANDING",
      shortTitle: "Branding",
      summary:
        "Distinctive visual identities, typographic systems, and art direction that cut through muted competitors.",
      detail:
        "We strip corporate fluff and build sharp, repeatable systems: wordmarks, polarity palettes, editorial motion rules, and real-world templates your team actually uses.",
      deliverables: [
        "Positioning angle & verbal identity kit",
        "Logo mark, wordmark & responsive grid system",
        "Dark / light polarity token specification",
        "Launch deck, social frames & Figma library",
      ],
      tags: ["Identity", "TypeSystems", "ArtDirection", "Tokens"],
      modelId: "prism",
      stats: { triangles: "1,940", drawCalls: "4" },
    },
    {
      id: "creative",
      number: "04",
      eyebrow: "TOO GOOD TO SCROLL",
      title: "CREATIVE PRODUCTION",
      shortTitle: "Production",
      summary:
        "Kinetic launch trailers, interactive showreels, shader experiments, and motion-first product storytelling.",
      detail:
        "First impressions happen in 1.2 seconds. We choreograph scroll-linked sequences, tactile micro-interactions, and editorial reels engineered for social virality and deck drops.",
      deliverables: [
        "Launch showreel & motion language guidelines",
        "Procedural shader backdrops & kinetic titles",
        "Interactive product walkthrough modules",
        "Exported assets for X, LinkedIn & Product Hunt",
      ],
      tags: ["Motion", "Shaders", "Showreels", "GSAP"],
      modelId: "frames",
      stats: { triangles: "2,240", drawCalls: "5" },
    },
    {
      id: "gamifications",
      number: "05",
      eyebrow: "DOPAMINE BY DESIGN",
      title: "GAMIFICATIONS",
      shortTitle: "Gamification",
      summary:
        "Playable web mini-games, interactive onboarding loops, and tactile reward systems that double time-on-site.",
      detail:
        "People share what they play. We embed lightweight HTML5 Canvas games, streak mechanics, sound-reactive controls, and high-score leaderboards right inside brand experiences.",
      deliverables: [
        "Custom 60fps Canvas / WebGL mini-games",
        "Procedural Web Audio SFX & combo systems",
        "Mobile touch controls & persistent high scores",
        "Campaign hooks for leads, drops & shares",
      ],
      tags: ["PlayableWeb", "Canvas2D", "WebAudio", "Retention"],
      modelId: "arcade",
      stats: { triangles: "2,680", drawCalls: "4" },
    },
    {
      id: "web3d",
      number: "06",
      eyebrow: "RUNS ON A POTATO",
      title: "3D / WEBGL",
      shortTitle: "3D / WebGL",
      summary:
        "Procedural Three.js centerpieces and custom GLSL shaders tuned to hit 60fps on integrated laptops and phones.",
      detail:
        "Heavy 30MB models kill conversion. Every scene we ship is procedurally generated or tightly instanced, pauses off-screen via IntersectionObserver, and caps DPR cleanly.",
      deliverables: [
        "Low-poly procedural Three.js scene rigs",
        "Custom GLSL thermal, dither & wireframe shaders",
        "Off-screen RAF pausing & DPR 1.5 cap",
        "Reduced-motion & mobile fallback architecture",
      ],
      tags: ["ThreeJS", "GLSL", "60FPS", "PointCloud"],
      modelId: "potato",
      stats: { triangles: "5,120", drawCalls: "3" },
    },
  ] satisfies ServiceItem[],
  processSteps: [
    {
      id: "brief",
      number: "01",
      filename: "brief.txt",
      title: "Free 30-Min Audit & Lock",
      badge: "STEP 01 IS FREE",
      duration: "DAY 01–02",
      summary:
        "We tear down your current site, sharpen the positioning hook, and agree on exact deliverables before any invoice exists.",
      lines: [
        { kind: "prompt", text: "duibits audit --target https://yourcompany.com" },
        { kind: "comment", text: "# phase 01: diagnosing positioning friction" },
        { kind: "output", text: "  -> headline reads like 14 competitors" },
        { kind: "comment", text: "# phase 02: profiling motion & payload" },
        { kind: "output", text: "  -> 4.8MB unused JS · LCP 4.6s" },
        { kind: "output", text: "  -> locking scope: narrative + Next.js + WebGL rig" },
        { kind: "ok", text: "STATUS: READY_FOR_SPRINT [28 DAYS]" },
      ],
      deliverables: [
        "Recorded Loom teardown + sharp rewrite",
        "Fixed-scope timeline & transparent quote",
        "Zero obligation if we aren't the right fit",
      ],
    },
    {
      id: "design",
      number: "02",
      filename: "design.fig",
      title: "Direction & Motion Prototypes",
      badge: "SYSTEM FIRST",
      duration: "DAY 03–10",
      summary:
        "No static mystery mockups. We build the typography polarity system, interactive hero prototype, and key mobile states fast.",
      lines: [
        { kind: "prompt", text: "cat tokens/direction.json" },
        { kind: "output", text: '  "void": "#000000", "sinister": "#10130D"' },
        { kind: "output", text: '  "accent": "#B81D0C", "highlight": "#9A835B"' },
        { kind: "output", text: '  "display": "Anton / Syne", "mono": "Space Mono"' },
        { kind: "comment", text: "# kinetic ruleset" },
        { kind: "output", text: '  "borders": "1px #3B442F", "shadows": "none"' },
        { kind: "ok", text: "DIRECTION_LOCKED: obsidian + crimson polarity" },
      ],
      deliverables: [
        "Interactive hero & shader study in browser",
        "Full dark/light polarity design tokens",
        "Responsive layouts for 375px → 1440px",
      ],
    },
    {
      id: "build",
      number: "03",
      filename: "index.html",
      title: "Engineering on a Live Preview",
      badge: "DIRECT TO SENIOR MAKERS",
      duration: "DAY 11–24",
      summary:
        "You get a live staging URL from week two. Every commit ships clean TypeScript, optimized WebGL, and real interaction physics.",
      lines: [
        { kind: "prompt", text: "duibits build --rig procedural --strict" },
        { kind: "comment", text: "# enforcing 60fps performance contract" },
        { kind: "output", text: "  maxDpr          : 1.5" },
        { kind: "output", text: "  triangleBudget  : < 25,000 tris" },
        { kind: "output", text: "  offscreenPause  : IntersectionObserver(true)" },
        { kind: "output", text: "  stagingUrl      : https://duibits.vercel.app" },
        { kind: "ok", text: "BUILD_GREEN: zero hydration warnings" },
      ],
      deliverables: [
        "Daily async staging preview link",
        "Strict TypeScript, ESLint & Lighthouse tuning",
        "Integrated analytics, forms & AI modules",
      ],
    },
    {
      id: "live",
      number: "04",
      filename: "live.sh",
      title: "Launch, QA & Full Ownership",
      badge: "100% YOUR CODE",
      duration: "DAY 25–28",
      summary:
        "Cross-device QA, domain cutover, and complete Git repository handoff. Zero platform lock-in or hostage retainers.",
      lines: [
        { kind: "prompt", text: "./live.sh --prod --owner client-org" },
        { kind: "output", text: "  tsc --noEmit           [0 errors]" },
        { kind: "output", text: "  viewport sweep         [375px / 768px / 1440px]" },
        { kind: "output", text: "  webgl pause check      [verified]" },
        { kind: "comment", text: "# transferring full repository & design ownership" },
        { kind: "output", text: "  git remote set-url origin client/flagship.git" },
        { kind: "ok", text: "LIVE: https://yourbrand.com [200 OK]" },
      ],
      deliverables: [
        "Full repo, design files & license transfer",
        "Deployment pipeline on Vercel / Cloudflare",
        "30-day post-launch polish window included",
      ],
    },
  ] satisfies ProcessStep[],
  projects: [
    {
      id: "p01",
      code: "P/01",
      status: "LIVE",
      category: "AI",
      title: "ITERANTIC",
      client: "Iterantic",
      year: "2026",
      summary:
        "Full-stack web platform and RBAC Ops workspace engineered with flat 2D precision across Light and Dark modes.",
      done: [
        "Slim floating icon rail + Cmd/Ctrl+K command search",
        "Unified Growth & Community hubs",
        "Full /ops Admin & Security Center",
        "React + TanStack Router + Tailwind + Firestore architecture",
      ],
      tags: ["REACT", "TANSTACK ROUTER", "TAILWIND", "FIRESTORE"],
      liveUrl: "https://iterantic.com",
      liveLabel: "LIVE VISIT",
      metrics: [
        { label: "STACK", value: "REACT" },
        { label: "STATUS", value: "LIVE" },
      ],
      visualType: "telemetry",
    },
    {
      id: "p02",
      code: "P/02",
      status: "LIVE",
      category: "WEB",
      title: "VEYLUNE",
      client: "Veylune",
      year: "2026",
      summary:
        "Custom-built modern web experience engineered for speed, sharp visual craft, and responsive performance.",
      done: [
        "Custom visual direction & responsive frontend architecture",
        "Optimized production deployment on Vercel",
        "Clean interactive UI system",
      ],
      tags: ["WEB", "FRONTEND", "VERCEL"],
      liveUrl: "https://veyllune.vercel.app",
      liveLabel: "LIVE VISIT",
      metrics: [
        { label: "HOST", value: "VERCEL" },
        { label: "STATUS", value: "LIVE" },
      ],
      visualType: "spatial",
    },
    {
      id: "p03",
      code: "P/03",
      status: "LIVE",
      category: "BRAND",
      title: "EX BEEZ",
      client: "Ex Beez",
      year: "2026",
      summary:
        "Live production web build crafted with bold identity and conversion-focused engineering.",
      done: [
        "Custom responsive website design & build",
        "Performance-tuned production launch",
        "Live client deployment at findit.works",
      ],
      tags: ["WEBSITE", "LIVE", "CUSTOM BUILD"],
      liveUrl: "https://findit.works",
      liveLabel: "LIVE VISIT",
      metrics: [
        { label: "DOMAIN", value: "LIVE" },
        { label: "BUILD", value: "CUSTOM" },
      ],
      visualType: "telemetry",
    },
    {
      id: "p04",
      code: "P/04",
      status: "DEMO",
      category: "BRAND",
      title: "SOLEX",
      client: "Solex Footwear",
      year: "2026",
      summary:
        "Editorial footwear e-commerce storefront featuring strict monochromatic flat 2D design and GSAP motion.",
      done: [
        "3 monochromatic themes (Pure White, Warm Editorial, Monochrome Dark) with click-originating ink-bleed transition",
        "Luxury transparent-to-solid header & slide-out drawers",
        "Full-screen hero + BDT storefront architecture",
      ],
      tags: ["E-COMMERCE", "GSAP", "HTML/CSS/JS", "UI SYSTEM"],
      liveUrl: "https://duibitsdev-solex.vercel.app/",
      liveLabel: "LIVE DEMO",
      metrics: [
        { label: "THEMES", value: "03" },
        { label: "MOTION", value: "GSAP" },
      ],
      visualType: "commerce",
    },
    {
      id: "p05",
      code: "P/05",
      status: "SHIPPED",
      category: "WEB",
      title: "SNAP STUDIO",
      client: "DUIBITS Internal",
      year: "2026",
      summary:
        "Browser-based photo booth with live filters, custom frames, and instant collages.",
      caseStudy: [
        {
          label: "01 / Problem",
          text: "Creating stylized photo strips and collages typically required installing heavy desktop software or uploading private photos to third-party servers.",
        },
        {
          label: "02 / Solution",
          text: "Developed a zero-install WebRTC camera booth with real-time HTML5 Canvas image filters, customizable frame templates, timer bursts, and instant client-side collage exports.",
        },
        {
          label: "03 / Result",
          text: "Fast, privacy-first creative tool running 100% locally in the browser across desktop and mobile cameras.",
        },
      ],
      done: [
        "Low-latency live camera preview via WebRTC streams",
        "Real-time Canvas filter pipeline and custom frame overlays",
        "Multi-shot photo strip and collage composition engine",
        "Private client-side processing with instant downloads",
      ],
      tags: ["REACT", "CANVAS", "WEBRTC", "TYPESCRIPT"],
      metrics: [
        { label: "PROCESSING", value: "LOCAL" },
        { label: "CAMERA", value: "WEBRTC" },
      ],
      visualType: "booth",
    },
    {
      id: "p06",
      code: "P/06",
      status: "LIVE",
      category: "3D",
      title: "NEXUS CLUB OPS",
      client: "Nexus Club",
      year: "2026",
      summary:
        "Operations and management web platform built for streamlined club administration and live workflows.",
      done: [
        "Structured operations dashboard & member workflows",
        "Responsive modern UI",
        "Live production deployment on Vercel",
      ],
      tags: ["OPS PLATFORM", "WEB APP", "VERCEL"],
      liveUrl: "https://nexus-club-ops.vercel.app/",
      liveLabel: "LIVE VISIT",
      metrics: [
        { label: "TYPE", value: "OPS" },
        { label: "STATUS", value: "LIVE" },
      ],
      visualType: "spatial",
    },
  ] satisfies ProjectItem[],
  team: [
    {
      id: "t01",
      code: "T/01",
      scanLabel: "SCAN 01/03 — SUBJECT: RAYEED ASHRAFEE",
      name: "RAYEED ASHRAFEE",
      role: "FOUNDER",
      bio: "Obsessed with turning ambitious products into fast, unforgettable web instruments across WebGL, design systems, and full-stack code.",
      signal: "DIRECTION · SYSTEMS · WEBGL",
      output: "ZERO-BLOAT INTERACTIVE BUILDS",
      tags: ["NextJS", "ThreeJS", "GLSL", "Architecture"],
      status: "ACTIVE · LEAD",
      portraitMode: "procedural-bust",
    },
    {
      id: "t02",
      code: "T/02",
      scanLabel: "SCAN 02/03 — SUBJECT: SAMIN YASIR SAMI",
      name: "SAMIN YASIR SAMI",
      role: "CO-FOUNDER / ENGINEER",
      bio: "Architects ruthless backend systems, AI pipelines, and high-frequency interactive rigs built to stay sharp under real production load.",
      signal: "ENGINEERING · AI · PERFORMANCE",
      output: "BULLETPROOF PRODUCTION INFRA",
      tags: ["TypeScript", "AIAgents", "Systems", "Motion"],
      status: "ACTIVE · LEAD",
      portraitMode: "procedural-bust",
    },
    {
      id: "t03",
      code: "T/03",
      scanLabel: "SCAN 03/03 — SLOT: VACANT",
      name: "[SEARCHING…]",
      role: "GROWTH",
      bio: "We are looking for a sharp creative developer, 3D generalist, or growth operator who hates average agency work as much as we do.",
      signal: "TASTE · SPEED · OWNERSHIP",
      output: "CATEGORY-DEFINING LAUNCHES",
      tags: ["Remote", "Async", "EquityTrack", "Senior"],
      isOpenRole: true,
      status: "STATUS: OPEN",
      portraitMode: "open-role",
    },
  ] satisfies TeamMember[],
  testimonials: [
    {
      id: "q1",
      quote:
        "We replaced a bloated agency site with DUIBITS in four weeks. Qualified enterprise demos more than doubled in the first 30 days—and the site loads instantly on my phone.",
      author: "Tariq Mahmud",
      role: "CEO & Co-Founder",
      company: "Kinetic Robotics",
      outcome: "Demo conversion lift",
      metric: "+184%",
    },
    {
      id: "q2",
      quote:
        "Zero account managers, zero deck theater. You talk straight to the makers building the shaders and writing the TypeScript. Easily the sharpest launch we've shipped.",
      author: "Elena Rostova",
      role: "VP of Brand",
      company: "Verve Commerce",
      outcome: "Launch sell-out",
      metric: "11 MIN",
    },
    {
      id: "q3",
      quote:
        "Investors literally opened our call by asking who built the site. It made our technical product feel inevitable before we even shared a slide.",
      author: "Marcus Chen",
      role: "CTO",
      company: "Monolith Systems",
      outcome: "Week-one signups",
      metric: "14.2K",
    },
    {
      id: "q4",
      quote:
        "Every other agency pitched templates dressed up with stock mockups. DUIBITS handed us a custom design engine, full code ownership, and a 99 Lighthouse score.",
      author: "Sana Rahman",
      role: "Head of Product",
      company: "Iterantic",
      outcome: "Lighthouse score",
      metric: "99/100",
    },
  ] satisfies TestimonialItem[],
  faqCategories: ["General", "Scope", "Pricing", "Process", "Ownership"] as FaqCategory[],
  faqs: [
    {
      id: "f1",
      category: "General",
      question: "How are you different from a traditional agency?",
      answer:
        "No account-manager telephone game and no cookie-cutter templates. You work directly with senior designers and engineers who obsess over positioning, custom code, and sub-second performance.",
    },
    {
      id: "f2",
      category: "General",
      question: "Do these 3D shaders and animations hurt speed?",
      answer:
        "No. Every WebGL canvas uses procedural geometry under 25k triangles, caps DPR at 1.5, pauses its animation loop when scrolled off-screen, and respects prefers-reduced-motion.",
    },
    {
      id: "f3",
      category: "Scope",
      question: "What kind of projects do you take on?",
      answer:
        "Flagship marketing sites, product launches, brand identity systems, interactive 3D/WebGL showcases, playable campaign mini-games, and AI-enabled web applications.",
    },
    {
      id: "f4",
      category: "Scope",
      question: "We only have a rough deck—do you help with copy?",
      answer:
        "Yes. Every sprint starts with a positioning audit and headline rewrite. Sharp visuals fail if the copy reads like generic AI filler.",
    },
    {
      id: "f5",
      category: "Pricing",
      question: "How is pricing structured?",
      answer:
        "Fixed-scope project sprints—never vague hourly billing. Most flagship websites land between $8k and $25k depending on 3D complexity, pages, and AI integrations.",
    },
    {
      id: "f6",
      category: "Pricing",
      question: "Is the first consultation really free?",
      answer:
        "Yes. Step 01 is a free 30-minute audit where we diagnose your current site, map quick wins, and confirm timeline and fit before you commit a dollar.",
    },
    {
      id: "f7",
      category: "Process",
      question: "How fast can we go live?",
      answer:
        "Most custom builds ship in 3 to 5 weeks. Landing pages and focused launch sprints can go live in 10 to 14 business days once scope is locked.",
    },
    {
      id: "f8",
      category: "Process",
      question: "How do we communicate during the sprint?",
      answer:
        "Async-first via Slack or WhatsApp with a live staging URL from week two, plus tight weekly check-ins. You watch the real site evolve in the browser instead of waiting for PDF reveals.",
    },
    {
      id: "f9",
      category: "Ownership",
      question: "Do we own the code, designs, and assets?",
      answer:
        "100%. Upon final handoff you get the full Git repository, Figma source files, shader code, and commercial deployment rights with zero lock-in.",
    },
    {
      id: "f10",
      category: "Ownership",
      question: "Can our internal team maintain it after launch?",
      answer:
        "Yes. We ship clean, typed Next.js + Tailwind code with clear structure and optional CMS hooks so any React developer can edit it on day one.",
    },
  ] satisfies FaqItem[],
  briefScopes: [
    "FULL WEBSITE",
    "LANDING PAGE",
    "ECOMMERCE",
    "WEB APP",
    "BRANDING",
    "+ 3D INTEGRATIONS",
    "+ GAMIFICATIONS",
    "+ AI AGENTS",
  ],
  aiKnowledge: [
    {
      id: "ai-services",
      prompt: "What do you build?",
      keywords: ["service", "build", "do", "offer", "3d", "webgl", "ai", "game"],
      answer:
        "We ship 6 core capabilities: Custom Websites (Next.js/React), +AI Integrations, Branding & Identity Systems, Creative Production/Motion, Gamifications (playable web mini-games), and low-poly 3D/WebGL scenes tuned for 60fps.",
    },
    {
      id: "ai-pricing",
      prompt: "How much does a project cost?",
      keywords: ["cost", "price", "budget", "pricing", "rate", "much"],
      answer:
        "We quote fixed-scope sprints—no hourly padding. Flagship agency-grade websites typically run $8k–$25k depending on custom WebGL, pages, and AI scope. Step 01 (the 30-min audit) is free.",
    },
    {
      id: "ai-timeline",
      prompt: "How fast can we launch?",
      keywords: ["time", "fast", "long", "launch", "week", "deadline", "sprint"],
      answer:
        "Median sprint time is 28 days from brief lock to production URL. Focused launch pages can ship in 10–14 business days.",
    },
    {
      id: "ai-stack",
      prompt: "What is your tech stack?",
      keywords: ["stack", "tech", "next", "react", "three", "tailwind", "code", "performance"],
      answer:
        "Next.js App Router, React, TypeScript (strict), Tailwind CSS, Three.js / custom GLSL shaders, GSAP, Framer Motion, and Lenis. Every WebGL canvas pauses off-screen and caps DPR at 1.5.",
    },
    {
      id: "ai-book",
      prompt: "How do we start?",
      keywords: ["start", "book", "contact", "hire", "email", "slot", "availability"],
      answer:
        "We currently have 2 slots open this quarter. Click 'GO LIVE' in the header to lock your scope in under 60 seconds, or email info@duibits.com directly.",
    },
  ] satisfies AiQaEntry[],
};

export type AgencyConfig = typeof AGENCY_CONFIG;
