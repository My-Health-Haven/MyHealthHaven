import { LIBRARY_ARTICLES, getLibraryArticlePath } from '../data/libraryContent.js';
import { DENTAL_HUB_PATH, DENTAL_PAGES_LIVE, DENTAL_PROCEDURE_PAGES } from '../data/dentalPages.js';

export const SITE_NAME = 'MyHealth Haven';
export const SITE_LEGAL_NAME = 'My Health Haven Management, LLC';
export const SITE_ORIGIN = 'https://www.myhealthhaven.org';
export const SITE_EMAIL = 'healthnavigator@myhealthhaven.org';
export const SITE_PHONE_E164 = '+12142763928';
export const SITE_PHONE_DISPLAY = '+1 (214) 276 3928';
export const DEFAULT_OG_IMAGE = '/cancun-skyline.jpg';

export const SITE_ADDRESS = {
  streetAddress: '30 N Gould St, Ste R',
  addressLocality: 'Sheridan',
  addressRegion: 'WY',
  postalCode: '82801',
  addressCountry: 'US',
} as const;
export const DEFAULT_META_DESCRIPTION =
  'Medical and dental care in Cancún, Mexico, for U.S. patients, with a bilingual Health Navigator from your first call to your recovery at home.';

/**
 * The one Organization node of the site. Every other schema (WebSite, WebPage,
 * Service, Article...) points at it by this @id instead of repeating a second,
 * slightly different Organization.
 */
export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

/**
 * The brand's own profiles, for Organization.sameAs. Each URL was opened and
 * checked to be the brand's live profile on 2026-12-08. The YouTube channel
 * (@my.health.haven1) answered 404 and is left out on purpose.
 */
export const SOCIAL_PROFILES = [
  'https://www.tiktok.com/@my.health.haven',
  'https://www.instagram.com/my.healthhaven/',
  'https://x.com/myhealthhaven1',
  'https://www.linkedin.com/company/my-health-haven/',
] as const;
/**
 * Fallback `<lastmod>` for routes that carry no date of their own.
 *
 * Bump this whenever a release rewrites page copy. A stale value is not
 * harmless: it tells Google nothing has changed since that date, which holds
 * back recrawling of the pages the release actually touched. Library articles
 * override it with their own `date`/`updatedDate`.
 */
export const SEO_LASTMOD = '2026-12-08';

// ---------------------------------------------------------------------------
// Interfaces
// ---------------------------------------------------------------------------

