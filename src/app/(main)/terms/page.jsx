import { createBreadcrumbSchema, createWebPageSchema, getCanonicalUrl } from '@/lib/siteSeo';
import JsonLd from '@/components/JsonLd';
import TermsOfUse from '@/views/TermsOfUse';

const canonical = getCanonicalUrl('/terms');

export const metadata = {
  title: 'Terms of Use',
  description:
    'MyHealth Haven terms of use. Read the terms and conditions governing your use of our website and services.',
  alternates: {
    canonical,
  },
  openGraph: {
    title: 'Terms of Use | MyHealth Haven',
    description: 'MyHealth Haven terms of use.',
    url: canonical,
  },
};

// The page's own node; its publisher is the site's one Organization (by @id).
const pageSchemas = [
  createWebPageSchema({
    path: '/terms',
    name: 'Terms of Use | MyHealth Haven',
    description:
      'MyHealth Haven terms of use. Read the terms and conditions governing your use of our website and services.',
  }),
  createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Terms of Use', path: '/terms' },
  ]),
];

export default function TermsPage() {
  return (
    <>
      <JsonLd data={pageSchemas} />
      <TermsOfUse />
    </>
  );
}
