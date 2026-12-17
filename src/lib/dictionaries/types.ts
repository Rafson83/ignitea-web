export interface Dictionary {
  meta: {
    title: string;
    description: string;
    portfolioTitle: string;
    blogTitle: string;
    advisorTitle: string;
    privacyTitle: string;
  };
  nav: {
    idea: string;
    offer: string;
    process: string;
    portfolio: string;
    blog: string;
    advisor: string;
    contact: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow: string;
    titlePart1: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    advisorQuickLink: string;
    flow: {
      panelTitle: string;
      liveBadge: string;
      replayButton: string;
      scenarios: Array<{
        id: string;
        tabLabel: string;
        step1Title: string;
        step1Meta: string;
        step1Text: string;
        step2Title: string;
        step2Meta: string;
        step2Tags: string[];
        step3Title: string;
        step3Meta: string;
        step3Result: string;
        step3Slot: string;
      }>;
    };
  };
  idea: {
    eyebrow: string;
    title: string;
    story: string;
    values: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  offer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: Array<{
      badge: string;
      title: string;
      description: string;
      bullets: string[];
      featured?: boolean;
    }>;
    calculator: {
      eyebrow: string;
      title: string;
      subtitle: string;
      processes: Array<{
        id: string;
        label: string;
        automationRatio: number;
      }>;
      weeklyInquiriesLabel: string;
      minutesPerTaskLabel: string;
      hoursSavedWeekLabel: string;
      hoursSavedYearLabel: string;
      workdaysSavedLabel: string;
      ctaLabel: string;
    };
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Array<{
      step: string;
      title: string;
      description: string;
    }>;
  };
  advisorBanner: {
    eyebrow: string;
    title: string;
    description: string;
    highlights: string[];
    cta: string;
    badge: string;
  };
  portfolioSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    allCategory: string;
    categories: {
      webApp: string;
      website: string;
      ai: string;
    };
    readCaseStudy: string;
    closeModal: string;
    challengeLabel: string;
    solutionLabel: string;
    resultsLabel: string;
    stackLabel: string;
    clientLabel: string;
    timelineLabel: string;
    startSimilarCta: string;
  };
  blogSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    viewAll: string;
    allCategory: string;
    searchPlaceholder: string;
    readArticle: string;
    backToBlog: string;
    minRead: string;
    keyTakeaways: string;
    shareLink: string;
    copiedLink: string;
    noResults: string;
    relatedTitle: string;
    authorRole: string;
  };
  advisor: {
    eyebrow: string;
    title: string;
    subtitle: string;
    modeSmart: string;
    modeAi: string;
    modeAiHint: string;
    steps: {
      business: string;
      scope: string;
      aiAndGoals: string;
      logistics: string;
      brief: string;
    };
    fields: {
      companyName: string;
      companyPlaceholder: string;
      contactName: string;
      contactPlaceholder: string;
      contactEmail: string;
      emailPlaceholder: string;
      industry: string;
      teamSize: string;
      projectTypes: string;
      projectTypesHint: string;
      aiFeatures: string;
      aiFeaturesHint: string;
      goals: string;
      goalsPlaceholder: string;
      timeline: string;
      budget: string;
      languagesCount: string;
      existingUrl: string;
      existingUrlPlaceholder: string;
    };
    options: {
      industries: Array<{ id: string; label: string }>;
      teamSizes: Array<{ id: string; label: string }>;
      projectTypes: Array<{ id: string; label: string; desc: string }>;
      aiFeatures: Array<{ id: string; label: string; desc: string }>;
      timelines: Array<{ id: string; label: string; hint: string }>;
      budgets: Array<{ id: string; label: string }>;
      languagesCounts: Array<{ id: string; label: string }>;
    };
    actions: {
      next: string;
      back: string;
      generate: string;
      generating: string;
      regenerate: string;
      enhanceWithAi: string;
      copyMarkdown: string;
      copied: string;
      downloadMd: string;
      printPdf: string;
      sendBrief: string;
      briefSent: string;
      reset: string;
    };
    briefDoc: {
      documentTitle: string;
      preparedFor: string;
      preparedBy: string;
      referenceId: string;
      dateLabel: string;
      engineLabel: string;
      executiveSummary: string;
      recommendedArchitecture: string;
      scopeAndDeliverables: string;
      aiCapabilities: string;
      timelineRoadmap: string;
      investmentEstimate: string;
      investmentNote: string;
      kpisAndSuccess: string;
      nextSteps: string;
      emptyStateTitle: string;
      emptyStateBody: string;
      validationRequired: string;
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    contactChannelLabel: string;
    contactChannelPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    successTitle: string;
    successBody: string;
    directLabel: string;
    locationValue: string;
    responseTime: string;
    errors: {
      nameRequired: string;
      companyRequired: string;
      contactRequired: string;
      contactInvalid: string;
      messageRequired: string;
    };
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    pagesTitle: string;
    contactTitle: string;
    rights: string;
    privacy: string;
    languagesLabel: string;
  };
  privacy: {
    title: string;
    updated: string;
    intro: string;
    sections: Array<{ heading: string; body: string }>;
  };
}