export interface RouteDefinition {
  path: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: string;
  prerender?: boolean;
  sitemap?: boolean;
  indexable?: boolean;
  lastmod?: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

interface WebPageSchemaArgs {
  path: string;
  name: string;
  description: string;
  type?: 'WebPage' | 'CollectionPage' | 'ContactPage';
  image?: string;
}

interface ArticleSchemaArgs {
  path: string;
  headline: string;
  description: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  articleSection?: string;
}

interface ServiceSchemaArgs {
  path: string;
  name: string;
  description: string;
  image?: string;
  serviceType?: string;
}

// ---------------------------------------------------------------------------
// Path helpers
// ---------------------------------------------------------------------------

export const normalizePath = (path: string = '/'): string => {
  const withoutQuery = String(path || '/')
    .trim()
    .replace(/[?#].*$/, '')
    .replace(/\/{2,}/g, '/');

  if (!withoutQuery || withoutQuery === '/') {
    return '/';
  }

  const normalized = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;
  return normalized.length > 1 && normalized.endsWith('/') ? normalized.slice(0, -1) : normalized;
};

export const getCanonicalUrl = (path: string = '/'): string =>
  `${SITE_ORIGIN}${normalizePath(path)}`;

export const toAbsoluteUrl = (path: string = DEFAULT_OG_IMAGE): string =>
  /^https?:\/\//i.test(path) ? path : `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;

// ---------------------------------------------------------------------------
// Route definitions
// ---------------------------------------------------------------------------

export const PUBLIC_ROUTE_DEFINITIONS: RouteDefinition[] = (
  [
    {
      path: '/',
      changefreq: 'weekly',
      priority: '1.0',
      prerender: true,
    },
    {
      path: '/navigators',
      changefreq: 'monthly',
      priority: '0.9',
      prerender: true,
    },
    {
      path: '/medical-travel',
      changefreq: 'monthly',
      priority: '0.9',
      prerender: true,
    },
    {
      path: '/procedures',
      changefreq: 'weekly',
      priority: '0.9',
      prerender: true,
    },
    {
      path: '/library',
      changefreq: 'weekly',
      priority: '0.8',
      prerender: true,
    },
    {
      path: '/library/getting-started',
      changefreq: 'monthly',
      priority: '0.7',
      prerender: true,
    },
    {
      path: '/library/costs-and-planning',
      changefreq: 'monthly',
      priority: '0.7',
      prerender: true,
    },
    ...LIBRARY_ARTICLES.map(
      (article: {
        slug: string;
        categorySlug?: string;
        date?: string;
        updatedDate?: string;
        noindex?: boolean;
      }) => ({
        path: getLibraryArticlePath(article),
        changefreq: 'monthly' as const,
        priority: '0.7',
        prerender: true,
        lastmod: article.updatedDate || article.date,
        // placeholder articles carry `noindex: true` and stay out of the sitemap
        indexable: article.noindex !== true,
      })
    ),
    // Dental pages: noindex and out of the sitemap until the team confirms
    // their [TO CONFIRM] content (DENTAL_PAGES_LIVE in data/dentalPages.js).
    ...[DENTAL_HUB_PATH, ...DENTAL_PROCEDURE_PAGES.map((page: { path: string }) => page.path)].map(
      (path) => ({
        path,
        changefreq: 'monthly' as const,
        priority: path === DENTAL_HUB_PATH ? '0.9' : '0.8',
        prerender: true,
        indexable: DENTAL_PAGES_LIVE,
      })
    ),
    {
      path: '/estimate',
      changefreq: 'monthly',
      priority: '0.8',
      prerender: true,
    },
    {
      path: '/contact',
      changefreq: 'monthly',
      priority: '0.8',
      prerender: true,
      sitemap: false,
    },
    {
      path: '/schedule',
      changefreq: 'monthly',
      priority: '0.8',
      prerender: true,
    },
    {
      path: '/privacy',
      changefreq: 'yearly',
      priority: '0.4',
      prerender: true,
    },
    {
      path: '/terms',
      changefreq: 'yearly',
      priority: '0.4',
      prerender: true,
    },
    {
      path: '/about',
      changefreq: 'monthly',
      priority: '0.7',
      prerender: true,
    },
    {
      path: '/employers',
      changefreq: 'monthly',
      priority: '0.6',
      prerender: true,
    },
    {
      path: '/providers',
      changefreq: 'monthly',
      priority: '0.6',
      prerender: true,
    },
  ] as RouteDefinition[]
).map((route) => ({
  ...route,
  lastmod: route.lastmod ?? SEO_LASTMOD,
  path: normalizePath(route.path),
}));

export const SITEMAP_ROUTE_DEFINITIONS: RouteDefinition[] = PUBLIC_ROUTE_DEFINITIONS.filter(
  (route) => route.sitemap !== false && route.indexable !== false
);

// ---------------------------------------------------------------------------
// Schema builders
// ---------------------------------------------------------------------------

export const createBreadcrumbSchema = (
  items: BreadcrumbItem[] = []
): Record<string, unknown> | null => {
  const normalizedItems = items.filter((item) => item?.name && item?.path);

  if (normalizedItems.length === 0) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: normalizedItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: getCanonicalUrl(item.path),
    })),
  };
};

const POSTAL_ADDRESS_SCHEMA = {
  '@type': 'PostalAddress',
  streetAddress: SITE_ADDRESS.streetAddress,
  addressLocality: SITE_ADDRESS.addressLocality,
  addressRegion: SITE_ADDRESS.addressRegion,
  postalCode: SITE_ADDRESS.postalCode,
  addressCountry: SITE_ADDRESS.addressCountry,
} as const;

/** A pointer to the site's Organization node, for use inside other schemas. */
export const organizationRef = (): Record<string, string> => ({ '@id': ORGANIZATION_ID });

/*
 * There used to be a MedicalBusiness next to this Organization. It is gone on
 * purpose: it presented the Wyoming registered office (a registered-agent
 * address, not a place patients visit) as a place of business. The address
 * stays here as the company's registered address only.
 */
