'use client';

import PaperPage from '@/components/paper/PaperPage';
import FormSheet from '@/components/estimate-paper/FormSheet';
import ArticleFaqs from '@/components/library-paper/ArticleFaqs';
import {
  DENTAL_HUB_PATH,
  DENTAL_PROCEDURE_PAGES,
  VETTING_PATH,
  getDentalPage,
} from '@/data/dentalPages';
import { DENTAL_CSS } from './dentalStyles';
import QuoteCard from './QuoteCard';
import StickyQuoteButton from './StickyQuoteButton';
import {
  AftercareSection,
  FinalSection,
  HeroActions,
  HowSection,
  IncludedSection,
  MaterialsSection,
  SafetySection,
  StoriesSection,
  TripsSection,
  WhoSection,
  faqItems,
} from './DentalSections';

const HERO_FRAME = {
  src: '/home/step-travel.webp',
  alt: 'Illustration from the MyHealth Haven film: one route links the first consultation, care in Cancún and the patient back home.',
};

/*
 * One dental procedure page, in the order the brief sets: the intro with the
 * main button and the reviewer line; the quote form (beside the intro on a
 * desktop, straight after it on a phone); what's included; the trips (the
 * page's signature piece); materials; aftercare; who treats you; safety;
 * stories; how it works; FAQ; and the form again with the other dental pages.
 */
export default function DentalProcedurePage({ slug }) {
  const page = getDentalPage(slug);
  const kind = page.faqNames.kind;
  const others = DENTAL_PROCEDURE_PAGES.filter((other) => other.slug !== slug).map((other) => ({
    href: other.path,
    label: `${other.shortName} in Cancún`,
  }));

  return (
    <PaperPage>
      <style>{DENTAL_CSS}</style>
      <FormSheet
        id='hp-page-title'
        layout='side'
        title={page.h1.title}
        emphasis={page.h1.emphasis}
        lead={page.intro}
        after={<HeroActions cta={page.cta} />}
        frame={HERO_FRAME}
        frameSizes='(min-width: 1024px) 560px, (min-width: 768px) 704px, 100vw'
      >
        <QuoteCard
          id='quote'
          idPrefix='quote'
          title={page.quoteTitle}
          procedure={page.procedure}
          submitLabel={page.cta}
        />
      </FormSheet>

      <IncludedSection items={page.included} excluded={page.excluded} />
      <TripsSection trips={page.trips} kind={kind} />
      <MaterialsSection materials={page.materials} />
      <AftercareSection kind={kind} />
      <WhoSection who={page.who} vettingPath={VETTING_PATH} />
      <SafetySection safety={page.safety} />
      <StoriesSection stories={page.stories} />
      <HowSection />
      <ArticleFaqs
        id='faq-title'
        title='Common questions'
        faqs={faqItems(page.faqs)}
        tone='cream'
      />
      <FinalSection
        title='Ready for your'
        emphasis={`${page.quoteTitle.replace(/^Your /, '')}?`}
        links={[...others, { href: DENTAL_HUB_PATH, label: 'All dental care in Cancún' }]}
        quote={
          <QuoteCard
            id='quote-end'
            idPrefix='quote-end'
            title={page.quoteTitle}
            procedure={page.procedure}
            submitLabel={page.cta}
          />
        }
      />

      <StickyQuoteButton
        label='Get my dental quote'
        targets={['quote', 'quote-end']}
        watch={['hp-page-title']}
      />
    </PaperPage>
  );
}
