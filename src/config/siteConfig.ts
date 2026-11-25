/**
 * Central editable configuration for copy, dark cinema palette, scene labels,
 * mockup showcase data, and animated results metrics.
 */

export interface ChapterConfig {
  id: string;
  navLabel: string;
  sceneLabel: string;
  headline: string;
  /** Target scroll progress (0..1) inside the full-screen pinned timeline */
  timelineProgress: number;
}

export interface ResultStat {
  id: string;
  prefix?: string;
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  detail: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'PM Web Solutions',
    fullName: 'PM Web Solutions',
  },

  colors: {
    background: '#06070A',
    surface: '#111318',
    primary: '#2575FF',
    accent: '#10D9A0',
    ink: '#F8FAFC',
    muted: '#94A3B8',
  },

  chapters: [
    {
      id: 'desk',
      navLabel: 'Plan',
      sceneLabel: 'SCENE 00 · THE PLAN',
      headline: 'Planned.',
      timelineProgress: 0.0,
    },
    {
      id: 'web',
      navLabel: 'Web',
      sceneLabel: 'SCENE 01 · WEBSITE STUDIO',
      headline: 'Designed.',
      timelineProgress: 0.275,
    },
    {
      id: 'app',
      navLabel: 'App',
      sceneLabel: 'SCENE 02 · MOBILE RIG',
      headline: 'Mobile.',
      timelineProgress: 0.42,
    },
    {
      id: 'software',
      navLabel: 'Software',
      sceneLabel: 'SCENE 03 · COMMAND ENGINE',
      headline: 'Powered.',
      timelineProgress: 0.56,
    },
    {
      id: 'ai',
      navLabel: 'AI',
      sceneLabel: 'SCENE 04 · NEURAL OPS',
      headline: 'Intelligent.',
      timelineProgress: 0.695,
    },
    {
      id: 'marketing',
      navLabel: 'Launch',
      sceneLabel: 'SCENE 05 · GROWTH & A/B DATA',
      headline: 'Tested.',
      timelineProgress: 0.835,
    },
    {
      id: 'results',
      navLabel: 'Results',
      sceneLabel: 'SCENE 06 · THE RESULTS',
      headline: 'Results.',
      timelineProgress: 0.985,
    },
  ] as ChapterConfig[],

  /** Fictional client brand story followed continuously from desk to results */
  showcaseBrand: {
    name: 'Onda',
    domain: 'onda.store',
    tagline: 'Precision brew tools for calmer mornings.',
    lighthouseScore: 98,
    loadTime: '1.2s',
    products: [
      {
        id: 'kettle',
        name: 'Stagg Matte Kettle',
        category: 'Pour-Over',
        price: 145,
        stockPct: 84,
        sku: 'OND-KT-01',
      },
      {
        id: 'dripper',
        name: 'Fluted Ceramic Dripper',
        category: 'Stoneware',
        price: 58,
        stockPct: 62,
        sku: 'OND-DR-04',
      },
      {
        id: 'cups',
        name: 'Espresso Tasting Pair',
        category: 'Glassware',
        price: 92,
        stockPct: 91,
        sku: 'OND-EP-09',
      },
    ],
    orders: [
      { id: '#4821', customer: 'Maya Lin', item: 'Stagg Matte Kettle', amount: '$145', status: 'Paid' },
      { id: '#4820', customer: 'Liam Okafor', item: 'Fluted Ceramic Dripper', amount: '$58', status: 'Shipped' },
      { id: '#4819', customer: 'Sofia Patel', item: 'Espresso Tasting Pair', amount: '$92', status: 'Packing' },
    ],
    revenueBars: [
      { day: 'Mon', pct: 44, value: '$6.2k' },
      { day: 'Tue', pct: 56, value: '$7.9k' },
      { day: 'Wed', pct: 51, value: '$7.1k' },
      { day: 'Thu', pct: 72, value: '$10.4k' },
      { day: 'Fri', pct: 84, value: '$12.1k' },
      { day: 'Sat', pct: 95, value: '$14.8k' },
      { day: 'Sun', pct: 89, value: '$13.6k' },
    ],
    aiChat: {
      customerName: 'Maya Lin',
      question: 'Can I switch my Friday roast order to decaf before it ships?',
      reply:
        'Done — Order #4821 updated to Decaf Single Origin. No extra charge, arriving Thursday.',
      meta: 'Resolved in 1.4s · Order API synced',
    },
    aiFlowSteps: [
      { id: 'lead', title: 'Lead comes in', sub: 'Web + IG form' },
      { id: 'qualify', title: 'AI qualifies', sub: 'Intent score 94%' },
      { id: 'crm', title: 'CRM updated', sub: 'Deal created' },
      { id: 'followup', title: 'Follow-up sent', sub: 'Personalised note' },
    ],
    aiCapabilities: [
      { id: 'chatbot', title: 'Chatbot', detail: '24/7 order & product support' },
      { id: 'automation', title: 'Automation', detail: 'Zero-touch lead routing' },
      { id: 'predictions', title: 'Predictions', detail: 'Demand & restock alerts' },
      { id: 'recommendations', title: 'Personalised picks', detail: '+28% average cart lift' },
    ],
    marketing: {
      searchQuery: 'best minimalist pour-over coffee gear',
      searchTitle: 'Onda — Precision Pour-Over Kettles & Stoneware',
      searchUrl: 'onda.store › collections › brew',
      searchSnippet: 'Engineered for temperature accuracy. Free 2-day shipping.',
      adTests: [
        {
          id: 'ad-a',
          label: 'AD A',
          hook: 'This kettle upgrades your morning coffee.',
          ctr: '1.2%',
          barPct: 32,
          status: 'Paused' as const,
        },
        {
          id: 'ad-b',
          label: 'AD B',
          hook: '1 precision kettle. 4 barista recipes.',
          ctr: '3.8%',
          barPct: 86,
          status: 'Scaling' as const,
        },
        {
          id: 'ad-c',
          label: 'AD C',
          hook: 'Up to 30% off pour-over starter kits.',
          ctr: '0.9%',
          barPct: 24,
          status: 'Paused' as const,
        },
      ],
      whatsappText: 'VIP early access to the Matte Kettle drop is live for 24h.',
      emailSubject: 'Meet the new Ceramic Series',
      emailStat: '46.2% Open · 9.1% Click',
      leadsStart: 120,
      leadsEnd: 2840,
    },
  },

  /** Editable count-up stats for Scene 06 (Results) */
  resultsStats: [
    {
      id: 'traffic',
      value: 3,
      decimals: 0,
      suffix: '×',
      label: 'Higher Traffic',
      detail: 'SEO + paid social',
    },
    {
      id: 'leads',
      value: 2.5,
      decimals: 1,
      suffix: '×',
      label: 'Qualified Leads',
      detail: 'Web, app & funnels',
    },
    {
      id: 'manual',
      value: 60,
      decimals: 0,
      suffix: '%',
      label: 'Less Manual Work',
      detail: 'AI + automated ops',
    },
    {
      id: 'launch',
      value: 48,
      decimals: 0,
      suffix: 'hr',
      label: 'Prototype Live',
      detail: 'Concept to launch',
    },
  ] as ResultStat[],
} as const;
