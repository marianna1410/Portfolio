import type { ImageMetadata } from 'astro';

// Hero
import heroImage from '../../assets/projects/cases/beauty-store/hero.png';
// Approach
import approachImage from '../../assets/projects/cases/beauty-store/approach-stages.png';
// Competitors
import competitorsBoard from '../../assets/projects/cases/beauty-store/competitors-board.png';
// Problems & Solutions — board visuals (before/after, numbered markers baked in)
import fieldBefore from '../../assets/projects/cases/beauty-store/problems/field-before.png';
import fieldAfter from '../../assets/projects/cases/beauty-store/problems/field-after.png';
import suggestionsBeforeTap from '../../assets/projects/cases/beauty-store/problems/suggestions-before-tap.png';
import suggestionsBeforeTyped from '../../assets/projects/cases/beauty-store/problems/suggestions-before-typed.png';
import suggestionsAfterTap from '../../assets/projects/cases/beauty-store/problems/suggestions-after-tap.png';
import suggestionsAfterTyped from '../../assets/projects/cases/beauty-store/problems/suggestions-after-typed.png';
import typosBefore from '../../assets/projects/cases/beauty-store/problems/typos-before.png';
import typosAfter from '../../assets/projects/cases/beauty-store/problems/typos-after.png';
import resultsBefore from '../../assets/projects/cases/beauty-store/problems/results-before.png';
import resultsAfter from '../../assets/projects/cases/beauty-store/problems/results-after.png';
import noResultsBefore from '../../assets/projects/cases/beauty-store/problems/no-results-before.png';
import noResultsAfter from '../../assets/projects/cases/beauty-store/problems/no-results-after.png';
// Mobile — baked before/after board (two phones, BEFORE/AFTER labels + markers)
import mobileBeforeAfter from '../../assets/projects/cases/beauty-store/mobile-before-after.png';
// Next-project card preview (Beauty Store → Vaia), small Works-style landscape
import vaiaPreview from '../../assets/projects/vaia-small-dark-v2.png';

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

/** One before/after board image (markers baked into the PNG). */
export interface BeautyBoardImage {
  image: ImageMetadata;
  alt: string;
}

/** A "Problem N" block: red tag, headline, "What was wrong" list, before board(s). */
export interface BeautyProblem {
  number: number;
  headline: string;
  wrong: string[];
  images: BeautyBoardImage[];
}

/** A "Solution N" block: green tag, headline, "What changed" list, after board(s), Why + hypothesis. */
export interface BeautySolution {
  number: number;
  headline: string;
  changed: string[];
  images: BeautyBoardImage[];
  /** "Why:" grounding paragraph (rail-highlight, usually a Baymard finding). */
  why: string;
  /** {HYPOTHESIS N} body — the testable hypothesis + its metric. */
  hypothesis: string;
}

export interface BeautyProblemSolution {
  problem: BeautyProblem;
  solution: BeautySolution;
}

/**
 * The Mobile section — a single combined block (not a Problem/Solution pair):
 * a light MOBILE tag, an intro paragraph, two labelled lists stacked
 * (what was wrong → what changed), one baked before/after phone board, then a
 * "Why" rail-highlight and the closing hypothesis, like a Solution block.
 */
export interface BeautyMobile {
  headline: string;
  /** Intro paragraph (muted body). */
  body: string;
  wrongLabel: string; // "What was wrong on the old site" (black bold, no colon)
  wrong: string[];
  changedLabel: string; // "What changed"
  changed: string[];
  image: ImageMetadata; // baked before/after phone board
  imageAlt: string;
  caption: string; // figure caption under the board
  why: string;
  /** Hypothesis number shown in the mono caption ({HYPOTHESIS N}). */
  hypothesisNumber: number;
  hypothesis: string;
}

/**
 * The Summary section ("What I learned"). In this Figma variant the "Approach"
 * recap paragraph and the "Improvements" bullets are hidden, so the rendered
 * block is just the header + a numbered "what I learned" list.
 */
export interface BeautySummary {
  headline: string; // "What I learned"
  learned: string[];
}

/** The closing "Keep reading" card — links to the next case (Vaia). */
export interface BeautyNextCard {
  slug: string;
  tags: string[];
  headline: string;
  image: ImageMetadata;
  imageAlt: string;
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
  problemsSolutions: BeautyProblemSolution[];
  mobile: BeautyMobile;
  summary: BeautySummary;
  nextCard: BeautyNextCard;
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