export const createOrganizationSchema = (): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  legalName: SITE_LEGAL_NAME,
  url: SITE_ORIGIN,
  logo: {
    '@type': 'ImageObject',
    url: toAbsoluteUrl('/logo.png'),
  },
  description: DEFAULT_META_DESCRIPTION,
  email: SITE_EMAIL,
  telephone: SITE_PHONE_E164,
  address: POSTAL_ADDRESS_SCHEMA,
  areaServed: [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'Mexico' },
  ],
  sameAs: [...SOCIAL_PROFILES],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: SITE_PHONE_E164,
      email: SITE_EMAIL,
      availableLanguage: ['English', 'Spanish'],
      areaServed: ['US', 'MX'],
    },
  ],
});

export const createWebsiteSchema = (): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_ORIGIN,
  inLanguage: 'en-US',
  publisher: organizationRef(),
});

export const createWebPageSchema = ({
  path,
  name,
  description,
  type = 'WebPage',
  image = DEFAULT_OG_IMAGE,
}: WebPageSchemaArgs): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': type,
  name,
  description,
  url: getCanonicalUrl(path),
  image: toAbsoluteUrl(image),
  isPartOf: { '@id': WEBSITE_ID },
  publisher: organizationRef(),
  inLanguage: 'en-US',
});

interface MedicalWebPageSchemaArgs {
  path: string;
  name: string;
  description: string;
  about: string;
  reviewerName?: string;
  image?: string;
}

/*
 * A dental (or other medical) page: MedicalWebPage, the procedure it is about,
 * and who reviewed it. Never offers, prices or priceRange. The reviewer and the
 * review date come from the team; until then the name is a [TO CONFIRM]
 * placeholder and lastReviewed is left out (it must be a real date).
 */
export const createMedicalWebPageSchema = ({
  path,
  name,
  description,
  about,
  reviewerName,
  image = DEFAULT_OG_IMAGE,
}: MedicalWebPageSchemaArgs): Record<string, unknown> => ({
  ...createWebPageSchema({ path, name, description, image }),
  '@type': 'MedicalWebPage',
  about: { '@type': 'MedicalProcedure', name: about },
  specialty: 'https://schema.org/Dentistry',
  // only when a named professional has actually reviewed the page
  ...(reviewerName ? { reviewedBy: { '@type': 'Person', name: reviewerName } } : {}),
});

export const createCollectionPageSchema = ({
  path,
  name,
  description,
  image = DEFAULT_OG_IMAGE,
}: Omit<WebPageSchemaArgs, 'type'>): Record<string, unknown> =>
  createWebPageSchema({
    path,
    name,
    description,
    type: 'CollectionPage',
    image,
  });

export const createServiceSchema = ({
  path,
  name,
  description,
  image = DEFAULT_OG_IMAGE,
  serviceType,
}: ServiceSchemaArgs): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url: getCanonicalUrl(path),
  image: toAbsoluteUrl(image),
  provider: organizationRef(),
  areaServed: ['United States', 'Mexico'],
  availableLanguage: ['English', 'Spanish'],
  ...(serviceType ? { serviceType } : {}),
});

export const createContactPageSchema = ({
  path,
  name,
  description,
  image = DEFAULT_OG_IMAGE,
}: Omit<WebPageSchemaArgs, 'type'>): Record<string, unknown> => ({
  ...createWebPageSchema({
    path,
    name,
    description,
    type: 'ContactPage',
    image,
  }),
  mainEntity: organizationRef(),
});

export const createFAQSchema = (faqItems: FAQItem[] = []): Record<string, unknown> | null => {
  const normalizedItems = faqItems.filter((item) => item?.question && item?.answer);

  if (normalizedItems.length === 0) {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: normalizedItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
};

export const createArticleSchema = ({
  path,
  headline,
  description,
  image = DEFAULT_OG_IMAGE,
  datePublished,
  dateModified = SEO_LASTMOD,
  articleSection,
}: ArticleSchemaArgs): Record<string, unknown> => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline,
  description,
  url: getCanonicalUrl(path),
  image: toAbsoluteUrl(image),
  ...(datePublished ? { datePublished } : {}),
  dateModified,
  ...(articleSection ? { articleSection } : {}),
  isAccessibleForFree: true,
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': getCanonicalUrl(path),
  },
  author: organizationRef(),
  publisher: organizationRef(),
  inLanguage: 'en-US',
});
