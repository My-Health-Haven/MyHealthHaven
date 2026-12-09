import { getCanonicalUrl, createCollectionPageSchema, createBreadcrumbSchema } from '@/lib/siteSeo';
import Procedures from '@/views/Procedures';
import JsonLd from '@/components/JsonLd';

const canonical = getCanonicalUrl('/procedures');

const TITLE = 'Dental, Cosmetic & Bariatric Procedures in Cancún';
const DESCRIPTION =
  'Procedures available in Cancún, Mexico, through MyHealth Haven: dental, cosmetic, bariatric, orthopedic, fertility and preventive care, with a bilingual Health Navigator.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical,
  },
  openGraph: {
    title: `${TITLE} | MyHealth Haven`,
    description: DESCRIPTION,
    url: canonical,
  },
};

const proceduresSchemas = [
  createCollectionPageSchema({
    path: '/procedures',
    name: `${TITLE} | MyHealth Haven`,
    description: DESCRIPTION,
  }),
  createBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Procedures', path: '/procedures' },
  ]),
];

export default function ProceduresPage() {
  return (
    <>
      <JsonLd data={proceduresSchemas} />
      <Procedures />
    </>
  );
}
