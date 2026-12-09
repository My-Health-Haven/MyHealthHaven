import { createBreadcrumbSchema, createWebPageSchema, getCanonicalUrl } from '@/lib/siteSeo';
import JsonLd from '@/components/JsonLd';
import PrivacyPolicy from '@/views/PrivacyPolicy';

const canonical = getCanonicalUrl('/privacy');

export const metadata = {
  title: 'Privacy Policy',
  description:
    'MyHealth Haven privacy policy. Learn how we collect, use, and protect your personal information.',
  alternates: {
    canonical,
  },
  openGraph: {
    title: 'Privacy Policy | MyHealth Haven',
    description: 'MyHealth Haven privacy policy.',
    url: canonical,
  },
};

// The page's own node; its publisher is the site's one Organization (by @id).
const pageSchemas = [
  createWebPageSchema({
    path: '/privacy',
    name: 'Privacy Policy | MyHealth Haven',
    description:
      'MyHealth Haven privacy policy. Learn how we collect, use, and protect your personal information.',
  }),
  createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy' },
  ]),
];

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={pageSchemas} />
      <PrivacyPolicy />
    </>
  );
}
