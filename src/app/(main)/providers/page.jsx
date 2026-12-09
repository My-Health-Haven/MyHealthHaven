import { createBreadcrumbSchema, createWebPageSchema, getCanonicalUrl } from '@/lib/siteSeo';
import JsonLd from '@/components/JsonLd';
import ForProviders from '@/views/ForProviders';

const canonical = getCanonicalUrl('/providers');

export const metadata = {
  title: 'For Providers',
  description:
    'Partner with MyHealth Haven to connect with U.S. patients seeking quality, affordable medical care in Mexico.',
  alternates: {
    canonical,
  },
  openGraph: {
    title: 'For Providers | MyHealth Haven',
    description:
      'Partner with MyHealth Haven to connect with U.S. patients seeking medical care in Mexico.',
    url: canonical,
  },
};

// The page's own node; its publisher is the site's one Organization (by @id).
const pageSchemas = [
  createWebPageSchema({
    path: '/providers',
    name: 'For Providers | MyHealth Haven',
    description:
      'Partner with MyHealth Haven to connect with U.S. patients seeking quality, affordable medical care in Mexico.',
  }),
  createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'For Providers', path: '/providers' },
  ]),
];

export default function ProvidersPage() {
  return (
    <>
      <JsonLd data={pageSchemas} />
      <ForProviders />
    </>
  );
}
