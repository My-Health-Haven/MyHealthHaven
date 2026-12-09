import { createBreadcrumbSchema, createWebPageSchema, getCanonicalUrl } from '@/lib/siteSeo';
import JsonLd from '@/components/JsonLd';
import Schedule from '@/views/Schedule';

const canonical = getCanonicalUrl('/schedule');

export const metadata = {
  title: 'Schedule a Consultation',
  description:
    'Schedule a free consultation with a MyHealth Haven health navigator to discuss your medical care options in Mexico.',
  alternates: {
    canonical,
  },
  openGraph: {
    title: 'Schedule a Consultation | MyHealth Haven',
    description: 'Schedule a free consultation with a MyHealth Haven health navigator.',
    url: canonical,
  },
};

// The page's own node; its publisher is the site's one Organization (by @id).
const pageSchemas = [
  createWebPageSchema({
    path: '/schedule',
    name: 'Schedule a Consultation | MyHealth Haven',
    description:
      'Schedule a free consultation with a MyHealth Haven health navigator to discuss your medical care options in Mexico.',
    type: 'ContactPage',
  }),
  createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Schedule a Consultation', path: '/schedule' },
  ]),
];

export default function SchedulePage() {
  return (
    <>
      <JsonLd data={pageSchemas} />
      <Schedule />
    </>
  );
}
