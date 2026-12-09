import { createBreadcrumbSchema, createWebPageSchema, getCanonicalUrl } from '@/lib/siteSeo';
import JsonLd from '@/components/JsonLd';
import Navigators from '@/views/Navigators';

const canonical = getCanonicalUrl('/navigators');

export const metadata = {
  title: 'Health Navigators',
  description:
    'Meet our bilingual health navigators who guide U.S. patients through cross-border medical care in Mexico with personalized support.',
  alternates: {
    canonical,
  },
  openGraph: {
    title: 'Health Navigators | MyHealth Haven',
    description:
      'Meet our bilingual health navigators who guide U.S. patients through cross-border medical care in Mexico.',
    url: canonical,
  },
};

// The page's own node; its publisher is the site's one Organization (by @id).
const pageSchemas = [
  createWebPageSchema({
    path: '/navigators',
    name: 'Health Navigators | MyHealth Haven',
    description:
      'Meet our bilingual health navigators who guide U.S. patients through cross-border medical care in Mexico with personalized support.',
  }),
  createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Health Navigators', path: '/navigators' },
  ]),
];

export default function NavigatorsPage() {
  return (
    <>
      <JsonLd data={pageSchemas} />
      <Navigators />
    </>
  );
}
