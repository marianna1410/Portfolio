import type { ImageMetadata } from 'astro';

// Hero
import heroImage from '../../assets/projects/cases/beauty-store/hero.png';
// Approach
import approachImage from '../../assets/projects/cases/beauty-store/approach-stages.png';
// Competitors
import competitorsBoard from '../../assets/projects/cases/beauty-store/competitors-board.png';

/**
 * Beauty Store case data.
 *
 * This case diverges structurally from Lucida/Vaia (two data tables, a
 * before/after image format with numbered annotation circles baked into the
 * exported PNGs, a Mobile showcase), so it has its own typed shape and its
 * own page (src/pages/cases/beauty-store.astro) instead of the shared
 * [slug].astro route. Copy is verbatim from Figma / case-context.md.
 *
 * Built incrementally — sections are added as they are implemented.
 */

export interface BeautyHighlight {
  /** Optional italic quote; the "Why" blocks use body only. */
  quote?: string;
  body: string;
}

export interface BeautyHero {
  tags: string[];
  title: string;
  image: ImageMetadata;
  imageAlt: string;
}

export interface BeautyOverview {
  paragraphs: string[];
  role: string[];
  methods: string;
  highlight: BeautyHighlight;
}

/** One numbered stage in the Approach list — a bold lead word + body text. */
export interface BeautyApproachStage {
  /** The bold lead word(s), e.g. "Desk research." */
  lead: string;
  /** The rest of the sentence (rendered in muted grey). */
  body: string;
}

export interface BeautyApproach {
  heading: string;
  stages: BeautyApproachStage[];
  image: ImageMetadata;
  imageAlt: string;
}

/** Old-site verdict for an audit guideline. */
export type AuditStatus = 'pass' | 'fail';

/** The Source cell: a Baymard article link, or a plain "My finding" label. */
export interface AuditSource {
  label: string; // "Baymard · Search Bar UI" or "My finding"
  url?: string; // present only for Baymard sources
}

export interface AuditRow {
  guideline: string;
  status: AuditStatus;
  source: AuditSource;
}

/** One of the six search-session stages the guidelines are grouped under. */
export interface AuditGroup {
  stage: string; // "Search field"
  rows: AuditRow[];
}

export interface BeautyAudit {
  heading: string; // section headline
  intro: string;
  coreHeading: string; // "Core problems found"
  coreProblems: string[]; // numbered list
  tableTitle: string; // the table's visible <caption>
  tableCount: string; // chip beside the title ("20")
  columns: { guideline: string; status: string; source: string };
  groups: AuditGroup[];
}

/** One store's result in the Competitors rating table. */
export interface CompetitorRow {
  store: string;
  /** Sub-label under the name: "Large retailer" / "Direct competitor" / … */
  group: string;
  /** Guidelines fully met (0–total). */
  done: number;
  /** Guidelines partly met (0 = none → no "+N partly" line). */
  partly: number;
  /** 'old' tints the old site's row (red track + red score). */
  variant?: 'default' | 'old';
}

export interface BeautyCompetitors {
  heading: string;
  intro: string;
  /** Baked board visual (dots + the two misspelled-query lens cards). */
  boardImage: ImageMetadata;
  boardAlt: string;
  /** Figure caption: a bold lead ("Behind the scenes:") + the rest in muted grey. */
  boardCaption: { lead: string; body: string };
  table: {
    title: string; // "Competitors vs. Baymard guidelines"
    count: string; // chip beside the title ("17")
    total: number; // guideline count — the bar/score denominator
    columns: { store: string; bar: string; score: string };
    rows: CompetitorRow[];
    legend: { done: string; partly: string; notDone: string };
  };
  takeaways: { heading: string; items: string[] };
}

export interface BeautyStoreCase {
  slug: 'beauty-store';
  title: string;
  description: string;
  hero: BeautyHero;
  overview: BeautyOverview;
  approach: BeautyApproach;
  audit: BeautyAudit;
  competitors: BeautyCompetitors;
}

