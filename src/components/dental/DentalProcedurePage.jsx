'use client';

import PaperPage from '@/components/paper/PaperPage';
import FormSheet from '@/components/estimate-paper/FormSheet';
import ArticleFaqs from '@/components/library-paper/ArticleFaqs';
import {
  DENTAL_HUB_PATH,
  DENTAL_PROCEDURE_PAGES,
  DENTAL_UI,
  getDentalPage,
} from '@/data/dentalPages';
import { DENTAL_CSS } from './dentalStyles';
import QuoteCard from './QuoteCard';
import StickyQuoteButton from './StickyQuoteButton';
import { useDentalText } from './useDentalText';
import {
  AftercareSection,
  DentistSection,
  FinalSection,
  HeroActions,
  ProcessSection,
  QuoteLinesSection,
  SafetySection,
  useFaqItems,
} from './DentalSections';

const HERO_FRAME = {
  src: '/home/step-travel.webp',
  alt: {
    en: 'Illustration from the MyHealth Haven film: one route links the first consultation, care in Cancún and the patient back home.',
    es: 'Ilustración de la película de MyHealth Haven: una ruta une la primera consulta, la atención en Cancún y al paciente de vuelta en casa.',
  },
};

/*
 * One dental procedure page: the intro and main button with the quote form
 * (beside the intro on a desktop, straight after it on a phone); the patient's
 * case step by step (the page's signature piece); what the quote should spell
 * out; how we choose the dentist; after you fly home; is it safe (the CDC);
 * the FAQ; and the form again with the other dental pages.
 */
export default function DentalProcedurePage({ slug }) {
  const { tx } = useDentalText();
  const page = getDentalPage(slug);
  const faqs = useFaqItems(page.faqs);
  const quote = (id) => (
    <QuoteCard
      id={id}
      idPrefix={id}
      title={tx(page.quoteTitle)}
      procedure={page.procedure}
      submitLabel={tx(page.cta)}
    />
  );
  const links = [
    ...DENTAL_PROCEDURE_PAGES.filter((other) => other.slug !== slug).map((other) => ({
      href: other.path,
      label: `${tx(other.shortName)} ${tx(DENTAL_UI.inCancun)}`,
    })),
    { href: DENTAL_HUB_PATH, label: tx(DENTAL_UI.allDental) },
  ];

  return (
    <PaperPage>
      <style>{DENTAL_CSS}</style>
      <FormSheet
        id='hp-page-title'
        layout='side'
        title={tx(page.h1.title)}
        emphasis={tx(page.h1.emphasis)}
        lead={tx(page.intro)}
        after={<HeroActions cta={page.cta} />}
        frame={{ src: HERO_FRAME.src, alt: tx(HERO_FRAME.alt) }}
        frameSizes='(min-width: 1024px) 560px, (min-width: 768px) 704px, 100vw'
      >
        {quote('quote')}
      </FormSheet>

      <ProcessSection />
      <QuoteLinesSection lines={page.quoteLines} />
      <DentistSection />
      <AftercareSection />
      <SafetySection />
      <ArticleFaqs id='faq-title' title={tx(DENTAL_UI.faqTitle)} faqs={faqs} tone='cream' />
      <FinalSection
        title={page.final.title}
        emphasis={page.final.emphasis}
        links={links}
        quote={quote('quote-end')}
      />

      <StickyQuoteButton
        label={tx(DENTAL_UI.stickyLabel)}
        targets={['quote', 'quote-end']}
        watch={['hp-page-title']}
      />
    </PaperPage>
  );
}
