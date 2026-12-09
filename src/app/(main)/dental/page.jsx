import JsonLd from '@/components/JsonLd';
import DentalHub from '@/components/dental/DentalHub';
import { dentalHubMetadata, dentalHubSchemas } from '@/lib/dentalSeo';

export const metadata = dentalHubMetadata();

export default function DentalPage() {
  return (
    <>
      <JsonLd data={dentalHubSchemas()} />
      <DentalHub />
    </>
  );
}
