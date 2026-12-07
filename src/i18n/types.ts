import type { ProjectCategory, ProjectRelease } from "@/data/projects";

export type Locale = "en" | "pt" | "es";

export const SUPPORTED_LOCALES: Locale[] = ["en", "pt", "es"];

export const LOCALE_LABELS: Record<Locale, { code: string; name: string }> = {
  en: { code: "EN", name: "English" },
  pt: { code: "PT", name: "Português" },
  es: { code: "ES", name: "Español" },
};

export interface Dictionary {
  common: {
    opensInNewTab: string;
    copy: string;
    copied: string;
    newTag: string;
    latestTag: string;
  };
  header: {
    roleSubtitle: string;
    homeAria: string;
    nav: {
      home: string;
      projects: string;
      about: string;
      contact: string;
    };
    openCommandPalette: string;
    indexLabel: string;
    openMenu: string;
    closeMenu: string;
    drawerLocation: string;
    clockAria: string;
    clockPrefix: string;
    languageGroupAria: string;
    switchLanguageAria: Record<Locale, string>;
  };
  footer: {
    tagline: string;
    coords: string;
    directoryTitle: string;
    directory: {
      home: string;
      archive: string;
      latestPrefix: string;
      about: string;
      contact: string;
    };
    dispatchesTitle: string;
    copyright: string;
    statusLine: string;
  };
  commandPalette: {
    dialogAria: string;
    searchPlaceholder: string;
    searchAria: string;
    closeAria: string;
    emptyStatePrefix: string;
    footerHint: string;
    footerBrand: string;
    groups: {
      releases: string;
      navigation: string;
      dispatches: string;
      archive: string;
      language: string;
    };
    navItems: {
      home: string;
      projects: string;
      about: string;
      contact: string;
    };
    actions: {
      copyEmail: string;
      emailCopiedPrefix: string;
      openGithub: string;
      openLinkedin: string;
    };
  };
  hero: {
    newRelease: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    subtitlePrefix: string;
    subtitleHighlight: string;
    subtitleSuffix: string;
    inspectLatest: string;
    softwareArchive: string;
    quickJump: string;
    asideAria: string;
    aside: {
      baseLabel: string;
      baseVal: string;
      authLabel: string;
      authVal: string;
      disciplinesLabel: string;
      disciplinesVal: string;
    };
    ledger: {
      cell1Key: string;
      cell1Val: string;
      cell1Sub: string;
      cell2Key: string;
      cell2Val: string;
      cell2Sub: string;
      cell3Key: string;
      cell3ValSuffix: string;
      cell3Sub: string;
      cell4Key: string;
      cell4Val: string;
      cell4Sub: string;
    };
  };
  releaseShowcase: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    headingEnd: string;
    switcherAria: string;
    releasePrefix: string;
    codenamePrefix: string;
    openDossier: string;
    sourceRepo: string;
    tabsAria: string;
    tabs: {
      architecture: string;
      code: string;
      notes: string;
    };
    pipelineHint: string;
    changelogHeader: string;
    copySnippetAria: string;
    statusLabels: Record<ProjectRelease["status"], string>;
  };
  architectureBlueprint: {
    tablistAria: string;
    stagePrefix: string;
  };
  bento: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    headingEnd: string;
    cards: {
      c1Tag: string;
      c1Title: string;
      c1Desc: string;
      c1DiagramTitle: string;
      c1DiagramAria: string;
      c1Steps: [string, string, string, string];
      c2Tag: string;
      c2Title: string;
      c2Desc: string;
      c2M1: string;
      c2M2: string;
      c3Tag: string;
      c3Title: string;
      c3Desc: string;
      c4Tag: string;
      c4Title: string;
      c4Desc: string;
      c4DiagramTitle: string;
      c4Steps: [string, string, string, string];
    };
  };
  featuredWork: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    headingEnd: string;
    completeArchive: string;
  };
  homeCta: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    headingEnd: string;
    description: string;
    scheduleChat: string;
    emailCopied: string;
    metaLine: string;
  };
  projectsPage: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    headingEnd: string;
    lead: string;
    latestReleaseBanner: string;
    inspectRelease: string;
    filterGroupAria: string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearchAria: string;
    viewLayoutAria: string;
    gridViewAria: string;
    ledgerViewAria: string;
    emptyText: string;
    resetFilters: string;
    showingWord: string;
    inCategoryWord: string;
    projectSingular: string;
    projectPlural: string;
    categories: Record<"All" | ProjectCategory, string>;
  };
  dossier: {
    backToArchive: string;
    codenamePrefix: string;
    viewOnGithub: string;
    overviewEyebrow: string;
    architectureEyebrow: string;
    runtimeEyebrow: string;
    highlightsEyebrow: string;
    sidebarAria: string;
    classificationLabel: string;
    releaseBuildLabel: string;
    techStackLabel: string;
    sourceRepoLabel: string;
    navAria: string;
    previousSystem: string;
    nextSystem: string;
  };
  aboutPage: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    headingEnd: string;
    bio1: string;
    bio2: string;
    bio3: string;
    factsAria: string;
    facts: {
      locationLabel: string;
      locationVal: string;
      authLabel: string;
      authVal: string;
      stackLabel: string;
      stackVal: string;
      langLabel: string;
      langVal: string;
    };
    careerEyebrow: string;
    careerStart: string;
    careerAccent: string;
    careerEnd: string;
    recentRoleBadge: string;
    eduEyebrow: string;
    eduStart: string;
    eduAccent: string;
    eduEnd: string;
    skillsEyebrow: string;
    skillsStart: string;
    skillsAccent: string;
    skillsEnd: string;
    spokenLanguagesTitle: string;
  };
  contactPage: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    headingEnd: string;
    lead: string;
    primaryEmail: string;
    compose: string;
    specs: {
      locationLabel: string;
      locationVal: string;
      legalLabel: string;
      legalVal: string;
      languagesLabel: string;
      languagesVal: string;
      responseLabel: string;
      responseVal: string;
    };
  };
  notFound: {
    routeNotFound: string;
    headingStart: string;
    headingAccent: string;
    headingEnd: string;
    description: string;
    returnHome: string;
    browseArchive: string;
  };
}