  problemsSolutions: [
    {
      problem: {
        number: 1,
        headline: "A field that didn't invite a search",
        wrong: [
          "Search was a small, pale field among a promo bar, a row of tabs and round buttons, so it didn't stand out as the main action.",
          'The placeholder said only "Search" and didn\'t hint at what users could look for.',
          'There was no search button where users expect it. Without it, some hesitate before sending a query, which slows them down, especially when they refine it.',
          'There was no clear (×) button, so a long query had to be deleted character by character.',
        ],
        images: [
          {
            image: fieldBefore,
            alt: 'The old header: a small, pale search field crowded by a promo bar, a row of tabs and round icon buttons, with no search or clear button — annotated 1–4.',
          },
        ],
      },
      solution: {
        number: 1,
        headline: 'A search field that stands out and explains itself',
        changed: [
          'Search became one of the main elements of the header. The language switcher and secondary links moved to the utility navigation at the top, so they no longer compete with search.',
          'The placeholder now names what users can search for, so they see what kinds of queries will work.',
          'A Search button now sits to the right of the field, where users expect it: a query takes one click to send.',
          'A clear (×) button appears as soon as the user starts typing, so a long query can be erased in one click.',
        ],
        images: [
          {
            image: fieldAfter,
            alt: 'The redesigned header: a wide, prominent search field with a descriptive placeholder, a Search button on the right and a clear (×) button — annotated 1–4.',
          },
        ],
        why: 'Baymard: users read the prominence of the search field as a sign of how strongly the site recommends search, and in testing they chose search much more often on sites with a very prominent field. Field design, placeholder text and buttons also set expectations and steer users toward better queries.',
        hypothesis:
          'If the search field stands out in the header and shows what users can search for, more visitors will start with search. Metric: share of sessions that use search.',
      },
    },

    {
      problem: {
        number: 2,
        headline: "Suggestions didn't help users get started",
        wrong: [
          'Tapping the search field showed nothing: returning users had to retype past searches, and new ones got no hint where to start.',
          'Suggestions jumped straight to product cards, with no text suggestions to help finish or narrow the query.',
          'The letters the user had already typed were highlighted instead of the part the suggestion added, so suggestions were hard to tell apart at a glance.',
        ],
        images: [
          {
            image: suggestionsBeforeTap,
            alt: 'The old search, field just tapped: a blank panel with no recent or popular searches to start from.',
          },
          {
            image: suggestionsBeforeTyped,
            alt: 'The old search while typing: suggestions jump straight to product cards and highlight the letters already typed rather than the completed part.',
          },
        ],
      },
      solution: {
        number: 2,
        headline: 'Suggestions that do half the typing',
        changed: [
          'As soon as the field is tapped, it shows recent searches and popular categories.',
          'As users type, text suggestions complete the query, the matching brand or category appears next to them, and product cards follow below. Users can finish the query in one tap or go straight to what they need.',
          "The part the user hasn't typed yet is highlighted, so it's easy to see how each suggestion completes the query.",
        ],
        images: [
          {
            image: suggestionsAfterTap,
            alt: 'The redesigned search, field just tapped: recent searches and popular categories give users a starting point.',
          },
          {
            image: suggestionsAfterTyped,
            alt: 'The redesigned search while typing: text suggestions complete the query with the untyped part highlighted, a matching brand, and product cards below.',
          },
        ],
        why: "Baymard: the real value of autocomplete is in guiding users toward better queries. Good suggestions show what kinds of queries to use, teach the right product terms and help avoid typos. Suggestions should emphasize the part the user hasn't typed yet, not repeat the letters already entered.",
        hypothesis:
          'If suggestions complete the query as users type and appear from the first tap, more searches will start from a suggestion. Metric: share of searches where users pick a suggestion instead of typing the whole query.',
      },
    },

    {
      problem: {
        number: 3,
        headline: 'A typo or a language mix-up meant zero results',
        wrong: [
          'A query with one typo, like "elin brow tint", returned zero results, even though the store had these products, so a single wrong letter led to a dead end.',
          'A query in russian instead of Ukrainian, or the other way round, returned zero results too, so users could decide the store didn\'t sell the product.',
        ],
        images: [
          {
            image: typosBefore,
            alt: 'The old search: the misspelled query "elin brow tint" returns a "No products found" dead end.',
          },
        ],
      },
      solution: {
        number: 3,
        headline: 'Search that forgives typos and language mix-ups',
        changed: [
          'Close misspellings still find the product in suggestions and results: "elin brow tint" shows Elan brow tints, so one wrong letter no longer ends the search.',
          'Queries in russian and Ukrainian lead to the same products, so users find what they need in either language.',
        ],
        images: [
          {
            image: typosAfter,
            alt: 'The redesigned search: the misspelled query "elin brow tint" still surfaces Elan brow tint suggestions and matching products.',
          },
        ],
        why: "Baymard: search should handle misspellings and alternate or localized product names. 69% of sites don't offer relevant autocomplete suggestions for slightly misspelled queries (2021), and some users who get no help decide the site's search is poor and leave.",
        hypothesis:
          'If search tolerates typos and language mix-ups, fewer searches will end with zero results. Metric: share of zero-result searches.',
      },
    },

    {
      problem: {
        number: 4,
        headline: 'Results without context',
        wrong: [
          'The query disappeared from the field, so to refine a search users had to type it again from scratch.',
          'The heading said only "Search results", without the query.',
          "The number of results wasn't shown.",
        ],
        images: [
          {
            image: resultsBefore,
            alt: 'The old results page: a generic "Search results" heading, no query in the field and no result count.',
          },
        ],
      },
      solution: {
        number: 4,
        headline: 'Results that show what was searched',
        changed: [
          'The query stays in the field, so users can refine it by adding or removing a word.',
          'The heading repeats the query, Results for "elan brow tint", so users see at a glance what they searched for.',
          'The number of results sits next to the heading, so users can tell at once whether to narrow the search.',
        ],
        images: [
          {
            image: resultsAfter,
            alt: 'The redesigned results page: the query stays in the field, the heading reads Results for "elan brow tint" and the result count sits beside it.',
          },
        ],
        why: "Baymard: in testing, users refined their queries 2.2 times on average, often by adding or removing a word, and a cleared field forces them to retype; 37% of sites don't keep the query (2021). The query should also appear on the results page, for example in the heading, to make it clear where the results came from.",
        hypothesis:
          'If the query stays in the field and on the page, more users will refine their search instead of leaving. Metric: exit rate from the search results page.',
      },
    },

    {
      problem: {
        number: 5,
        headline: 'A no-results page with one way out',
        wrong: [
          'The message said only "No products found", without the query or a hint on how to fix it.',
          'The only way out was a "Go to catalog" button, so users had to start browsing from scratch, or they left.',
        ],
        images: [
          {
            image: noResultsBefore,
            alt: 'The old no-results page: a bare "No products found" message with only a "Go to catalog" button.',
          },
        ],
      },
      solution: {
        number: 5,
        headline: 'A no-results page that keeps users moving',
        changed: [
          'The message repeats the query and gives tips on how to rephrase it.',
          'Categories and recently viewed products give users a next step right on the page.',
        ],
        images: [
          {
            image: noResultsAfter,
            alt: 'The redesigned no-results page: the query is repeated with rephrasing tips, plus category links and recently viewed products as next steps.',
          },
        ],
        why: 'Baymard: nearly half of e-commerce sites give users no effective way to recover from a search with no results. The page should offer next steps such as related categories and products the user viewed earlier; spelling tips alone are not enough.',
        hypothesis:
          'If the no-results page offers next steps, fewer users will leave after an empty search. Metric: exit rate from the no-results page.',
      },
    },
  ],

