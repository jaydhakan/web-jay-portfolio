/**
 * SINGLE SOURCE OF TRUTH for all site content.
 * Zero hardcoded strings in components.
 *
 * Positioning: Forward Deployed AI Engineer (Jay, 2026-12-02): one title everywhere;
 * AI Lead and Team Lead appear only as proof (bio, timeline, case-study roles,
 * the AI Lead engagement). Data infrastructure
 * (scraping) is supporting experience, never the headline.
 *
 * Sources: Jay's case-study documents (travel, accounting/legal SaaS, payer
 * calls, agri risk, voice booking, agent builder, SEO SaaS, CinqCare,
 * children's-rights NGO, Kinetiq, Markerr) and his project notes. Jay confirmed
 * the figures are measured. Figures his own documents labelled "assumption",
 * "illustrative", "modelled", "projection" or "target" are deliberately left out.
 *
 * Client naming: only BobiHealth, Call2Let (testimonials), CinqCare, Kinetiq
 * and Markerr may be named. Every other
 * client is described, never named — including their product names.
 *
 * This repository is PUBLIC. Never add client credentials, contact details,
 * internal URLs or confidential architecture detail here.
 */

// ─────────────────────────────────────────────────────────────────── Types ──

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
};

export type Service = {
  icon: string; // Lucide icon name, resolved in components
  title: string;
  description: string;
  /** Tile id on /services; the home bento links to `/services#<anchor>` (HM-39). */
  anchor?: string;
  /** The /contact project type this tile pre-selects (one of `contact.projectTypes`). */
  projectType: string;
};

export type ProjectCategory =
  | "AI agents & voice"
  | "LLM & document AI"
  | "Applied ML"
  | "Data infrastructure";

