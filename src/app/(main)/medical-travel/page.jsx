import { createBreadcrumbSchema, createWebPageSchema, getCanonicalUrl } from '@/lib/siteSeo';
import JsonLd from '@/components/JsonLd';
import MedicalTravel from '@/views/MedicalTravel';

const canonical = getCanonicalUrl('/medical-travel');

export const metadata = {
  title: 'Medical Travel Guide',
  description:
    'Everything you need to know about traveling to Mexico for medical care. Guided cross-border healthcare from planning to recovery.',
  alternates: {
    canonical,
  },
  openGraph: {
    title: 'Medical Travel Guide | MyHealth Haven',
    description: 'Everything you need to know about traveling to Mexico for medical care.',
    url: canonical,
  },
};

// The page's own node; its publisher is the site's one Organization (by @id).
const pageSchemas = [
  createWebPageSchema({
    path: '/medical-travel',
    name: 'Medical Travel Guide | MyHealth Haven',
    description:
      'Everything you need to know about traveling to Mexico for medical care. Guided cross-border healthcare from planning to recovery.',
  }),
  createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Medical Travel', path: '/medical-travel' },
  ]),
];

export default function MedicalTravelPage() {
  return (
    <>
      <JsonLd data={pageSchemas} />
      <MedicalTravel />
    </>
  );
}
