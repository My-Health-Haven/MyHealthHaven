import { createBreadcrumbSchema, createWebPageSchema, getCanonicalUrl } from '@/lib/siteSeo';
import JsonLd from '@/components/JsonLd';
import About from '@/views/About';

const canonical = getCanonicalUrl('/about');

export const metadata = {
  title: 'About Us',
  description:
    'Learn about MyHealth Haven and our mission to help U.S. patients navigate trusted medical care in Mexico with transparency and bilingual support.',
  alternates: {
    canonical,
  },
  openGraph: {
    title: 'About Us | MyHealth Haven',
    description:
      'Learn about MyHealth Haven and our mission to help U.S. patients navigate trusted medical care in Mexico.',
    url: canonical,
  },
};

// The page's own node; its publisher is the site's one Organization (by @id).
const pageSchemas = [
  createWebPageSchema({
    path: '/about',
    name: 'About Us | MyHealth Haven',
    description:
      'Learn about MyHealth Haven and our mission to help U.S. patients navigate trusted medical care in Mexico with transparency and bilingual support.',
  }),
  createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ]),
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageSchemas} />
      <About />
    </>
  );
}
