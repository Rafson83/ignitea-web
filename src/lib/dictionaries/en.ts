import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Ignitea — Interactive Web Apps & Practical AI for SMBs",
    description:
      "One spark is all it takes to ignite your business anew. At Ignitea, we build interactive web applications and practical AI automations for SMBs.",
    portfolioTitle: "Portfolio — Ignitea.pl",
    blogTitle: "Blog — Ignitea.pl",
    advisorTitle: "Virtual Advisor & Project Brief Generator — Ignitea.pl",
    privacyTitle: "Privacy Policy — Ignitea.pl",
  },
  nav: {
    idea: "Idea",
    offer: "What We Build",
    process: "How We Work",
    portfolio: "Portfolio",
    blog: "Blog",
    advisor: "AI Advisor",
    contact: "Contact",
    cta: "Let’s talk about your project",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  hero: {
    eyebrow: "WEB APPLICATIONS & PRACTICAL AI",
    titlePart1: "One spark is all it takes ",
    titleHighlight: "to ignite your business anew.",
    subtitle:
      "At Ignitea, we design interactive web applications and practical AI automations that take repetitive work off your team’s plate, bring clarity to sales, and drive measurable growth.",
    primaryCta: "Book a free consultation",
    secondaryCta: "See our approach",
    advisorQuickLink: "Or generate a project brief in 3 minutes",
    flow: {
      panelTitle: "IGNITEA FLOW · AUTOMATION PREVIEW",
      liveBadge: "LIVE PIPELINE",
      replayButton: "Replay flow",
      scenarios: [
        {
          id: "quote",
          tabLabel: "B2B Quoting",
          step1Title: "Client Inquiry",
          step1Meta: "Website · 09:14",
          step1Text:
            "“We need a B2B ordering portal for 40 partner accounts with automated PDF proposals.”",
          step2Title: "AI Analysis",
          step2Meta: "1.4s · Scope & module matching",
          step2Tags: ["Web Application", "CRM Sync", "PDF Generator"],
          step3Title: "Quote & Booking Ready",
          step3Meta: "Brief sent + logged in CRM",
          step3Result: "Brief #IGN-2026-48 · Delivery: 4–6 wks",
          step3Slot: "Discovery call confirmed: Thursday, 10:30",
        },
        {
          id: "support",
          tabLabel: "24/7 Assistant",
          step1Title: "Client Inquiry",
          step1Meta: "WhatsApp / Chat · 21:42",
          step1Text:
            "“Do you handle refrigerated pallet shipments to Germany and what is the lead time?”",
          step2Title: "AI Analysis",
          step2Meta: "0.9s · Grounded rate cards (RAG)",
          step2Tags: ["DE Zone", "2026 Rates", "PL/DE/EN"],
          step3Title: "Quote & Booking Ready",
          step3Meta: "Instant estimate delivered",
          step3Result: "Route quote sent · Lead score: 92/100",
          step3Slot: "Sales callback booked: Tomorrow, 09:00",
        },
        {
          id: "crm",
          tabLabel: "CRM & RFP",
          step1Title: "Client Inquiry",
          step1Meta: "Form + Email · 14:05",
          step1Text:
            "“Attached is our 18-page RFP specification PDF. Could you share an initial schedule?”",
          step2Title: "AI Analysis",
          step2Meta: "2.1s · Structured PDF extraction",
          step2Tags: ["12 Requirements", "Risks flagged", "CRM Tasks"],
          step3Title: "Quote & Booking Ready",
          step3Meta: "Proposal draft ready for approval",
          step3Result: "Saved ~2.5 hours of manual scoping",
          step3Slot: "Offer review booked: Friday, 11:00",
        },
      ],
    },
  },
  idea: {
    eyebrow: "IDEA / WHY IGNITEA",
    title: "Technology only works when it adapts to people",
    story:
      "The name Ignitea comes from the Latin word “ignis” (fire) and English “ignite” (to spark, to set in motion). We don’t bury you in technical jargon or flashy gimmicks. We craft tools that fit your people—never the other way around.",
    values: [
      {
        number: "01",
        title: "A tool, not a toy",
        description:
          "We build systems that directly generate revenue or reclaim concrete hours every single week.",
      },
      {
        number: "02",
        title: "Order in your processes",
        description:
          "We structure the customer journey and internal handoffs from first click to closed deal.",
      },
      {
        number: "03",
        title: "Technology under control",
        description:
          "Clean, intuitive dashboards you fully own and operate without needing an in-house IT department.",
      },
    ],
  },
  offer: {
    eyebrow: "WHAT WE BUILD",
    title: "Practical web software and AI built for growing SMBs",
    subtitle:
      "We combine thoughtful web applications with grounded AI automation so your business runs faster, calmer, and more predictably.",
    cards: [
      {
        badge: "CORE · APPS & WEBSITES",
        title: "Interactive Web Applications",
        description:
          "Custom portals, interactive quote calculators, client dashboards, and fast marketing sites that actively sell instead of merely sitting online.",
        bullets: [
          "Quote calculators, offer configurators, and B2B self-service portals",
          "Fast multilingual websites (PL, EN, DE, ES) built for technical SEO",
          "Intuitive admin panels designed for everyday business teams",
        ],
        featured: true,
      },
      {
        badge: "AI · 24/7 CONCIERGE",
        title: "Intelligent AI Assistants & Chatbots",
        description:
          "Automated inquiry handling across your website, WhatsApp, and Messenger—including instant preliminary quotes and 24/7 meeting booking.",
        bullets: [
          "Answers grounded strictly in your price lists and documents (RAG)",
          "Lead qualification and structured client brief capture",
        ],
      },
      {
        badge: "OPERATIONS · INTEGRATIONS",
        title: "Process & CRM Automation",
        description:
          "Connecting web forms, inboxes, calendars, and databases into one reliable, low-friction operating engine.",
        bullets: [
          "Automatic inquiry summaries, lead tagging, and smart follow-ups",
          "Eliminate manual copy-pasting between spreadsheets and CRM",
        ],
      },
    ],
    calculator: {
      eyebrow: "INTERACTIVE ROI PREVIEW",
      title: "See how many hours your team can reclaim every week",
      subtitle:
        "Pick a workflow and adjust your weekly volume to estimate the time freed up by practical automation.",
      processes: [
        { id: "quotes", label: "Quotes & briefs", automationRatio: 0.72 },
        { id: "inquiries", label: "Client inquiries", automationRatio: 0.68 },
        { id: "crm", label: "CRM & reporting", automationRatio: 0.78 },
      ],
      weeklyInquiriesLabel: "Repetitive tasks or inquiries per week",
      minutesPerTaskLabel: "Average manual handling time per task",
      hoursSavedWeekLabel: "Hours reclaimed / week",
      hoursSavedYearLabel: "Hours reclaimed / year",
      workdaysSavedLabel: "Equivalent full workdays saved per year",
      ctaLabel: "Generate a brief for this workflow",
    },
  },
  process: {
    eyebrow: "HOW WE WORK",
    title: "Four straightforward steps from diagnosis to live results",
    subtitle:
      "No bloated six-month decks disconnected from reality. We work alongside your team and show working software early.",
    steps: [
      {
        step: "01",
        title: "Process Diagnosis",
        description:
          "We pinpoint exactly where your business loses the most time or qualified leads.",
      },
      {
        step: "02",
        title: "Prototype in Days",
        description:
          "Instead of endless slide decks, we quickly put a clickable working model in your hands.",
      },
      {
        step: "03",
        title: "Build & Live Testing",
        description:
          "We refine the application on real data and connect it cleanly with your existing tools.",
      },
      {
        step: "04",
        title: "Step-by-Step Growth",
        description:
          "We train your team and evolve the platform smoothly as your company scales.",
      },
    ],
  },
  advisorBanner: {
    eyebrow: "IGNITEA VIRTUAL ADVISOR",
    title: "Want a clear project roadmap and budget range in 3 minutes?",
    description:
      "Answer 4 focused steps in our Virtual Advisor to generate a structured offer brief ready to print as PDF, download as Markdown, or send straight to our team.",
    highlights: [
      "Indicative budget range and phased delivery timeline",
      "Recommended web application stack and practical AI modules",
      "One-click export to PDF or Markdown",
    ],
    cta: "Launch Virtual Advisor",
    badge: "FREE · NO SIGN-UP · 3 MIN",
  },
  portfolioSection: {
    eyebrow: "PORTFOLIO",
    title: "Selected deliveries for small and mid-sized businesses",
    subtitle:
      "Real web applications, high-converting sites, and applied AI assistants engineered for tangible outcomes.",
    viewAll: "View full portfolio",
    allCategory: "All",
    categories: {
      webApp: "Web Apps",
      website: "Websites",
      ai: "AI Automation",
    },
    readCaseStudy: "View case study",
    closeModal: "Close",
    challengeLabel: "Business Challenge",
    solutionLabel: "Ignitea Solution",
    resultsLabel: "Measured Impact",
    stackLabel: "Technology",
    clientLabel: "Client / Sector",
    timelineLabel: "Timeline",
    startSimilarCta: "Generate a brief for a similar project",
  },
  blogSection: {
    eyebrow: "BLOG & INSIGHTS",
    title: "Practical Web & AI playbooks — zero corporate jargon",
    subtitle:
      "Clear, actionable reads for SMB founders and managers on shipping useful web software and AI.",
    viewAll: "View all articles",
    allCategory: "All topics",
    searchPlaceholder: "Search articles...",
    readArticle: "Read article",
    backToBlog: "Back to blog",
    minRead: "min read",
    keyTakeaways: "Key Takeaways",
    shareLink: "Copy link",
    copiedLink: "Link copied",
    noResults: "No articles match your search.",
    relatedTitle: "Continue reading",
    authorRole: "Strategy & Engineering Team, Ignitea.pl",
  },
  advisor: {
    eyebrow: "VIRTUAL PROPOSAL ADVISOR",
    title: "Generate a structured project brief for your company",
    subtitle:
      "Walk through 4 quick steps. We will generate a crisp offer dossier with scope, AI recommendations, delivery phases, and indicative investment.",
    modeSmart: "Ignitea Strategy Engine (ready)",
    modeAi: "Gemini AI Enhancement (active)",
    modeAiHint:
      "Hybrid mode: scope and estimates run instantly out of the box; adding GEMINI_API_KEY in .env.local unlocks deeper narrative personalization via Gemini AI.",
    steps: {
      business: "1. Your Company",
      scope: "2. What We Build",
      aiAndGoals: "3. AI & Goals",
      logistics: "4. Timeline & Budget",
      brief: "Offer Brief",
    },
    fields: {
      companyName: "Company or brand name",
      companyPlaceholder: "e.g. NordBaltic Logistics Ltd.",
      contactName: "Full name",
      contactPlaceholder: "e.g. Alex Morgan",
      contactEmail: "Work email (optional for document)",
      emailPlaceholder: "alex@company.com",
      industry: "Industry",
      teamSize: "Team size",
      projectTypes: "What are you planning to build?",
      projectTypesHint: "Select one or multiple options.",
      aiFeatures: "Which AI automations should we include?",
      aiFeaturesHint: "Choose areas where your team spends too much manual time.",
      goals: "Main problem to solve or commercial goal",
      goalsPlaceholder:
        "e.g. Organize incoming web inquiries and automate initial client quotes and meeting scheduling...",
      timeline: "Preferred delivery timeline",
      budget: "Indicative budget",
      languagesCount: "Language versions",
      existingUrl: "Current website (optional)",
      existingUrlPlaceholder: "https://yourcompany.com",
    },
    options: {
      industries: [
        { id: "b2b-services", label: "B2B Services & Consulting" },
        { id: "ecommerce", label: "E-commerce & Retail" },
        { id: "manufacturing", label: "Manufacturing & Industry" },
        { id: "healthcare", label: "Healthcare & Clinics" },
        { id: "real-estate", label: "Real Estate & Architecture" },
        { id: "finance-legal", label: "Finance & Legal" },
        { id: "hospitality", label: "Hospitality & Travel" },
        { id: "other", label: "Other SMB Sector" },
      ],
      teamSizes: [
        { id: "solo", label: "1–5 people (micro)" },
        { id: "small", label: "6–25 people (small)" },
        { id: "medium", label: "26–100 people (mid-sized)" },
        { id: "growth", label: "100+ people (scaling)" },
      ],
      projectTypes: [
        {
          id: "corporate-site",
          label: "High-converting business website",
          desc: "Clean, fast site with CMS, SEO, and clear lead capture.",
        },
        {
          id: "web-app",
          label: "Interactive Web Application / Client Portal",
          desc: "Custom dashboard, quote calculator, authentication, and database.",
        },
        {
          id: "ecommerce-custom",
          label: "B2B Ordering Platform / Offer Configurator",
          desc: "Custom pricing tiers, instant quotes, and online checkout.",
        },
        {
          id: "ai-integration",
          label: "AI Assistant & Workflow Automation",
          desc: "24/7 inquiry handling, lead qualification, and grounded RAG.",
        },
        {
          id: "redesign-seo",
          label: "Website Rebuild & Conversion Optimization",
          desc: "Streamlining UX, load speed, and customer journeys.",
        },
      ],
      aiFeatures: [
        {
          id: "lead-advisor",
          label: "24/7 Virtual Advisor & Quote Calculator",
          desc: "Instant preliminary quotes, brief capture, and calendar booking.",
        },
        {
          id: "knowledge-rag",
          label: "Company Knowledge Assistant (RAG)",
          desc: "Accurate answers strictly from your PDFs, catalogs, and SOPs.",
        },
        {
          id: "crm-automation",
          label: "CRM, Email & Calendar Automation",
          desc: "Automatic summaries, lead scoring, and ready-to-send drafts.",
        },
        {
          id: "multilingual-ai",
          label: "Multilingual AI Support (PL / EN / DE / ES)",
          desc: "Real-time assistance for international clients.",
        },
        {
          id: "analytics-ai",
          label: "Plain-language AI Reports",
          desc: "Weekly sales and inquiry summaries without spreadsheet digging.",
        },
        {
          id: "none-yet",
          label: "No AI yet (focus on web app / site first)",
          desc: "Clean architecture ready for AI modules whenever you are.",
        },
      ],
      timelines: [
        { id: "urgent", label: "Fast-track (3–5 weeks)", hint: "Focused MVP, priority cadence" },
        { id: "standard", label: "Standard (6–10 weeks)", hint: "Balanced depth and speed" },
        { id: "flexible", label: "Phased (3+ months)", hint: "Step-by-step rollout" },
      ],
      budgets: [
        { id: "starter", label: "€3,000 – €6,000" },
        { id: "growth", label: "€6,000 – €14,000" },
        { id: "scale", label: "€14,000 – €28,000" },
        { id: "enterprise", label: "€28,000+" },
        { id: "unsure", label: "Recommend based on scope" },
      ],
      languagesCounts: [
        { id: "1", label: "1 language" },
        { id: "2", label: "2 languages (e.g. EN + DE)" },
        { id: "4", label: "3–4 languages (PL, EN, DE, ES)" },
      ],
    },
    actions: {
      next: "Continue",
      back: "Back",
      generate: "Generate Offer Brief",
      generating: "Generating brief...",
      regenerate: "Recalculate",
      enhanceWithAi: "Enhance with Gemini AI",
      copyMarkdown: "Copy Markdown",
      copied: "Copied!",
      downloadMd: "Download .md",
      printPdf: "Print / Save PDF",
      sendBrief: "Send brief to Ignitea",
      briefSent: "Brief sent to Ignitea — we will reply within 24 hours!",
      reset: "Start over",
    },
    briefDoc: {
      documentTitle: "Offer Brief & Implementation Plan",
      preparedFor: "Prepared for",
      preparedBy: "Prepared by",
      referenceId: "Reference ID",
      dateLabel: "Date generated",
      engineLabel: "Analysis mode",
      executiveSummary: "Executive Summary & Recommendation",
      recommendedArchitecture: "Recommended Technology Stack",
      scopeAndDeliverables: "Scope & Core Deliverables",
      aiCapabilities: "AI Modules & Automation",
      timelineRoadmap: "Proposed Delivery Roadmap",
      investmentEstimate: "Indicative Investment Range",
      investmentNote:
        "This estimate helps you plan budget early. We deliver a fixed-price proposal following a complimentary 30-minute discovery call.",
      kpisAndSuccess: "Expected Business Outcomes",
      nextSteps: "Recommended Next Steps",
      emptyStateTitle: "Your offer brief will appear here",
      emptyStateBody:
        "Complete the 4 quick steps on the left to generate a structured dossier ready to save as PDF or send to the Ignitea team.",
      validationRequired: "Please select at least one project track to generate your brief.",
    },
  },
  contact: {
    eyebrow: "CONTACT",
    title: "Ready to put practical technology to work in your business?",
    subtitle:
      "Tell us briefly what drains your team’s time or what web tool you want to build. We reply clearly—no pushy sales scripts.",
    nameLabel: "First name",
    namePlaceholder: "e.g. Alex",
    companyLabel: "Company / Industry",
    companyPlaceholder: "e.g. Accounting firm / Furniture manufacturing",
    contactChannelLabel: "Email or phone",
    contactChannelPlaceholder: "e.g. alex@company.com or +48 600 000 000",
    messageLabel: "Short description of the problem to solve",
    messagePlaceholder:
      "Share 2–3 sentences about what you would like to streamline, automate, or build...",
    submit: "Book a free consultation",
    successTitle: "Message sent",
    successBody:
      "Thank you for reaching out to Ignitea. We will review your note and get back to you with consultation times within 24 business hours.",
    directLabel: "Direct contact",
    locationValue: "Poland · Remote across Europe (PL · EN · DE · ES)",
    responseTime: "Replies within 1 business day · Zero obligation",
    errors: {
      nameRequired: "Please enter your name.",
      companyRequired: "Please enter your company or industry.",
      contactRequired: "Please enter an email address or phone number.",
      contactInvalid: "Please enter a valid email or phone number (at least 7 digits).",
      messageRequired: "Please describe your goal briefly (at least 10 characters).",
    },
  },
  footer: {
    tagline: "We ignite AI. We build applications that work for people.",
    navigationTitle: "On this page",
    pagesTitle: "Resources",
    contactTitle: "Contact",
    rights: "All rights reserved.",
    privacy: "Privacy Policy",
    languagesLabel: "Language",
  },
  privacy: {
    title: "Privacy Policy — Ignitea.pl",
    updated: "Last updated: December 2026",
    intro:
      "We respect your time and privacy. Below is a clear, plain-language summary of how we handle details shared via our contact form and Virtual Advisor on Ignitea.pl.",
    sections: [
      {
        heading: "1. Data Controller",
        body: "The controller of personal data submitted through Ignitea.pl is Ignitea (kontakt@ignitea.pl).",
      },
      {
        heading: "2. Purpose of Processing",
        body: "Information provided in the contact form (name, company/industry, email or phone, inquiry details) is used solely to respond to your message, prepare a preliminary quote, or schedule a consultation.",
      },
      {
        heading: "3. Virtual Advisor & Your Rights",
        body: "Inputs entered into the Virtual Advisor are used exclusively to generate your offer brief. You may request access, correction, or deletion of your data at any time by writing to kontakt@ignitea.pl.",
      },
    ],
  },
};