const beautyStore: BeautyStoreCase = {
  slug: 'beauty-store',
  title: 'Redesigning search for a professional beauty store · Marianna Delihioz',
  description:
    'Case study: redesigning product search for a professional beauty store — a prominent field, helpful autocomplete, typo- and language-tolerant results, and a no-results page that keeps users moving.',

  hero: {
    tags: ['Website', 'Beauty Store', 'Shipped'],
    title:
      'Redesigning search for a professional beauty store so users find products on the first try',
    image: heroImage,
    imageAlt:
      'Redesigned beauty-store search: a prominent search field with live autocomplete suggestions and product results, on a cream patterned background.',
  },

  overview: {
    paragraphs: [
      'The client is an online shop of professional supplies for beauty specialists. The catalog is large: 10,000+ products from 200+ brands, so search is one of the main ways to reach a product. In the old version, usability gaps made it harder for users to find the products they were looking for.',
      'As part of a wider store redesign, my task was to rethink product search so users find what they need faster and never hit a dead end.',
    ],
    role: ['UX/UI Designer', 'Team: Me and my Team Lead'],
    methods:
      'Heuristic audit against Baymard guidelines · Competitor analysis · User flows · Wireframes · UI in the design system · Developer handoff',
    highlight: {
      body: 'Also on this project (not in this case) I owned: the all-brands page, input into the visual style update and the UI kit, mobile adaptations of other pages.',
    },
  },

  approach: {
    heading: 'From research to handoff',
    stages: [
      {
        lead: 'Desk research.',
        body: ' To see how search should work in modern e-commerce, I collected search best practices from Baymard Institute. Baymard runs large-scale usability tests of online stores, and its guidelines cover everything from the search field to the no-results page, on desktop and mobile.',
      },
      {
        lead: 'Audit.',
        body: ' I checked the old search against these best practices and usability principles to find its gaps and weak spots.',
      },
      {
        lead: 'Competitor analysis.',
        body: ' I ran the same checks on three direct competitors, professional beauty stores, and on three large retailers used as benchmarks: EVA, Notino and MAKEUP.',
      },
      {
        lead: 'Solutions.',
        body: ' I designed flows, wireframes and UI in the design system for desktop and mobile, covering every search state and edge case.',
      },
      {
        lead: 'Handoff.',
        body: ' I prepared detailed annotations for developers: every state, the search logic and interaction patterns.',
      },
    ],
    image: approachImage,
    imageAlt:
      'The five stages of the project laid out as cards: desk research, audit, competitor analysis, solutions and developer handoff.',
  },

  audit: {
    heading: 'Where the old search let users down',
    intro:
      'I grouped the 17 Baymard guidelines from my desk research into six stages of a search session (search field, first interaction, typing and autocomplete, query handling, results page, no-results page) and checked each on the old site. The old search failed 15 of the 17 guidelines, plus 3 issues I found on my own.',
    coreHeading: 'Core problems found',
    coreProblems: [
      'A small typo or a query in another language returned zero results, even when the product was in stock.',
      'Autocomplete was weak: it jumped straight to product cards and highlighted the letters the user had already typed.',
      'The results page showed neither the query nor the number of results, and the query vanished from the field.',
      'The no-results page was a dead end with a single "Go to catalog" button.',
      'Basics were weak or missing: a generic "Search" placeholder, no search button and no clear button.',
      "On mobile, search was hidden behind an icon, and suggestions didn't fit on the screen.",
    ],
    tableTitle: 'Old search: Baymard guidelines and my findings',
    tableCount: '20',
    columns: { guideline: 'Guideline', status: 'Old site', source: 'Source' },
    groups: [
      {
        stage: 'Search field',
        rows: [
          {
            guideline:
              'The placeholder hints at what to search for, e.g. "name, brand or product code"',
            status: 'fail',
            source: { label: 'Baymard · Search Bar UI', url: 'https://baymard.com/blog/search-bar-ui' },
          },
          {
            guideline: 'A search button sits next to the field',
            status: 'fail',
            source: { label: 'Baymard · Search Bar UI', url: 'https://baymard.com/blog/search-bar-ui' },
          },
          {
            guideline: 'A clear "×" button appears once there\'s text',
            status: 'fail',
            source: { label: 'Baymard · Search Bar UI', url: 'https://baymard.com/blog/search-bar-ui' },
          },
          {
            guideline:
              'Mobile: in a large store, search stays prominent as a key way to find products',
            status: 'fail',
            source: { label: 'Baymard · Search Bar UI', url: 'https://baymard.com/blog/search-bar-ui' },
          },
          {
            guideline: 'Mobile: a submit button, and the keyboard key reads "Search"',
            status: 'fail',
            source: {
              label: 'Baymard · Mobile Submit Button',
              url: 'https://baymard.com/blog/mobile-search-submit-button',
            },
          },
        ],
      },
      {
        stage: 'First interaction',
        rows: [
          {
            guideline: 'The empty field shows recent or popular searches',
            status: 'fail',
            source: { label: 'My finding' },
          },
        ],
      },
      {
        stage: 'Typing and autocomplete',
        rows: [
          {
            guideline: 'Suggestions include text queries, not only product cards',
            status: 'fail',
            source: {
              label: 'Baymard · Autocomplete Design',
              url: 'https://baymard.com/blog/autocomplete-design',
            },
          },
          {
            guideline: 'Suggestions highlight the completed part, not what the user typed',
            status: 'fail',
            source: {
              label: 'Baymard · Autocomplete Design',
              url: 'https://baymard.com/blog/autocomplete-design',
            },
          },
          {
            guideline: 'A misspelled query still gets relevant suggestions',
            status: 'fail',
            source: {
              label: 'Baymard · Misspelled Queries',
              url: 'https://baymard.com/research-articles/offer-autocomplete-suggestions-for-misspellings',
            },
          },
          {
            guideline: 'Mobile: 4–8 suggestions fit above the keyboard',
            status: 'fail',
            source: {
              label: 'Baymard · Autocomplete Design',
              url: 'https://baymard.com/blog/autocomplete-design',
            },
          },
        ],
      },
      {
        stage: 'Query handling',
        rows: [
          {
            guideline: 'A typo in an exact product name still finds the product',
            status: 'fail',
            source: {
              label: 'Baymard · Search Query Types',
              url: 'https://baymard.com/blog/ecommerce-search-query-types',
            },
          },
          {
            guideline: 'Brand + product queries return matching products',
            status: 'pass',
            source: {
              label: 'Baymard · Search Query Types',
              url: 'https://baymard.com/blog/ecommerce-search-query-types',
            },
          },
          {
            guideline: 'Product + feature queries (e.g. color) return matching products',
            status: 'pass',
            source: {
              label: 'Baymard · Search Query Types',
              url: 'https://baymard.com/blog/ecommerce-search-query-types',
            },
          },
          {
            guideline: 'A query in another language finds products',
            status: 'fail',
            source: { label: 'My finding' },
          },
        ],
      },
      {
        stage: 'Results page',
        rows: [
          {
            guideline: 'The query stays in the field after searching',
            status: 'fail',
            source: {
              label: 'Baymard · Persist Search Queries',
              url: 'https://baymard.com/blog/persist-search-queries',
            },
          },
          {
            guideline: 'The heading or breadcrumbs show the query',
            status: 'fail',
            source: {
              label: 'Baymard · Persist Search Queries',
              url: 'https://baymard.com/blog/persist-search-queries',
            },
          },
          {
            guideline: 'The number of results is shown',
            status: 'fail',
            source: { label: 'My finding' },
          },
        ],
      },
      {
        stage: 'No-results page',
        rows: [
          {
            guideline: 'The page suggests related categories',
            status: 'fail',
            source: {
              label: 'Baymard · No Results Pages',
              url: 'https://baymard.com/research-articles/no-results-page',
            },
          },
          {
            guideline: 'The page suggests alternative queries',
            status: 'fail',
            source: {
              label: 'Baymard · No Results Pages',
              url: 'https://baymard.com/research-articles/no-results-page',
            },
          },
          {
            guideline: 'The page shows popular products or categories',
            status: 'fail',
            source: {
              label: 'Baymard · No Results Pages',
              url: 'https://baymard.com/research-articles/no-results-page',
            },
          },
        ],
      },
    ],
  },
  competitors: {
    heading: 'How other stores handle search',
    intro:
      "I analyzed six other stores to see what customers in this niche already expect: three direct competitors selling professional beauty supplies and three large beauty retailers with mature search (EVA, Notino and MAKEUP). I checked each against the same 17 Baymard guidelines as the old site and noted extra features that the guidelines don't cover but that clearly help.",
    boardImage: competitorsBoard,
    boardAlt:
      'A board comparing search across stores: a large retailer (EVA) and an anonymized direct competitor, each shown handling a misspelled query, with a reaction marker.',
    boardCaption: {
      lead: 'Behind the scenes:',
      body: ' I searched each store the way customers do: by brand, by product type, by brand and product ("Elan brush"), by product and feature ("pink lipstick"), with typos, in the other language and with queries that return nothing.',
    },
    table: {
      title: 'Competitors vs. Baymard guidelines',
      count: '17',
      total: 17,
      columns: { store: 'Store', bar: 'Guidelines met', score: 'Score' },
      rows: [
        { store: 'EVA', group: 'Large retailer', done: 13, partly: 0 },
        { store: 'Notino', group: 'Large retailer', done: 12, partly: 2 },
        { store: 'MAKEUP', group: 'Large retailer', done: 5, partly: 5 },
        { store: 'Competitor A', group: 'Direct competitor', done: 7, partly: 1 },
        { store: 'Competitor B', group: 'Direct competitor', done: 6, partly: 1 },
        { store: 'Competitor C', group: 'Direct competitor', done: 7, partly: 0 },
        { store: 'Old site', group: 'Before the redesign', done: 2, partly: 0, variant: 'old' },
      ],
      legend: { done: 'Done', partly: 'Partly', notDone: 'Not done' },
    },
    takeaways: {
      heading: 'Takeaways',
      items: [
        "The 2 strongest stores, EVA and Notino, met 13 and 12 of 17 guidelines, so these guidelines aren't just theory: mature stores already build on them.",
        '5 of 6 competitors forgave a typo in a query, so customers already expect search to forgive mistakes.',
        "5 of 6 competitors found products when the query was typed in russian instead of Ukrainian, while the old search returned nothing. Baymard doesn't cover this, but in a bilingual market it's a basic expectation, so I added it to the audit as my own finding.",
        'All 3 large retailers suggested text queries as users typed, but none of the direct competitors did.',
        'Of all 6 competitors, only Notino offered categories and bestsellers on its no-results page.',
      ],
    },
  },
};

export default beautyStore;
