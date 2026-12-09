import { DENTAL_HUB, DENTAL_PAGES_LIVE, REVIEWER, getDentalPage } from '@/data/dentalPages';
import {
  createBreadcrumbSchema,
  createCollectionPageSchema,
  createMedicalWebPageSchema,
  getCanonicalUrl,
} from '@/lib/siteSeo';

/* noindex until the team confirms the content (DENTAL_PAGES_LIVE) */
const robots = DENTAL_PAGES_LIVE ? {} : { robots: { index: false, follow: true } };

const metadataFor = ({ path, metaTitle, metaDescription }) => {
  const canonical = getCanonicalUrl(path);
  return {
    title: { absolute: metaTitle },
    description: metaDescription,
    alternates: { canonical },
    openGraph: { title: metaTitle, description: metaDescription, url: canonical },
    ...robots,
  };
};

export const dentalHubMetadata = () => metadataFor(DENTAL_HUB);

export const dentalHubSchemas = () => [
  createCollectionPageSchema({
    path: DENTAL_HUB.path,
    name: DENTAL_HUB.metaTitle,
    description: DENTAL_HUB.metaDescription,
  }),
  createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Dental care', path: DENTAL_HUB.path },
  ]),
];

export const dentalPageMetadata = (slug) => metadataFor(getDentalPage(slug));

export const dentalPageSchemas = (slug) => {
  const page = getDentalPage(slug);
  return [
    createMedicalWebPageSchema({
      path: page.path,
      name: page.metaTitle,
      description: page.metaDescription,
      about: page.schemaName,
      reviewerName: REVIEWER.name,
    }),
    createBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Dental care', path: DENTAL_HUB.path },
      { name: page.shortName, path: page.path },
    ]),
  ];
};
