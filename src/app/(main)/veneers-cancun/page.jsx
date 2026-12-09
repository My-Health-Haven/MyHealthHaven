import JsonLd from '@/components/JsonLd';
import DentalProcedurePage from '@/components/dental/DentalProcedurePage';
import { dentalPageMetadata, dentalPageSchemas } from '@/lib/dentalSeo';

const SLUG = 'veneers-cancun';

export const metadata = dentalPageMetadata(SLUG);

export default function Page() {
  return (
    <>
      <JsonLd data={dentalPageSchemas(SLUG)} />
      <DentalProcedurePage slug={SLUG} />
    </>
  );
}
