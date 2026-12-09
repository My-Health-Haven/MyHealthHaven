'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PaperPage from '@/components/paper/PaperPage';
import Sheet from '@/components/paper/Sheet';
import SectionHead from '@/components/paper/SectionHead';
import { cls } from '@/components/paper/paperStyles';
import FormSheet from '@/components/estimate-paper/FormSheet';
import { DENTAL_HUB, DENTAL_PROCEDURE_PAGES, DENTAL_UI } from '@/data/dentalPages';
import { DENTAL_CSS } from './dentalStyles';
import QuoteCard from './QuoteCard';
import StickyQuoteButton from './StickyQuoteButton';
import { useDentalText } from './useDentalText';
import { FinalSection, HeroActions, ProcessSection, splitColumns } from './DentalSections';

const HERO_FRAME = {
  src: '/pages/procedures-consult.webp',
  alt: {
    en: 'Illustration from the MyHealth Haven film: a Health Navigator looks over three doctor profiles with a magnifying glass.',
    es: 'Ilustración de la película de MyHealth Haven: un Health Navigator revisa tres perfiles de médicos con una lupa.',
  },
};

/* the notes on the board tilt a little, as on the home page */
const TILT = ['-1.2deg', '0.9deg', '-0.6deg', '1.3deg'];

/*
 * /dental: the hub. The intro and the quote form, one pinned note per
 * procedure page, the patient's case step by step, what every dental quote
 * should answer (each line opens that part of the implants page), and the
 * form again.
 */
export default function DentalHub() {
  const { tx } = useDentalText();
  const implants = DENTAL_PROCEDURE_PAGES[0];
  const quote = (id) => (
    <QuoteCard
      id={id}
      idPrefix={id}
      title={tx(DENTAL_HUB.quoteTitle)}
      submitLabel={tx(DENTAL_HUB.cta)}
    />
  );
  return (
    <PaperPage>
      <style>{DENTAL_CSS}</style>
      <FormSheet
        id='hp-page-title'
        layout='side'
        title={tx(DENTAL_HUB.h1.title)}
        emphasis={tx(DENTAL_HUB.h1.emphasis)}
        lead={tx(DENTAL_HUB.intro)}
        after={<HeroActions cta={DENTAL_HUB.cta} />}
        frame={{ src: HERO_FRAME.src, alt: tx(HERO_FRAME.alt) }}
        frameSizes='(min-width: 1024px) 560px, (min-width: 768px) 704px, 100vw'
      >
        {quote('quote')}
      </FormSheet>

      <Sheet tone='kraft' id='treatments' labelledBy='treatments-title'>
        <SectionHead
          id='treatments-title'
          title={tx(DENTAL_HUB.treatments.title)}
          emphasis={tx(DENTAL_HUB.treatments.emphasis)}
          lead={tx(DENTAL_HUB.treatments.lead)}
        />
        <div role='list' className='mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {DENTAL_PROCEDURE_PAGES.map((page, i) => (
            <div
              role='listitem'
              key={page.slug}
              data-reveal='lay'
              style={{ '--i': i, '--r': TILT[i % TILT.length] }}
              className='hp-note-pin'
            >
              <Link
                href={page.path}
                className='hp-note group flex h-full flex-col rounded-[14px] px-6 pb-6 pt-7 no-underline focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#1b4560]'
              >
                <span className={cls.h3}>{tx(page.shortName)}</span>
                <span className={`${cls.body} mt-2 flex-1`}>{tx(page.card)}</span>
                <span className='mt-5 inline-flex items-center gap-1.5 font-semibold text-[#00695c] underline decoration-[rgba(0,105,92,0.5)] underline-offset-4 group-hover:decoration-[#00695c]'>
                  {tx(page.shortName)} {tx(DENTAL_UI.inCancun)}
                  <ArrowRight aria-hidden='true' className='size-4' />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </Sheet>

      <ProcessSection />

      <Sheet tone='kraft' id='compare' labelledBy='compare-title'>
        <SectionHead
          id='compare-title'
          title={tx(DENTAL_HUB.compare.title)}
          emphasis={tx(DENTAL_HUB.compare.emphasis)}
          lead={tx(DENTAL_HUB.compare.lead)}
        />
        <div
          role='list'
          data-reveal='rise'
          className='hp-note mt-10 grid grid-cols-1 rounded-[14px] px-5 py-2 sm:px-8 lg:mt-12 lg:grid-cols-2 lg:gap-x-14'
        >
          {splitColumns(DENTAL_HUB.checklist).map((column, c) => (
            <div role='none' key={c} className='hh-col'>
              {column.map((point) => (
                <div role='listitem' key={point.title.en} className='hh-row py-4'>
                  <Link
                    href={`${implants.path}#${point.anchor}`}
                    className='font-semibold text-[#1b4560] underline decoration-[rgba(27,69,96,0.35)] underline-offset-4 hover:decoration-[#1b4560]'
                  >
                    {tx(point.title)}
                  </Link>
                  <p className={`${cls.body} mt-1`}>{tx(point.body)}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Sheet>

      <FinalSection
        tone='cream'
        title={DENTAL_HUB.final.title}
        emphasis={DENTAL_HUB.final.emphasis}
        links={DENTAL_PROCEDURE_PAGES.map((page) => ({
          href: page.path,
          label: `${tx(page.shortName)} ${tx(DENTAL_UI.inCancun)}`,
        }))}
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