  mobile: {
    headline: 'Search on a small screen',
    body: "Search had to work just as well on phones, where it's harder: the field is often hidden, and suggestions are squeezed between the field and the keyboard. I designed mobile search around these limits instead of shrinking the desktop version.",
    wrongLabel: 'What was wrong on the old site',
    wrong: [
      'Search was hidden behind an icon among four other round buttons: users had to tap the icon, then the field, before they could type a query.',
      'There was no search button and no clear button, so users had to rely on the keyboard to send a query and erase a long one character by character.',
      'Product cards in suggestions took up the whole screen, and brands sat at the very bottom, hidden behind the keyboard.',
    ],
    changedLabel: 'What changed',
    changed: [
      'The search field is always visible and stays pinned while scrolling, so one tap is enough to start typing.',
      'The field has a search button and a clear (×) button, so users can send a query without looking for the keyboard key and erase a long one in one tap.',
      'Suggestions fit above the keyboard: 4–8 items grouped under headings. Text queries come first, then brands, categories and products in order of how closely they match the query.',
    ],
    image: mobileBeforeAfter,
    imageAlt:
      'Before and after on a phone. Old: search hidden behind an icon among round buttons, and suggestions that jump straight to full-width product cards. New: a pinned search field with a clear (×) and a search button, and text suggestions grouped under headings above the keyboard.',
    caption: 'Before and after: the search field and suggestions while typing on a phone.',
    why: 'Baymard: in a large catalog, the search field should stay visible rather than hide behind an icon; on mobile, users reach for a button next to the field rather than the keyboard key (21% of mobile sites lack one, 2021); and 4–8 suggestions should fit on the screen.',
    hypothesisNumber: 6,
    hypothesis:
      'If the field is always at hand and suggestions fit above the keyboard, more mobile searches will start from a suggestion. Metric: share of mobile searches where users pick a suggestion instead of typing the whole query.',
  },

  summary: {
    headline: 'What I learned',
    learned: [
      'Different research methods answer different questions. Best practices told me what good search looks like, but only checking real stores showed what this market needs, like search that works for bilingual users.',
      'Search is one flow with many edge cases, not just a field. A typo, a query in another language or zero results each changes what users see next, so I designed every state of the flow together.',
      "I didn't have access to post-launch data, so for this case study I paired each solution with a hypothesis and the metric I'd use to check it.",
    ],
  },

  nextCard: {
    slug: 'vaia',
    tags: ['Mobile App', 'Language Learning', 'Redesign Concept'],
    headline:
      'Bringing structure and confidence to speaking practice through proven learning patterns',
    image: vaiaPreview,
    imageAlt: 'Vaia case study preview: a language-learning speaking-practice app on a phone.',
  },
};

export default beautyStore;