/** An image in /public. Shown only when the file actually exists. */
export type MediaImage = {
  src: string; // e.g. "/images/projects/travel/architecture.png"
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

/**
 * Optional proof media for a case study. Every part is optional, and each
 * section on the page renders only when it has something real to show:
 * - diagrams    → "Architecture" section
 * - screenshots → "See it in action" gallery
 * - video       → "See it in action" player. `src` is either a file in
 *                 /public (".mp4"/".webm", shown only if the file exists) or
 *                 a YouTube / Loom / Vimeo embed URL.
 */
export type ProjectMedia = {
  diagrams?: MediaImage[];
  screenshots?: MediaImage[];
  /** `captions`: a WebVTT file in /public for a local video (CS-30). */
  video?: { src: string; title: string; poster?: string; captions?: string };
};

export type Project = {
  slug: string;
  /** ISO date the case study went live (from git history). */
  datePublished: string;
  /** ISO date of the last visible change to its page, if after publishing. */
  dateModified?: string;
  media?: ProjectMedia;
  title: string;
  client: string;
  industry: string;
  /** Omitted when the exact year isn't confirmed; the UI hides it. */
  year?: string;
  category: ProjectCategory;
  featured?: boolean;
  description: string; // one-line outcome for cards
  tech: string[];
  result: string; // headline outcome for card footer
  coverImage: string;
  /** What the cover shows, when the file exists. Omit to treat it as decorative. */
  coverAlt?: string;
  caseStudy: {
    /** Only "AI Lead" or "Team Lead". */
    role: "AI Lead" | "Team Lead";
    /** Omitted when not confirmed; the UI hides it. */
    timeline?: string;
    problem: string[];
    approach: string[];
    built: string[];
    results: Stat[];
    narrative: string;
  };
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type TechItem = {
  name: string;
  /** devicon slug; the file is self-hosted at /icons/devicon/{slug}-{variant}.svg
      (copied from the MIT-licensed devicon package). undefined = text only. */
  icon?: string;
  /** devicon variant; defaults to "original". */
  iconVariant?: string;
  /** Dark/monochrome marks (GitHub, AWS) need inverting on the dark theme. */
  iconInvertDark?: boolean;
};

export type TimelineEntry = {
  period: string;
  title: string;
  description: string;
  /** Capability tags, shown as chips on the /about timeline. Keep labels
   *  short and reuse them verbatim. */
  connections?: string[];
};

// ──────────────────────────────────────────────────────────────── Identity ──

const WHATSAPP_NUMBER = "916352463411";

export const siteConfig = {
  name: "Jay Dhakan",
  role: "Forward Deployed AI Engineer",
  tagline:
    "Forward deployed AI engineer. I embed with your team, ship voice agents, LLM and document-AI systems, and applied ML that hold up in production, then lead the team that runs them. Based in India, working worldwide.",
  email: "jaydhakan11@gmail.com",
  phone: "+91 63524 63411",
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hi Jay, I found your portfolio and would like to discuss a project.",
  )}`,
  upworkUrl: "https://www.upwork.com/freelancers/jaydhakanexpertpythondeveloper",
  linkedinUrl: "https://www.linkedin.com/in/jay-dhakan/",
  githubUrl: "https://github.com/jaydhakan",
  siteUrl: "https://jay.vectanix.com",
  /** Calendly booking link. Empty = every booking button and the /contact
      calendar stay hidden. */
  bookingUrl: "https://calendly.com/jaydhakan11/30min",
  bookingLabel: "Book a free consultation",
  isAvailable: true,
  availabilityNote: "Available for new projects",
  footerCta: "Let's build AI that ships.",
  footerCredit: "Built with Next.js, deployed with Docker.",
  /** Self-hosted Umami. Empty websiteId = no analytics script at all. The ID
      is public by design (it appears in the page source). */
  analytics: {
    scriptSrc: "https://stats.vectanix.com/script.js",
    websiteId: "680d6c83-8b0e-48d6-bf34-20e05f55fa7e",
    domain: "jay.vectanix.com",
  },
};

/** Shared interface strings: screen-reader hints and control states. */
export const uiCopy = {
  /** sr-only suffix on every link that opens a new tab (CV-31). */
  newTab: "(opens in a new tab)",
  skipToContent: "Skip to content",
  /** Icon-button names: "<network> profile" (header, footer, /about, /contact). */
  profileSuffix: "profile",
  networks: { github: "GitHub", linkedin: "LinkedIn", upwork: "Upwork", whatsapp: "WhatsApp" },
  whatsappLabel: "Message on WhatsApp",
  /** "Email <address>" on the footer mail icon. */
  emailPrefix: "Email",
  /** Appended to the availability badge's link name. */
  availabilityCta: "Get in touch.",
};

const navPages = {
  work: { label: "Work", href: "/work" },
  about: { label: "About", href: "/about" },
  services: { label: "Services", href: "/services" },
  contact: { label: "Contact", href: "/contact" },
};

/** Site navigation: header, mobile menu, footer and breadcrumbs. */
export const nav = {
  pages: navPages,
  /** Header and footer order. */
  links: [navPages.work, navPages.about, navPages.services, navPages.contact],
  /** First breadcrumb in the JSON-LD trail. */
  home: "Home",
  talk: "Let's talk",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  /** Landmark names. */
  primaryLabel: "Primary",
  mobileLabel: "Mobile",
  menuLabel: "Navigation",
  footerLabel: "Footer",
  legalLabel: "Legal",
};

/** 404 and runtime-error pages. */
export const errorPages = {
  reachMe: "Or reach me at",
  home: "Back to home",
  notFound: {
    title: "Page not found",
    ringLabel: "Off the contour",
    eyebrow: "404 / Not on the map",
    heading: "I can’t find that page.",
    body: "The link is broken or the page moved. Nothing is lost. Let me point you back to solid ground.",
    secondary: { label: "See my work", href: "/work" },
  },
  error: {
    ringLabel: "Descent diverged",
    eyebrow: "Error / Descent diverged",
    heading: "Something broke on my end.",
    body: "That one is on me, not you. Try again, and if it keeps happening, reach out and I’ll fix it.",
    retry: "Try again",
    referencePrefix: "Reference:",
  },
};

/** Copy around the Calendly booking (link + label live in siteConfig). */
export const booking = {
  heading: "Book a free consultation",
  intro:
    "30 minutes on Google Meet about what you're building. You leave with a clear next step, and there's no sales pitch.",
  inlineIdle: "The calendar loads here.",
  inlineLoading: "Loading the calendar…",
  inlineFailed: "The calendar couldn't load here. You can still book on Calendly.",
  openInNewTab: "Open the booking page",
  afterMessage: "Want to talk sooner?",
  /** Lead-in beside the booking button on /contact (CV-L2). */
  prompt: "Prefer a call?",
  closeLabel: "Close the booking calendar",
};

export const profile = {
  name: "Jay Dhakan",
  role: "Forward Deployed AI Engineer",
  location: "Based in India · Available worldwide",
  // First-person, conversational.
  bio: "I'm Jay, a forward deployed AI engineer with 5+ years of shipping production systems. I work inside client teams: I architect AI products end to end, from voice agents and LLM pipelines to forecasting and scoring models, and as an AI Lead and Team Lead I've led the teams that build them, including an eight-person team. My rule: every model answers to evidence, every system answers to a metric, and nothing reaches a client until it survives real traffic.",
  skills: [
    "AI agents & voice AI",
    "LLM, RAG & document AI",
    "Multi-Agent Systems",
    "Applied ML & Forecasting",
    "AI Architecture",
    "Team Leadership",
    "Python & FastAPI",
    "Data infrastructure",
  ],
  photo: "/images/profile/jay.jpg",
  // Grouped toolkit for the /about tactile grid.
  toolkit: [
    { group: "AI & LLM", items: ["OpenAI & Azure OpenAI", "Gemini", "LangChain & LlamaIndex", "Multi-agent systems", "RAG & vector search"] },
    { group: "Voice & applied ML", items: ["Streaming STT & TTS", "Document AI & OCR", "LightGBM & XGBoost", "PyTorch & CV"] },
    { group: "Backend & data", items: ["Python", "FastAPI", "PostgreSQL & MongoDB", "Redis", "Scrapy"] },
    { group: "Cloud & delivery", items: ["AWS, Azure & GCP", "Docker", "CI/CD", "Team leadership"] },
  ],
};

// ──────────────────────────────────────────────────────────────────── Hero ──

export const hero = {
  h1Line1: "I build voice agents, document AI and ML",
  h1Line2: "that run in production.",
  subheading:
    "Forward deployed AI engineer for startup founders and CTOs: I embed with your team, ship voice agents, LLM and document-AI features and applied ML into your stack, then lead the team that runs them.",
  ctaPrimary: { label: "See my work", href: "/work" },
  ctaSecondary: { label: "Let's talk", href: "/contact" },
  // Credibility proof near the fold. Static, exact-formatted figures.
  proof: [
    { value: "5+", label: "Years shipping production systems" },
    { value: "100%", label: "Sales calls QA-scored (from ~2%)" },
    { value: "25", label: "Document types read automatically" },
    { value: "5K+", label: "Support queries answered" },
  ],
  // Right-side "live system" console. Icon names resolve to lucide components.
  visual: {
    file: "deploy.pipeline",
    stages: [
      { label: "Ingest", icon: "Database" },
      { label: "Reason", icon: "BrainCircuit" },
      { label: "Build", icon: "Boxes" },
      { label: "Ship", icon: "Rocket" },
    ],
    logs: [
      "agents reasoning · tools wired",
      "evals green · evidence validated",
      "deployed to prod · humans in the loop",
    ],
    status: { label: "operational", metric: "~$2 / call" },
    chipTop: { metric: "100%", label: "calls QA-scored" },
    chipBottom: { metric: "5K+", label: "queries answered" },
  },
};

// The Descent Arena's motion toggle (HM-01, WCAG 2.2.2). The label stays fixed;
// the button's aria-pressed carries the on/off state.
export const arena = {
  pauseMotion: "Pause motion",
};

// ─────────────────────────────────────────────────────── Impact set-piece ──
// Oversized home impact moment. Each number is bound to the system it came from.

export const impact = {
  heading: "Results from production",
  intro:
    "Each one came out of a real system I designed, shipped, and kept running under real traffic.",
  transform: {
    from: "21d",
    to: 3,
    suffix: "d",
    decimals: 0,
    label: "A 300-claim backlog, cleared",
    context:
      "My voice agent sits through the payer hold queues, so a backlog that took 21 specialist-days now clears in under 3.",
  },
  stats: [
    {
      value: "20–30×",
      label: "cheaper farm credit assessments",
      context: "a $40–70 agronomist visit becomes a scored decision in under a minute",
    },
    {
      value: "500×",
      label: "fewer portal logins",
      context: "for compliance checks, 500 clients screened in one session",
    },
    {
      value: "95%",
      label: "faster content production",
      context: "for an AI content SaaS I led, with SEO scores up from 45 to 85+",
    },
  ],
};

// ──────────────────────────────────────────────────────────────── Services ──

export const services: Service[] = [
  {
    icon: "Bot",
    title: "AI agents & voice AI",
    anchor: "agents",
    projectType: "AI agent / voice agent",
    description:
      "Inbound and outbound voice agents, multi-agent orchestration, and tool-using assistants, with state machines that own the rules and humans who take over when it matters.",
  },
  {
    icon: "MessageSquareText",
    title: "LLM, RAG & document AI",
    anchor: "llm-document-ai",
    projectType: "LLM / RAG / document AI",
    description:
      "Retrieval over your documents, structured extraction from PDFs and scans, and evidence-grounded evaluation, so every answer can be traced to its source.",
  },
  {
    icon: "Zap",
    title: "Applied ML",
    anchor: "applied-ml",
    projectType: "Applied ML (forecasting, scoring, vision)",
    description:
      "Forecasting, ranking, risk scoring and computer vision with calibrated outputs, honest baselines, and an abstain path when the model isn't sure.",
  },
  {
    icon: "Globe",
    title: "AI products, end to end",
    projectType: "AI Product (end to end)",
    description:
      "From architecture to a deployed, multi-tenant product: APIs, auth, billing, dashboards, and the AI features at the core.",
  },
  {
    icon: "Server",
    title: "AI team lead & architecture",
    projectType: "AI lead / architecture",
    description:
      "I lead the team, own the architecture and code reviews, and run delivery from discovery to production. As a lead embedded in your team or as the team itself.",
  },
  {
    icon: "Database",
    title: "Data infrastructure",
    anchor: "data",
    projectType: "Data pipeline",
    description:
      "Large-scale data pipelines and master-worker crawling fleets that keep AI systems fed with fresh, clean data.",
  },
];

// ──────────────────────────────────────────────────────── Capabilities ──
// Home "What I Build" bento. `key` selects the live visual motif.

export type Capability = {
  key: "agents" | "pipelines" | "apis" | "chatbots";
  /** The matching /services tile (`Service.anchor`); the tile links there. */
  serviceAnchor: string;
  title: string;
  blurb: string;
  metric?: { value: string; label: string };
};

export const capabilities: Capability[] = [
  {
    key: "agents",
    serviceAnchor: "agents",
    title: "AI agents & voice AI",
    blurb:
      "Voice agents that navigate phone trees, sit through hold queues, qualify leads and book appointments, then hand off to a human cleanly.",
  },
  {
    key: "pipelines",
    serviceAnchor: "llm-document-ai",
    title: "Document AI & data foundations",
    blurb:
      "Pipelines that read tax, legal and financial documents into clean, structured data that every downstream system can trust.",
    metric: { value: "25", label: "document types" },
  },
  {
    key: "apis",
    serviceAnchor: "applied-ml",
    title: "Applied ML",
    blurb:
      "Forecasting, ranking and risk scoring with calibrated outputs, plus vision models that know when to say \"I don't know\".",
    metric: { value: "20–30×", label: "cheaper assessments" },
  },
  {
    key: "chatbots",
    serviceAnchor: "llm-document-ai",
    title: "LLM & RAG systems",
    blurb:
      "Assistants and agents grounded in your documents, with citation checks so answers stay traceable to their sources.",
  },
];

// ──────────────────────────────────────────────────────────────── Projects ──
// Featured projects become the homepage set and the "deep" /work cards.

export const projects: Project[] = [
  {
    slug: "bobihealth-maternal-health-ai",
    datePublished: "2026-11-30",
    dateModified: "2026-12-01", // testimonial added
    title: "Maternal health AI platform",
    client: "BobiHealth",
    industry: "Maternal health",
    year: "2025–Now",
    category: "AI agents & voice",
    featured: true,
    description:
      "The Python backend and AI companion behind BobiHealth's pregnancy and postpartum app: a safety-first chat and voice assistant built on the mother's own health data.",
    tech: ["Python", "FastAPI", "LangGraph", "OpenAI", "LiveKit", "Azure AI Speech", "PostgreSQL", "Celery"],
    result: "AI companion across chat and voice",
    coverImage: "/images/projects/bobihealth-maternal-health-ai.png",
    caseStudy: {
      role: "AI Lead",
      timeline: "July 2025–present",
      problem: [
        "BobiHealth's app helps expecting and new mothers, including high-risk and underserved pregnancies, track vitals and get early warning of risk. Between appointments, mothers needed support they could actually talk to, and care teams needed signals early.",
        "A health companion can't behave like a general chatbot: it has to recognise risk and crisis language, stay inside safe medical boundaries, and act on the mother's real data rather than generic advice.",
      ],
      approach: [
        "Took ownership of the Python backend and reworked core parts of the architecture so the platform could scale, including permission-based access control for every route and a back office for the team.",
        "Built the companion as a LangGraph agent with explicit guardrails: a risk classifier and safety prompts run before anything else, and crisis signals route the mother to real crisis resources instead of a model-generated answer.",
        "Gave the same agent a voice: live calls share the chat agent's memory and tools, with capacity limits so a spike in calls can't take down the rest of the platform.",
      ],
      built: [
        "An AI companion that answers questions, logs vitals, medications and check-ins straight from conversation, streams its responses and sends gentle, policy-driven nudges.",
        "Real-time voice calls with the companion over LiveKit, with Azure neural voices and fast speech-to-text for voice journal entries.",
        "A retrieval knowledge base over curated maternal-health content, plus crawlers that keep local support resources up to date by ZIP code.",
        "Permission-based RBAC with audit trails, and a React back office for content, providers, feature releases and subscription offers.",
        "Pregnancy, postpartum and baby tracking APIs, health alerts, reminders on Celery, and subscriptions through Stripe and Apple.",
      ],
      results: [],
      narrative:
        "Mothers get a companion they can text or call that knows their history, logs what they tell it, and knows when to hand them to real help, running on a backend built to scale with the app.",
    },
  },
  {
    slug: "travel-agency-ai-platform",
    datePublished: "2026-11-30",
    title: "Travel agency AI platform",
    client: "A global travel agency",
    industry: "Travel",
    category: "AI agents & voice",
    featured: true,
    description:
      "Live agent assist, AI call-quality scoring, an inbound voice agent and demand forecasting, built on one shared call-data backbone.",
    tech: ["Python", "FastAPI", "Streaming STT", "OpenAI", "PostgreSQL", "Redis", "LightGBM"],
    result: "100% of calls QA-scored, from ~2%",
    coverImage: "/images/projects/travel-agency-ai-platform.png",
    caseStudy: {
      role: "AI Lead",
      problem: [
        "Agents opened enquiry calls cold. Customer history sat in the CRM, but nobody read it mid-conversation, so every call restarted discovery from zero.",
        "Call quality was effectively unmeasured: a supervisor sampled a handful of calls a week, under 2% coverage, with no consistency between reviewers and no trend data.",
        "Senior agents spent 5–10 minutes per enquiry collecting party size, dates and budget, even on leads that were never serious, while inventory and package decisions were made on intuition months ahead of departure.",
      ],
      approach: [
        "Four phases, each producing the data the next one needs. Live agent assist ships first, and every field an agent corrects becomes free, supervised ground truth for the recommender and the forecasts.",
        "Call scoring is built to survive a dispute: every rubric parameter must return a verbatim quote validated against the transcript, parameters are grouped into a few evaluation calls instead of one or twenty-one, and the prompt and model version are pinned on every score row.",
        "The voice agent runs on an explicit slot-filling state machine. The state machine decides what must be asked and the LLM only decides how to ask it, with hard escalation to a human on pricing, repeated confusion or an explicit request.",
      ],
      built: [
        "Live agent assist: on connect, the agent's screen shows CRM history, suggested discovery questions and ranked package suggestions, while live transcription fills a structured requirements form the agent can correct inline.",
        "Nightly call scoring against 21 rubric parameters, each returning a score, verbatim evidence and an explanation, behind a supervisor dashboard with per-agent and per-parameter trends.",
        "An inbound voice agent that qualifies first contact, retrieves matching packages, captures preferences and writes a structured lead to the CRM. It never books anything.",
        "Two-stage retrieve-and-rank package recommendations with a content-embedding path for first-time customers.",
        "Quantile demand forecasts by destination and booking lead time, so inventory is committed at a chosen risk level instead of on intuition.",
      ],
      results: [
        { value: 100, suffix: "%", label: "Call QA coverage (was ~2%)" },
        { value: 21, label: "Rubric parameters, evidence-backed" },
        { value: 2, suffix: "h", label: "Agent time saved per day" },
        { value: 17, prefix: "≤$", label: "Daily compute for full QA" },
      ],
      narrative:
        "Quality assurance went from roughly 2% of calls to every call for about $13–17 a day in compute, out-of-hours enquiries stopped being lost, and around two agent-hours a day came off discovery. Because every call produces labelled data, the rankings and forecasts improve with the system's own usage.",
    },
  },
  {
    slug: "accounting-legal-ai-suite",
    datePublished: "2026-11-30",
    title: "AI suite for an accounting & legal SaaS",
    client: "A European accounting & legal software company",
    industry: "Tax, legal & compliance",
    year: "2021–Now",
    category: "LLM & document AI",
    featured: true,
    description:
      "Document AI, compliance screening, tax advisory and a self-improving support system across a family of accounting and legal products.",
    tech: ["Python", "Google Document AI", "OpenAI", "RAG", "Multi-agent", "ML clustering"],
    result: "25 document types read automatically",
    coverImage: "/images/projects/accounting-legal-ai-suite.png",
    caseStudy: {
      role: "AI Lead",
      problem: [
        "Accountants and lawyers opened every tax and legal document and keyed the data in by hand, one document type at a time, and every team maintained its own conversion logic for each tax format.",
        "Mandatory anti-money-laundering checks (adverse media, political exposure, sanctions, director bans) were researched by hand, one client and one portal login at a time.",
        "Client letters explaining year-over-year tax changes were hand-written, tax-saving opportunities were spotted only for a selected few clients, and support answered the same questions over and over.",
      ],
      approach: [
        "Built a shared data foundation first: one extraction pipeline to get data out of documents, and one canonical, versioned data model to keep it consistent everywhere it goes. Every other feature builds on it.",
        "Paired open-world AI screening (probabilistic, with citation validation and a human confirming every flag) with closed-registry checks (definitive, automated at bulk), so the compliance picture is both complete and defensible.",
        "Designed support as a loop instead of a set of tools: unanswered questions are clustered into missing-article themes, a multi-agent drafts replies and new articles, and every new article makes the assistant smarter.",
      ],
      built: [
        "A document pipeline that classifies, OCRs and extracts structured fields from 25 tax and legal document types at ~100% accuracy, plus a canonical tax data model converting between 4 formats with direct PDF generation.",
        "AI compliance screening: web-search-grounded LLM checks for adverse media and political exposure, fuzzy matching against parsed sanctions lists, LLM citation validation, and a Low/Medium/High risk score with source links.",
        "Bulk director-ban screening of up to 500 clients from a single authenticated government-portal session.",
        "A tax-saving suggestion engine for households and firms, and a two-year comparison tool that writes a plain-language, client-ready explanation of what changed.",
        "An in-product support assistant across three products (5,000+ queries), a multi-agent ticket assistant that researches past tickets, knowledge base, tax codes and webinars in parallel, and ML clustering that ranks missing help articles.",
        "Multi-agent natural-language customer search reaching structured filters, questionnaires and call transcripts; a real-time interruptible voice avatar; and frame-level video Q&A for product videos.",
      ],
      results: [
        { value: 25, label: "Document types automated" },
        { value: 500, suffix: "×", label: "Fewer portal logins for ban checks" },
        { value: 5, suffix: "K+", label: "Support queries answered by AI" },
        { value: 100, suffix: "%", label: "Clients covered by tax suggestions" },
      ],
      narrative:
        "From a pile of messy documents to a client-ready tax explanation and a defensible compliance picture, automatically, with the accountant reviewing instead of typing, and a support system that teaches itself with every unanswered question.",
    },
  },
  {
    slug: "insurance-payer-call-agent",
    datePublished: "2026-11-30",
    title: "Insurance payer call agent",
    client: "A medical billing provider",
    industry: "Healthcare revenue cycle",
    category: "AI agents & voice",
    featured: true,
    description:
      "An autonomous outbound voice agent that chases denied medical claims with insurers, and hands a human only the part that needs one.",
    tech: ["Python", "Telephony", "Streaming STT", "OpenAI", "State machines", "PostgreSQL"],
    result: "~$2 per call vs $11 of staff time",
    coverImage: "/images/projects/insurance-payer-call-agent.png",
    caseStudy: {
      role: "AI Lead",
      problem: [
        "When an insurer denies a medical claim, the fix is a phone call: navigate a phone tree, key in identifiers, hold for 20–40 minutes, then spend about four minutes getting the denial reason and what to resubmit.",
        "The most expensive resource was paying for the cheapest part of the task. Hold time was the biggest cost, at specialist rates, and throughput was capped at roughly 12–15 calls per specialist per day, so appeal windows expired and claims were written off.",
      ],
      approach: [
        "Treated the queue position as the asset, not the call. When a representative refuses to talk to an automated system, the agent doesn't give up its place in the queue: it bridges a human into the call it already waited for.",
        "Refusal detection runs on partial transcripts, and the specialist is dialled in parallel with the agent's holding response, so the handoff completes before the representative hangs up.",
        "Phone-tree navigation is per-insurer configuration rather than a general model. An unrecognised menu escalates to a human instead of guessing a keypress, because a wrong guess fails silently forty minutes later.",
      ],
      built: [
        "Phone-tree navigation by keypad tones or speech, reading claim identifiers from the claim record on demand.",
        "Hold-state classification across four states that sound alike on an open line: office closed, queue hold, voicemail and a live human.",
        "Objective-tracked conversations with representatives, covering denial reason, code, resubmission requirements and callback date across multiple claim lines in one call.",
        "A warm handoff that dials the billing specialist, speaks a five-second brief and bridges them in, then stays on as a silent assistant answering claim lookups.",
        "Structured write-back of outcome, codes, next steps and the full transcript to the billing system, with the claim queue prioritised by appeal deadline.",
      ],
      results: [
        { value: 30, suffix: " min", label: "Specialist time saved per call" },
        { value: 2, prefix: "~$", label: "Cost per call (vs $11 staff)" },
        { value: 6, prefix: "5–", suffix: "×", label: "Cost reduction per call" },
        { value: 3, prefix: "<", suffix: " days", label: "300-claim backlog (was 21)" },
      ],
      narrative:
        "Roughly 30 minutes of specialist time comes off every payer call, and because calls run in parallel instead of one after another, a 300-claim backlog went from about 21 specialist-days to under 3.",
    },
  },
  {
    slug: "farm-credit-risk-engine",
    datePublished: "2026-11-30",
    title: "Farm credit risk engine & crop AI",
    client: "An agri-fintech platform",
    industry: "Agriculture & lending",
    category: "Applied ML",
    description:
      "Open satellite, soil and climate data turned into a 0–100 credit score for smallholder farms, with ML that maps, identifies and monitors each field.",
    tech: ["Python", "Sentinel-2", "PyTorch", "LightGBM", "Geospatial", "FastAPI"],
    result: "20–30× cheaper field assessments",
    coverImage: "/images/projects/farm-credit-risk-engine.png",
    caseStudy: {
      role: "AI Lead",
      problem: [
        "A bank asked to lend against a two-hectare farm has almost nothing to underwrite: no credit record, often no formal land title, no financials and no repayment history. So it declines, demands collateral, or prices the loan out of reach.",
        "The information that would help exists in open satellite, soil and climate data, but not in a form a credit officer can use, and not at the resolution of a single small field.",
      ],
      approach: [
        "A credit decision is not an average. Soil and water conditions act as named gates that cap or disqualify a field explicitly, instead of being hidden inside a weighted sum, and missing critical inputs return \"insufficient data\" rather than a guess.",
        "A wrong field boundary silently corrupts every downstream number, so the segmentation model proposes and the lender confirms, and low-confidence boundaries are drawn by hand.",
        "The disease classifier is validated only on field-collected photos and has an abstain path to a human agronomist, because a confident wrong diagnosis means the wrong chemical gets sprayed.",
      ],
      built: [
        "A gate-based scoring engine over soil, terrain and water, climate and yield-potential parameters, producing a 0–100 score with a full breakdown through a lender API.",
        "Field boundary delineation by semantic segmentation on satellite composites, with confirm-or-redraw in the lender app.",
        "Crop type classification from the satellite time series, in-season anomaly detection against expected growth curves, and quantile yield prediction with gradient boosting.",
        "An on-device crop disease classifier, quantised for offline use, with out-of-distribution detection so irrelevant photos are rejected instead of misclassified.",
      ],
      results: [
        { value: 30, prefix: "20–", suffix: "×", label: "Cheaper than a field visit" },
        { value: 1, prefix: "<", suffix: " min", label: "Per scored field" },
        { value: 18, prefix: "12–", suffix: "%", label: "Fields caught by risk gates" },
        { value: 5, label: "ML models in the field layer" },
      ],
      narrative:
        "A field assessment that cost $40–70 and half a day as an agronomist visit became a scored decision in under a minute for about $1.50–2.50, and 12–18% of fields were caught by a soil or water condition that a weighted score would have averaged away.",
    },
  },
  {
    slug: "voice-booking-feedback-saas",
    datePublished: "2026-11-30",
    title: "Voice booking & feedback SaaS",
    client: "A multi-tenant SaaS for service businesses",
    industry: "Restaurants, clinics & salons",
    category: "AI agents & voice",
    description:
      "Voice agents that take bookings and orders against live availability, and collect post-visit feedback by voice in exchange for loyalty points.",
    tech: ["Python", "FastAPI", "Twilio", "Streaming STT/TTS", "PostgreSQL", "Redis"],
    result: "6–12 missed calls/day now answered",
    coverImage: "/images/projects/voice-booking-feedback-saas.png",
    caseStudy: {
      role: "AI Lead",
      problem: [
        "Restaurants, clinics and salons miss calls exactly when they are busiest, and answer none out of hours. Every missed call is a lost booking or order.",
        "Written feedback requests get single-digit response rates, dominated by the extremes. The ordinary customer who found the visit slightly disorganised never says anything, and that is the feedback that would change operations.",
      ],
      approach: [
        "Availability is deterministic code over each business's resource model, never model judgement, and no menu item enters an order until it resolves to a real catalogue item with valid modifiers. The LLM proposes; the resolver decides.",
        "Loyalty points attach only to a verified, completed visit, one award per visit, enforced by an idempotency key, which removes point farming by design rather than policing it.",
        "Incentivised feedback is tagged and never blended with organic feedback, so the dashboard can't mistake bought volume for truth.",
      ],
      built: [
        "A booking agent per tenant phone number that identifies the service, finds real availability, confirms and writes the appointment, with SMS confirmation.",
        "Menu-constrained voice ordering for restaurants and privacy-first appointment handling for clinics, with redacted context and PII-scrubbed logs.",
        "Feedback capture across three channels (post-visit callback, inbound number and QR-to-browser voice) sharing one pipeline for transcription, aspect extraction and sentiment.",
        "A ledger-backed loyalty system and a tenant configuration layer for services, hours, resources, booking policies, languages and feedback questions.",
      ],
      results: [
        { value: 12, prefix: "6–", label: "Missed calls answered per tenant/day" },
        { value: 0.2, prefix: "~$", decimals: 2, label: "Cost per interaction" },
        { value: 3, label: "Feedback channels, one pipeline" },
      ],
      narrative:
        "Six to twelve missed booking calls per business per day are now answered, including every out-of-hours one, at about $0.20 per interaction, and feedback finally comes from the ordinary customer, not just the extremes.",
    },
  },
  {
    slug: "no-code-ai-agent-builder",
    datePublished: "2026-11-30",
    title: "No-code AI agent builder",
    client: "A European accounting & legal software company",
    industry: "Legal & accounting",
    year: "2023–24",
    category: "LLM & document AI",
    description:
      "A platform where firms configure their own chat, document and assistant agents, with shared RAG over their documents, web search and code execution.",
    tech: ["Python", "Flask", "LlamaIndex", "LangChain", "Azure OpenAI", "Gemini", "Pinecone", "GCP"],
    result: "80% faster decision-making",
    coverImage: "/images/projects/no-code-ai-agent-builder.png",
    caseStudy: {
      role: "AI Lead",
      timeline: "14 months, team of 2",
      problem: [
        "Law and accounting firms were drowning in long, complex documents, struggling to find the right information quickly and to avoid mistakes, and wanted AI that wouldn't need rebuilding every time the models changed.",
      ],
      approach: [
        "Three agent types built on one shared retrieval system: a chat agent for conversation, a document agent for answers grounded in uploaded files, and an assistant agent that can also search the web and run code.",
        "Plain RAG wasn't accurate enough on long documents, so I added per-document summaries that route each question to the right document before retrieval.",
        "Split the backend into Agent Manager and Agent Inference services on Cloud Run, with document processing in Cloud Functions, so each part scales on its own.",
      ],
      built: [
        "A no-code configuration UI for each agent: model choice (OpenAI or Gemini), prompts, temperature, memory limits, relevance classifier, fallback messages and a live preview before going public.",
        "Page-level chunking with linked neighbouring pages, document summaries and a selector that picks the right knowledge base for each question.",
        "An assistant agent with Google, Bing and Tavily search plus an iterative code interpreter that rewrites and retries failing code.",
        "A custom Firestore-backed chat memory store, replacing the costly Redis-only option the framework supported.",
      ],
      results: [
        { value: 90, suffix: "%", label: "Increase in data accuracy" },
        { value: 80, suffix: "%", label: "Faster decision-making" },
        { value: 50, suffix: "%", label: "Less support workload" },
        { value: 95, suffix: "%", label: "Client satisfaction" },
      ],
      narrative:
        "Firms now build their own specialised agents in minutes instead of commissioning them, and a lawyer can get the key points of a 50-page contract in seconds.",
    },
  },
  {
    slug: "ai-seo-content-saas",
    datePublished: "2026-11-30",
    title: "AI SEO content SaaS",
    client: "A UK digital marketing agency",
    industry: "Marketing technology",
    year: "2024",
    category: "LLM & document AI",
    description:
      "A subscription SaaS that turns a keyword into a researched, SEO-scored article and publishes it on schedule.",
    tech: ["Python", "OpenAI GPT-4o", "Node.js", "React", "MongoDB", "AWS ECS", "Stripe"],
    result: "SEO score up from 45 to 85+",
    coverImage: "/images/projects/ai-seo-content-saas.png",
    caseStudy: {
      role: "Team Lead",
      timeline: "34 weeks to beta, team of 8",
      problem: [
        "Writing SEO articles by hand was slow and needed specialist skills, and the agency's previous AI tool produced articles with weak keyword coverage, poor structure and low engagement.",
      ],
      approach: [
        "Led an eight-person team (backend, frontend, Python, design and QA) from scoping to beta, working through shifting requirements with tight, proactive communication.",
        "Article generation is a multi-step pipeline rather than one prompt: a web search for fresh facts, key-fact extraction, an outline, then writing, followed by SEO and plagiarism scoring.",
      ],
      built: [
        "Keyword research on your own domain and competitors' domains, a priority queue of keywords, and per-article configuration for tone and length.",
        "SEO and plagiarism score cards for every article, with brand-voice personalisation.",
        "Publishing to WordPress sites and hosted subdomains, scheduled automatically with EventBridge, plus Google indexing integration.",
        "Tiered subscriptions with a free plan, add-on credits, and upgrades and downgrades on Stripe, plus unified Google and email sign-in.",
      ],
      results: [
        { value: 95, suffix: "%", label: "Faster than manual writing" },
        { value: 85, suffix: "+", label: "SEO score (up from 45)" },
        { value: 100, prefix: "80–", suffix: "%", label: "Longer, richer articles" },
        { value: 40, suffix: "%", label: "Faster content discovery" },
      ],
      narrative:
        "Articles are produced 95% faster than by hand, with average SEO scores up from 45 to 85+ and content discovery 40% faster through indexing integration.",
    },
  },
  {
    slug: "cinqcare-patient-script-agent",
    datePublished: "2026-11-30",
    title: "Patient outreach script agent",
    client: "CinqCare",
    industry: "Healthcare",
    year: "2024",
    category: "AI agents & voice",
    description:
      "An agent that writes a personalised, culturally aware outreach script for every patient call, straight from the patient's data.",
    tech: ["Python", "FastAPI", "Azure OpenAI", "agency-swarm", "Pinecone", "Cosmos DB", "Tableau"],
    result: "Manual script prep cut to zero",
    coverImage: "/images/projects/cinqcare-patient-script-agent.png",
    caseStudy: {
      role: "AI Lead",
      problem: [
        "CinqCare delivers personalised in-home care to Black and Brown communities. Staff prepared every outreach call script by hand, which was slow and risked missing or misstating important patient details.",
      ],
      approach: [
        "An agentic design instead of plain RAG: a central agency routes the request to a script-developer agent that decides when to call specialised tools, so new capabilities can be added without touching the rest.",
        "Turned coded patient data (1–7 scales, low/medium/high levels) into readable context before it reaches the model, so scripts reflect each patient's health literacy and circumstances.",
      ],
      built: [
        "Script generation from a phone number: the patient's data loads into a dedicated thread and the agent writes a tailored script, streamed to the screen in real time.",
        "A culturally relevant content tool that retrieves Black history context from a vector store when appropriate.",
        "Saved scripts, thumbs-up and thumbs-down feedback, and call outcome tracking (reached, enrolled, deferred or declined), plus Tableau patient insights alongside the conversation.",
        "Microsoft sign-in, deployed on Azure.",
      ],
      results: [],
      narrative:
        "Manual script preparation went to zero, and every call opens with a script that fits the individual patient rather than the average one.",
    },
  },
  {
    slug: "childrens-rights-legal-assistant",
    datePublished: "2026-11-30",
    title: "Children's rights legal assistant",
    client: "An international children's-rights NGO",
    industry: "Legal aid & NGO",
    category: "LLM & document AI",
    description:
      "A multilingual assistant that explains children's legal rights in child-friendly language, grounded in the law of three countries.",
    tech: ["Python", "Flask", "LlamaIndex", "Azure OpenAI", "Pinecone", "GCP Cloud Run"],
    result: "4 languages, 3 legal systems",
    coverImage: "/images/projects/childrens-rights-legal-assistant.png",
    caseStudy: {
      role: "AI Lead",
      problem: [
        "Children in Romania, Bulgaria and Greece, especially in rural areas, had no accessible way to understand their legal rights. The information existed, but in dense legal documents in different languages and legal systems.",
      ],
      approach: [
        "One retrieval tool per country, each with summaries of its own legal documents, and an agent that first picks the right country's tool, then the right document, so laws from different systems never get mixed up.",
        "A validation step checks that each question is in scope before retrieval, and every answer cites its source document.",
      ],
      built: [
        "Answers in Romanian, Bulgarian, Greek and English, rewritten from legal language into words a child can understand.",
        "Page-level vector indexing with linked neighbouring pages and per-document summaries for accurate document selection.",
        "A guided conversation flow (country, language, question) with source references and contact information in every answer.",
      ],
      results: [
        { value: 4, label: "Languages supported" },
        { value: 3, label: "National legal systems" },
      ],
      narrative:
        "Children can now ask about their rights in their own language and get an answer they can understand, with the source behind it. It supports the people who help them; it never replaces them.",
    },
  },
  {
    slug: "presales-intelligence-engine",
    datePublished: "2026-11-30",
    title: "Pre-sales intelligence engine",
    client: "A B2B sales organisation",
    industry: "Sales",
    category: "Applied ML",
    description:
      "Call intelligence and lead scoring that rank inbound leads and flag at-risk deals, with the evidence behind every score.",
    tech: ["Python", "FastAPI", "LightGBM", "OpenAI", "PostgreSQL", "Celery"],
    result: "Calibrated lead and deal-risk scores",
    coverImage: "/images/projects/presales-intelligence-engine.png",
    caseStudy: {
      role: "AI Lead",
      problem: [
        "Sales worked leads in arrival order, so high-intent leads waited while reps spent time on leads that were never going to convert.",
        "Pipeline reviews ran on reps' own reports, and managers discovered a deal was never properly qualified in the week it slipped.",
      ],
      approach: [
        "Separation of concerns: the LLM does extraction only, turning conversations into features, and gradient-boosted models trained on real won and lost outcomes do the scoring, so risk is calibrated against reality.",
        "Every feature is computed as of the moment of scoring, with time-based validation, to stop the model learning from activity that only exists because a deal was already progressing.",
      ],
      built: [
        "Per-call signal extraction (pain points, decision process, competitors, objections, commitments) aggregated across every call in an opportunity.",
        "A deal-risk model over the extracted signals and stage history, with dashboards and alerts.",
        "A calibrated lead-scoring model with SHAP explanations, so reps can see why a lead ranks where it does, plus score tiers, routing rules and CRM write-back.",
        "Drift monitoring and scheduled retraining.",
      ],
      results: [],
      narrative:
        "Leads are worked by likelihood to convert instead of arrival order, and deal risk shows up while there is still time to act, backed by the evidence from the calls themselves.",
    },
  },
  {
    slug: "hr-it-operations-agent",
    datePublished: "2026-11-30",
    title: "HR & IT operations agent",
    client: "An internal operations team",
    industry: "Internal operations",
    category: "AI agents & voice",
    description:
      "A Slack-native agent that answers policy questions from official documents and handles routine HR and IT requests, scoped to each requester's permissions.",
    tech: ["Python", "FastAPI", "pgvector", "OpenAI", "Slack API", "Redis"],
    result: "Permission-scoped answers with citations",
    coverImage: "/images/projects/hr-it-operations-agent.png",
    caseStudy: {
      role: "AI Lead",
      problem: [
        "HR and IT teams answered the same questions and requests through direct messages, with no queue, no audit trail and no consistency.",
      ],
      approach: [
        "The security model is the architecture: retrieval is filtered by the requester's role, location and the policy's effective date before searching, never after, so nobody sees a policy or balance that isn't theirs.",
        "Every answer cites the specific policy document version it came from, so an outdated PDF is traceable instead of authoritative.",
      ],
      built: [
        "Intent routing between policy questions (RAG over HR documents) and actions (leave balance, access requests, provisioning tickets) through tool calls.",
        "Approval routing for actions that need sign-off, with confirmations and an immutable audit log.",
        "Single sign-on identity resolution and clarifying questions when a request is ambiguous.",
      ],
      results: [],
      narrative:
        "Routine HR and IT requests get consistent, cited answers in Slack, actions follow the right approvals, and every step is on the audit log.",
    },
  },
  {
    slug: "kinetiq-social-video-crawler",
    datePublished: "2026-11-30",
    title: "Social video data platform",
    client: "Kinetiq",
    industry: "Media analytics",
    year: "2024–Now",
    category: "Data infrastructure",
    description:
      "A master-worker crawling fleet collecting new video posts and engagement from Facebook, Instagram, X and TikTok, in production for 5+ years.",
    tech: ["Python", "MongoDB", "AWS S3", "PM2", "Rotating proxies", "Slack/Teams alerts"],
    result: "100K+ posts refreshed per day",
    coverImage: "/images/projects/kinetiq-social-video-crawler.png",
    caseStudy: {
      role: "Team Lead",
      problem: [
        "Kinetiq measures how much exposure players and advertisements get across social video. That needs continuous, unattended collection from platforms that change their endpoints often and rate-limit hard, while keeping proxy and bandwidth costs down as volume grows.",
      ],
      approach: [
        "A master-worker design: a central collector hands each monitored account to exactly one stateless worker at a time, so capacity scales by adding workers or servers, and a crashed worker never stops the others.",
        "Chose each platform's transport on measured cost, logging bandwidth for every call, and made every write idempotent so retries and overlapping runs never duplicate data.",
      ],
      built: [
        "Crawlers for four platforms with retry budgets, increasing cool-downs and fallbacks between data sources.",
        "Resumable backfills that save as they go, with reconciliation reports that separate \"target reached\" from \"the platform has nothing older\".",
        "Rules that protect fresh metrics from stale overwrites and detect pinned posts in undated listings without costly lookups.",
        "TikTok video archiving to S3, manual pause per account, credential-redacted logs, and Slack and Teams alerts throttled across all servers.",
      ],
      results: [
        { value: 20, suffix: "K+", label: "New posts crawled per day" },
        { value: 100, suffix: "K+", label: "Posts refreshed per day" },
        { value: 4, label: "Platforms covered" },
        { value: 5, suffix: "+ yrs", label: "In production" },
      ],
      narrative:
        "The same master-worker design has run in production for more than five years through constant platform API changes, crawling 20,000+ new posts and refreshing 100,000+ every day.",
    },
  },
  {
    slug: "markerr-real-estate-data",
    datePublished: "2026-11-30",
    title: "US real estate data pipeline",
    client: "Markerr",
    industry: "Real estate analytics",
    category: "Data infrastructure",
    description:
      "A full-market property data pipeline feeding Markerr's investment analytics, with weekly refreshes and lean infrastructure.",
    tech: ["Python", "Scrapy", "MongoDB", "Flask", "APScheduler", "AWS S3"],
    result: "100M+ home records, ~4 TB managed",
    coverImage: "/images/projects/markerr-real-estate-data.png",
    caseStudy: {
      role: "Team Lead",
      problem: [
        "Markerr, a real estate analytics platform, needed complete and fresh US property data (prices, valuation estimates, tax values, building and floor-plan details) at a scale of tens of millions of homes, without duplicates bloating storage.",
      ],
      approach: [
        "Geospatial coverage by recursive splitting: query each state's boundary and split any area that hits the result cap into four, until every query returns everything.",
        "A master-worker crawl that runs many workers for the first full sweep, then scales down to two workers that complete a full refresh cycle every week.",
      ],
      built: [
        "Home, building and floor-plan data for listings for sale, for rent and recently sold.",
        "Change detection on status, price, valuation estimate and tax value, so only changed properties are re-collected.",
        "Deduplication and essential-field storage, incremental backups, scheduled automation and delivery to S3.",
      ],
      results: [
        { value: 100, suffix: "M+", label: "Home records collected" },
        { value: 4, prefix: "~", suffix: " TB", label: "Data managed" },
        { value: 71, suffix: "%", label: "Lower storage cost" },
        { value: 40, suffix: "%", label: "Lower proxy cost" },
      ],
      narrative:
        "A complete market refreshed every week by just two workers, with storage costs down 71% and proxy costs down 40%, so Markerr's clients make investment decisions on current data.",
    },
  },
];

/** Smaller builds shown as a compact list under /work (no case study). */
export const alsoBuilt = [
  {
    title: "Multi-agent prompt-to-website studio",
    description: "An agent team that researches, writes, codes, tests and deploys a product site from one prompt in 4–5 minutes.",
  },
  {
    title: "1-click WhatsApp & web chatbot creator",
    description: "Self-serve chatbots that train on a site or documents and go live on WhatsApp or the web in under 5 minutes.",
  },
  {
    title: "Agricultural field-data platform",
    description: "Main engineer on the response-management service of a multi-tenant agri platform: 65 production releases with a team of about 28.",
  },
  {
    title: "High-throughput search API",
    description: "Async FastAPI service handling 15M+ queries a day on a single 4-vCPU node.",
  },
];

// ─────────────────────────────────────────────────────────────── Trusted by ──
// Client names shown as plain wordmarks (no logos used without permission).
// Only names Jay has cleared for public use. Empty list = strip hidden.

export const trustedBy = {
  label: "Clients",
  names: ["BobiHealth", "CinqCare", "Kinetiq", "Markerr", "Call2Let"],
};

// ──────────────────────────────────────────────────────────── Testimonials ──
// Real client quotes, verbatim, supplied by Jay. Never add invented ones.

export type Testimonial = {
  name: string;
  title: string;
  company: string;
  quote: string;
  /** Square headshot in /public, e.g. "/images/testimonials/mohit.jpg".
      Shown only when the file exists. Only with the client's permission. */
  photo?: string;
  /** The client's public LinkedIn profile. Only with their permission. */
  linkedinUrl?: string;
  /** Slug of the matching case study; the quote also appears there. */
  projectSlug?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Mohit S.",
    title: "CTO",
    company: "BobiHealth",
    projectSlug: "bobihealth-maternal-health-ai",
    quote:
      "Jay did a great job working on our health tech platform. He took ownership of the Python backend development, contributed to core improvements in the architecture, and worked on AI and chatbot solutions with scalability in mind. He was reliable, technically strong, and able to handle backend challenges independently. Would be happy to work with him again.",
  },
  {
    name: "Luke Muscat",
    title: "CEO",
    company: "Call2Let",
    quote:
      "I had a fantastic experience working with Jay. He was professional and communicative. The quality of his work exceeded my expectations, and he was quick to accommodate any adjustments I requested. I highly recommend Jay to anyone looking for reliable and efficient data scraping services and AI Development. He’s someone you can trust to get the job done right!",
  },
];

// ───────────────────────────────────────────────────────────────── Process ──

export const process: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We talk through what you're building and why. You get a clear scope, an architecture sketch and a plan, not a vague estimate.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "I map the system before anyone writes code: data, models, evaluation, failure modes, and where a human stays in the loop. You approve it.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Short cycles with working software at every step, measured against the metrics we agreed.",
  },
  {
    step: "04",
    title: "Launch",
    description:
      "Deployed, monitored and documented. I stay on after launch to make sure it performs in production as well as it did in the demo.",
  },
];

// ─────────────────────────────────────────────────────────────── Tech stack ──

export const techStack: Record<string, TechItem[]> = {
  "AI & LLM": [
    { name: "OpenAI & Azure OpenAI" },
    { name: "Gemini" },
    { name: "LangChain" },
    { name: "LlamaIndex" },
    { name: "agency-swarm" },
    { name: "Pinecone / pgvector" },
    { name: "Google Document AI" },
  ],
  "Applied ML": [
    { name: "PyTorch", icon: "pytorch" },
    { name: "LightGBM / XGBoost" },
    { name: "Pandas", icon: "pandas" },
    { name: "OpenCV", icon: "opencv" },
    { name: "Streaming STT / TTS" },
  ],
  Backend: [
    { name: "Python", icon: "python" },
    { name: "FastAPI", icon: "fastapi" },
    { name: "Flask", icon: "flask", iconInvertDark: true },
    { name: "Node.js", icon: "nodejs" },
    { name: "Redis", icon: "redis" },
    { name: "Celery" },
  ],
  Databases: [
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MongoDB", icon: "mongodb" },
    { name: "Firestore", icon: "firebase" },
    { name: "Cosmos DB" },
  ],
  "Data infrastructure": [
    { name: "Scrapy" },
    { name: "Playwright", icon: "playwright" },
    { name: "APScheduler" },
  ],
  "Cloud & DevOps": [
    {
      name: "AWS",
      icon: "amazonwebservices",
      iconVariant: "plain",
      iconInvertDark: true,
    },
    { name: "Azure", icon: "azure" },
    { name: "Google Cloud", icon: "googlecloud" },
    { name: "Docker", icon: "docker" },
    { name: "GitHub CI/CD", icon: "github", iconInvertDark: true },
  ],
};

// ──────────────────────────────────────────────────────────── About: story ──

export const timeline: TimelineEntry[] = [
  {
    period: "2019–2023",
    title: "B.Tech in AI, Marwadi University",
    description:
      "Bachelor of Technology specialised in Artificial Intelligence. CGPA 8.02.",
    connections: ["Machine learning", "Python"],
  },
  {
    period: "2021",
    title: "Started shipping production systems",
    description:
      "Joined BotPro Solutions. Started with Python systems at market scale: data pipelines, crawling fleets and high-throughput APIs.",
    connections: ["Python", "Data", "Platforms"],
  },
  {
    period: "2023",
    title: "First LLM products in production",
    description:
      "Built a no-code AI agent platform with shared RAG, web search and code execution for legal and accounting firms.",
    connections: ["LLM & RAG", "Platforms"],
  },
  {
    period: "2024",
    title: "Team Lead & Mr Perfectionist award",
    description:
      "Led an eight-person team to beta on an AI content SaaS. Youngest winner of the 2024 award for quality and on-time delivery.",
    connections: ["Leadership", "LLM & RAG", "Delivery"],
  },
  {
    period: "2025–Now",
    title: "AI Lead",
    description:
      "Leading AI delivery end to end: voice agents, document AI, compliance screening and applied ML for clients in travel, healthcare, finance and agriculture.",
    connections: ["Leadership", "Machine learning", "Delivery"],
  },
];

// ─────────────────────────────────────────────────────── The Flight (/work) ──

/** Interface copy for the /work flight and its list view (FL-08, FL-18). */
export const flightCopy = {
  /** Two lines under the intro eyebrow; the count is filled in by data/work.ts. */
  headlineTail: "Fly through them.",
  hint: "Scroll to fly. Use the arrow keys to jump between stations.",
  skipLink: "Skip the flight and jump to the list",
  viewAsList: "View as list",
  filterLabel: "Filter projects by category",
  readCaseStudy: "Read the case study",
  /** Rail button name: "03 Fly to station: <title>" (starts with the visible numeral, WCAG 2.5.3). */
  railLabel: "Fly to station",
  /** First headline line: "<n> systems, shipped." */
  headlineCountTail: "systems, shipped.",
  /** Deep-card tag suffix (cards uppercase it). */
  deepDiveTag: "Deep dive",
  /** List eyebrow: "All <n> projects". */
  indexEyebrowPrefix: "All",
  indexEyebrowSuffix: "projects",
};

export const howIWork = [
  {
    icon: "MessagesSquare",
    title: "Senior-led delivery",
    description:
      "You work with the person who owns the architecture and leads the team, from the first call to production.",
  },
  {
    icon: "ShieldCheck",
    title: "Full accountability",
    description:
      "I own outcomes, not tickets. Every system ships with metrics, evaluation and monitoring.",
  },
  {
    icon: "Rocket",
    title: "Shipped, not promised",
    description:
      "I measure success in deployed products and real numbers, not demos.",
  },
];

// ──────────────────────────────────────────── Services page: ways to work ──
// No price list: every engagement is scoped on a call. `model` is the
// commercial model, shown as a small label (never in the price slot, CV-03).
// `fromPrice` / `timeline` show only once Jay sets them (Q8). Never invent them.

export type EngagementModel = {
  name: string;
  /** Commercial model ("Fixed scope", "Monthly"): a label, not an amount. */
  model: string;
  /** TODO(JAY): starting price, e.g. "$4,000". Empty = no price shown. */
  fromPrice?: string;
  /** TODO(JAY): one timeline line, e.g. "Typically 4–8 weeks". Empty = hidden. */
  timeline?: string;
  bestFor: string;
  features: string[];
  cta: { label: string; href: string };
  highlighted: boolean;
  badge?: string;
};

export const pricing: EngagementModel[] = [
  {
    name: "AI Build",
    model: "Fixed scope",
    bestFor: "A defined AI product, agent or pipeline, delivered end to end",
    features: [
      "Discovery call and written scope",
      "Architecture and evaluation plan",
      "Weekly working demos",
      "Production deployment and handover",
      "Post-launch support window",
    ],
    cta: { label: "Discuss a build", href: "/contact?plan=build" },
    highlighted: false,
  },
  {
    name: "AI Lead",
    model: "Monthly",
    bestFor: "Ongoing AI leadership for your product and team",
    features: [
      "Own your AI architecture and roadmap",
      "Lead and mentor your engineers",
      "Code and design reviews",
      "Hands-on delivery of critical pieces",
      "Evaluation, monitoring and cost control",
    ],
    cta: { label: "Discuss an AI lead role", href: "/contact?plan=lead" },
    highlighted: true,
    badge: "Most requested",
  },
  {
    name: "Advisory",
    model: "Per session",
    bestFor: "A second opinion before you build or scale",
    features: [
      "AI feasibility and approach review",
      "Architecture and cost review",
      "Model and vendor selection",
      "Written recommendations",
    ],
    cta: { label: "Ask about advisory", href: "/contact?plan=advisory" },
    highlighted: false,
  },
];

export const pricingCopy = {
  heading: "Ways to work together",
  fromPrefix: "From",
  notSureHeading: "Not sure which fits?",
  notSureBody: "Book a free 30-minute call and I'll tell you which shape fits your project.",
};

// ─────────────────────────────────────── Services page: paid first step ──
// Hidden until Jay sets `price`. Fee is credited to the build (plan.md P1).

export const feasibilitySprint = {
  /** TODO(JAY): fixed fee, e.g. "$2,500". Empty = the whole block stays hidden. */
  price: "",
  eyebrow: "Start small",
  name: "AI Feasibility Sprint",
  duration: "1–2 weeks, fixed fee",
  summary:
    "Before you commit to a build, find out whether the AI part will actually work on your data, what it will cost to run, and how long it will take to ship.",
  includes: [
    "A working prototype or evaluation on a sample of your real data",
    "Accuracy, latency and running-cost numbers you can plan with",
    "Architecture and a phased build plan",
    "A fixed quote for the build",
  ],
  creditNote: "The fee is credited in full if we go on to the build.",
  cta: { label: "Ask about a sprint", href: "/contact?plan=sprint" },
};

// ───────────────────────────────────────────────────────────────── FAQ ──
// Questions offshore buyers ask most. Each item renders only once its answer
// is filled in; the whole section stays hidden while every answer is empty.
// TODO(JAY): write each answer in your own words. Facts only.

export type FaqItem = { q: string; a: string };

export const faq = {
  eyebrow: "FAQ",
  heading: "Working with me from India",
  items: [
    // e.g. your Calendly hours (5:30 pm – 2:00 am IST) mapped to US ET/PT, UK and AU.
    { q: "Which hours overlap with my team?", a: "" },
    // e.g. weekly written or Loom update, demo cadence, where the work is tracked.
    { q: "How will I know how the project is going?", a: "" },
    { q: "How quickly do you reply?", a: "" },
    { q: "Will you sign an NDA before we talk?", a: "" },
    { q: "Who owns the code and IP?", a: "" },
    // e.g. milestones vs monthly, deposit, currency (USD/GBP/EUR), payment methods.
    { q: "How do payments work?", a: "" },
    { q: "Do you do the work yourself or hand it to a team?", a: "" },
    // e.g. access you need, where data lives, deletion at the end, PHI/HIPAA experience.
    { q: "How do you handle our data, including health data?", a: "" },
  ] as FaqItem[],
};

// ───────────────────────────────────────────────────────── Contact page data ──

export const contact = {
  submitLabel: "Send message",
  responseTime: "I reply within 24 hours",
  location: "Based in India · Available worldwide",
  whatNextHeading: "What happens next",
  whatNext: [
    { title: "You send the brief", desc: "What you're building, the problem it solves, and any timeline. A WhatsApp message works too." },
    { title: "I reply within 24 hours", desc: "Usually the same day, with first questions or a quick call to align." },
    { title: "We scope it and I ship", desc: "A clear plan and a clear quote, then the build starts. No month of meetings." },
  ],
  budgetOptions: [
    "Under $5k",
    "$5k–$15k",
    "$15k–$50k",
    "$50k+",
    "Let's discuss",
  ],
  projectTypes: [
    "AI agent / voice agent",
    "LLM / RAG / document AI",
    "Applied ML (forecasting, scoring, vision)",
    "AI lead / architecture",
    "Data pipeline",
    "AI Product (end to end)",
    "Other",
  ],
  /** ?plan= from /services: the engagement is sent with the message and may
      pre-select a project type. It never pre-fills the budget (CV-05). */
  plans: {
    build: { label: "AI Build" },
    lead: { label: "AI Lead", projectType: "AI lead / architecture" },
    advisory: { label: "Advisory" },
    sprint: { label: "AI Feasibility Sprint" },
  } as Record<string, { label: string; projectType?: string }>,
  form: {
    name: "Name",
    email: "Email",
    budget: "Budget range",
    budgetPlaceholder: "Select a range",
    projectType: "Project type",
    projectTypePlaceholder: "Select a type",
    message: "Message",
    messagePlaceholder:
      "Tell me about your project: what you're building, the problem it solves, and any timeline constraints.",
    messageHint: "At least 20 characters. A couple of sentences is plenty.",
    /** "{n} more" while the message is under the minimum. */
    counterMore: "more",
    engagementPrefix: "About:",
    sending: "Sending your message",
    honeypotLabel: "Leave this field empty",
  },
  success: {
    heading: "Message sent",
    /** {email} is replaced with the sender's address (CV-27). */
    body: "I'll reply to {email} within 24 hours.",
    urgent: "If it's urgent, email me at",
  },
  /** Server error codes from app/actions/contact.ts → copy (CV-08). */
  errors: {
    invalid: "Some fields need another look. They're marked above.",
    tooFast: "That was quick. Check the form and send it again.",
    failed: "Your message didn't send. That's a problem on my side, not yours.",
    stillHere: "Your message is still here, so you can try again, or reach me directly:",
    emailLabel: "Email me",
    whatsappLabel: "WhatsApp me",
  },
};

// ──────────────────────────────────────────────────────────── Section copy ──

export const sections = {
  featuredWork: {
    heading: "Selected work",
    viewAll: { label: "View all work", href: "/work" },
    /** Visible card cue; the card's link name is the project title (HM-33). */
    viewCaseStudy: "Read the case study",
  },
  services: {
    eyebrow: "What I do",
    heading: "AI systems, end to end",
  },
  capabilities: {
    heading: "What I build",
    subheading:
      "From voice agents to calibrated ML models: this is what I design, lead, and ship.",
    viewAll: { label: "Explore services", href: "/services" },
    /** Bento proof figures. Real (confirmed by Jay, 2026-12-01, Q4); each
        names the build it comes from in `alsoBuilt`. */
    proof: {
      live: {
        status: "Live in production",
        value: "15M+",
        label: "queries handled per day, at",
        uptime: "99.9% uptime",
        source: "High-throughput search API",
      },
      chatbots: {
        label: "deploys in minutes",
        source: "1-click WhatsApp & web chatbot creator",
      },
    },
  },
  process: {
    eyebrow: "Process",
    heading: "How a project runs",
  },
  testimonials: {
    heading: "What clients say",
    caseStudyHeading: "What the client said",
    linkedinLabel: "on LinkedIn",
  },
  techStack: {
    eyebrow: "Built with",
    heading: "My toolkit",
  },
  ctaBanner: {
    heading: "Tell me what you're building.",
    subheading: "I reply within 24 hours.",
    /** Secondary to the booking button (HM-48). */
    cta: { label: "Send a message", href: "/contact" },
    altContact: "Or reach me directly at",
    whatsappLabel: "Message me on WhatsApp",
  },
  workPage: {
    eyebrow: "All projects",
    heading: "Work that speaks for itself",
    subheading:
      "AI agents, document AI, applied ML and the data infrastructure behind them.",
    filters: ["All", "AI agents & voice", "LLM & document AI", "Applied ML", "Data infrastructure"] as const,
    alsoBuiltHeading: "Also built",
  },
  caseStudy: {
    backLabel: "All work",
    nextProject: "Next project",
    viewCaseStudy: "View case study",
    meta: { client: "Client", timeline: "Timeline", role: "My role", category: "Category" },
    /** Label of the stat strip under the meta row (CS-R1). */
    outcomeLabel: "Outcome",
    sectionsNavLabel: "Case study sections",
    ctaLabel: "Start a similar project",
    relatedNote: "Read the note",
    openFullSize: "Open full size",
    captionsLabel: "English",
    shareAlt: "Case study share card",
    ogEyebrow: "Case study",
    sections: {
      problem: "The problem",
      approach: "My approach",
      architecture: "Architecture",
      built: "What I built",
      demo: "See it in action",
      results: "The results",
    },
  },
  aboutPage: {
    eyebrow: "About me",
    heading: "Forward deployed AI engineer.",
    subheading:
      "I'm Jay Dhakan, a forward deployed AI engineer. I embed with your team, architect the AI system, lead the people who build it, and stay accountable until it works in production.",
    storyEyebrow: "How I got here",
    platformsLabel: "Find me on",
    toolkitHeading: "What I work with",
    howIWorkHeading: "How I work",
    /** "Portrait of <name>". */
    portraitAltPrefix: "Portrait of",
    /** Shown in the photo tile until the photo file exists. */
    initials: "JD",
    /** Toolkit hint, desktop + motion only (rendered uppercase). */
    dragHint: "Drag me",
  },
  servicesPage: {
    eyebrow: "Services",
    heading: "How I can help",
    subheading: "Every engagement is scoped on a call. Tell me the problem and I'll propose the right shape and a clear quote.",
    coverageHeading: "What I build",
    /** Visible cue on each service tile (the link name is the tile title). */
    tileCta: "Start this project",
    howItStartsHeading: "How it starts",
  },
  contactPage: {
    eyebrow: "Get in touch",
    heading: "Let's build something together",
    subheading: "Tell me what you're building. Send the form, email me, or message me on WhatsApp.",
    finale: {
      wordmark: "LET'S BUILD",
      tagline: "Tell me the problem. You'll get a straight answer on whether AI fits and what it takes.",
      backToForm: "Back to the form",
    },
  },
};

// ──────────────────────────────────────────────────────── Content dates ──
// Real dates (ISO) of the last visible content change per top-level page.
// They drive sitemap <lastmod>; bump a page's date when its copy changes.
// (Docker builds exclude .git, so these can't be read from history at build.)

export const contentDates: Record<string, string> = {
  "/": "2026-12-02",
  "/work": "2026-12-02",
  "/about": "2026-12-02",
  "/services": "2026-12-02",
  "/contact": "2026-12-02",
};

// ─────────────────────────────────────────────────────────────── Notes ──
// UI copy for /notes. The articles themselves live in data/notes.ts.

export const notesCopy = {
  navLabel: "Notes",
  eyebrow: "Notes",
  heading: "How I think about AI systems",
  intro:
    "Short write-ups from real projects: the design decision, the tradeoff behind it, and what it bought. Client details stay out; the engineering stays in.",
  readingTime: "min read",
  publishedPrefix: "Published",
  updatedPrefix: "Updated",
  backLabel: "All notes",
  relatedLabel: "Read the case study",
  draftBanner: "Draft: visible only in local development, never on the live site.",
  draftLabel: "Draft",
  shareAlt: "Note share card",
};

// ─────────────────────────────────────────────────────── Privacy & terms ──
// DRAFTS. Each page (and its footer link and sitemap entry) stays off the site
// until `published` is true. Lines marked [JAY: …] need Jay's facts first.

export type LegalSection = { heading: string; body: string[] };
export type LegalPage = {
  published: boolean;
  title: string;
  description: string;
  updated: string; // ISO date shown as "Last updated"
  intro: string;
  sections: LegalSection[];
};

export const privacyPolicy: LegalPage = {
  published: false,
  title: "Privacy policy",
  description: "What this site collects when you contact or book a call with Jay Dhakan, and what happens to it.",
  updated: "2026-12-01",
  intro:
    "This site is run by Jay Dhakan [JAY: trading as …, if any], based in India. This page explains what personal data the site collects, why, and what happens to it. Contact: jaydhakan11@gmail.com.",
  sections: [
    {
      heading: "What I collect",
      body: [
        "Contact form: your name, email address, budget range, project type and message. That is all the form asks for.",
        "Booking a call: Calendly collects your name, email and, if you choose, what you'd like to talk about. Calendly handles that booking under its own privacy policy.",
        "Email and WhatsApp: if you write to me directly, I receive what you send.",
        "Visit statistics: Umami, an open-source analytics tool running on my own server, counts anonymous visits (pages viewed, referring site, country, device type) and clicks on the booking, email and WhatsApp links. It sets no cookies, doesn't identify you, and respects your browser's Do Not Track setting.",
        "This site sets no cookies of its own and runs no advertising trackers.",
      ],
    },
    {
      heading: "Why I use it",
      body: [
        "Only to reply to your inquiry, discuss your project and, if we work together, run that engagement. I never sell your data or add you to a mailing list.",
      ],
    },
    {
      heading: "Who processes it",
      body: [
        "Resend (resend.com) delivers contact-form messages to my inbox. The form's contents pass through Resend to send the email; this site does not store them in a database.",
        "Calendly (calendly.com) runs the booking calendar. Its calendar loads only when you open it, and it may set its own cookies.",
        "Google (Gmail and Google Meet) hosts my email and the video calls. [JAY: confirm, and name the site's hosting provider, e.g. the server and Cloudflare.]",
      ],
    },
    {
      heading: "How long I keep it",
      body: ["[JAY: e.g. inquiries that don't become projects are deleted after 12 months; client correspondence is kept for as long as the law requires.]"],
    },
    {
      heading: "Your rights",
      body: [
        "You can ask me to see, correct or delete the personal data I hold about you at any time. Email jaydhakan11@gmail.com and I'll act on it within 30 days.",
      ],
    },
    {
      heading: "Changes",
      body: ["If this policy changes, the date at the top changes with it."],
    },
  ],
};

export const termsOfUse: LegalPage = {
  published: false,
  title: "Terms",
  description: "The short terms for using this site and how project engagements are agreed.",
  updated: "2026-12-01",
  intro: "These terms cover your use of this website. Project work is always covered by a separate written agreement.",
  sections: [
    {
      heading: "This site",
      body: [
        "The content here describes my work and services and is for information only. It is not an offer or a quote.",
        "Case studies describe real projects. Client names appear only with permission; other clients are described, not named, and figures are the ones measured on those projects.",
        "Text, design and code on this site are mine unless stated otherwise. Please don't republish them without asking.",
      ],
    },
    {
      heading: "Working together",
      body: [
        "Scope, price, timeline, payment terms, confidentiality and ownership of the work are set out in a written proposal or contract before any work starts. [JAY: e.g. IP transfers to the client on payment.]",
        "A free consultation does not commit either of us to anything.",
      ],
    },
    {
      heading: "Liability",
      body: [
        "The site is provided as is. I'm not liable for decisions made only on the basis of its content.",
      ],
    },
    {
      heading: "Law",
      body: ["[JAY: governing law and jurisdiction, e.g. the laws of India.]"],
    },
  ],
};

export const legalCopy = {
  updatedPrefix: "Last updated",
};

// ─────────────────────────────────────────────────────────── SEO metadata ──

export const seo = {
  home: {
    title: "Jay Dhakan, Forward Deployed AI Engineer",
    description:
      "Forward deployed AI engineer. I embed with your team, ship voice agents, LLM and document-AI systems and applied ML into your stack, and lead the team that runs them. Based in India, working worldwide.",
  },
  work: {
    title: "My work",
    description:
      "Case studies in voice AI, document AI, compliance screening, applied ML and data infrastructure: 100% call QA coverage, 25 document types automated, 20–30× cheaper farm assessments.",
  },
  about: {
    title: "About Jay Dhakan",
    description:
      "Forward deployed AI engineer with 5+ years shipping production systems. AI Lead and Team Lead; youngest winner of the 2024 Mr Perfectionist award.",
  },
  services: {
    title: "Services",
    description:
      "AI builds, an AI lead for your team, and advisory. Voice agents, LLM and document AI, applied ML, scoped on a call.",
  },
  contact: {
    title: "Start a project",
    description:
      "Tell me what you're building. I reply within 24 hours, by email or WhatsApp.",
  },
};
