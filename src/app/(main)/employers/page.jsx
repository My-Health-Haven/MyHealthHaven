import { createBreadcrumbSchema, createWebPageSchema, getCanonicalUrl } from '@/lib/siteSeo';
import JsonLd from '@/components/JsonLd';
import ForEmployers from '@/views/ForEmployers';

const canonical = getCanonicalUrl('/employers');

export const metadata = {
  title: 'For Employers',
  description:
    'Discover how MyHealth Haven helps employers offer affordable cross-border medical benefits to their employees.',
  alternates: {
    canonical,
  },
  openGraph: {
    title: 'For Employers | MyHealth Haven',
    description:
      'Discover how MyHealth Haven helps employers offer affordable cross-border medical benefits.',
    url: canonical,
  },
};

// The page's own node; its publisher is the site's one Organization (by @id).
const pageSchemas = [
  createWebPageSchema({
    path: '/employers',
    name: 'For Employers | MyHealth Haven',
    description:
      'Discover how MyHealth Haven helps employers offer affordable cross-border medical benefits to their employees.',
  }),
  createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'For Employers', path: '/employers' },
  ]),
];

export default function EmployersPage() {
  return (
    <>
      <JsonLd data={pageSchemas} />
      <ForEmployers />
    </>
  );
}
