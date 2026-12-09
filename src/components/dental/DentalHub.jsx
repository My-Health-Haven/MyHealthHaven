'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PaperPage from '@/components/paper/PaperPage';
import Sheet from '@/components/paper/Sheet';
import SectionHead from '@/components/paper/SectionHead';
import { cls } from '@/components/paper/paperStyles';
import FormSheet from '@/components/estimate-paper/FormSheet';
import { DENTAL_HUB, DENTAL_PROCEDURE_PAGES } from '@/data/dentalPages';
import { DENTAL_CSS } from './dentalStyles';
import QuoteCard from './QuoteCard';
import StickyQuoteButton, { QuoteLink } from './StickyQuoteButton';
import { EnglishOnlyNote, FinalSection, HowSection } from './DentalSections';

const HERO_FRAME = {
  src: '/pages/procedures-consult.webp',
  alt: 'Illustration from the MyHealth Haven film: a Health Navigator looks over three doctor profiles with a magnifying glass.',
};

/* the notes on the board tilt a little, as on the home page */
const TILT = ['-1.2deg', '0.9deg', '-0.6deg', '1.3deg'];

/*
 * /dental: the hub. The intro and the quote form, then one pinned note per
 * procedure page, what every dental quote should answer (each line opens that
 * part of the implants page), how it works, and the form again.
 */
export default function DentalHub() {
  const implants = DENTAL_PROCEDURE_PAGES[0];
  return (
    <PaperPage>
      <style>{DENTAL_CSS}</style>
      <FormSheet
        id='hp-page-title'
        layout='side'
        title={DENTAL_HUB.h1.title}
        emphasis={DENTAL_HUB.h1.emphasis}
        lead={DENTAL_HUB.intro}
        after={
          <>
            <EnglishOnlyNote />
            <QuoteLink target='quote' className={`${cls.btnPrimary} mt-7`}>
              {DENTAL_HUB.cta}
            </QuoteLink>
          </>
        }
        frame={HERO_FRAME}
        frameSizes='(min-width: 1024px) 560px, (min-width: 768px) 704px, 100vw'
      >
        <QuoteCard
          id='quote'
          idPrefix='quote'
          title={DENTAL_HUB.quoteTitle}
          submitLabel={DENTAL_HUB.cta}
        />
      </FormSheet>

      <Sheet tone='kraft' id='treatments' labelledBy='treatments-title'>
        <SectionHead
          id='treatments-title'
          title='Choose your'
          emphasis='treatment'
          lead='A dentist confirms what fits you after the exam. Each page covers what your quote includes, the trips, the materials, aftercare at home and who treats you.'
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
                <span className={cls.h3}>{page.shortName}</span>
                <span className={`${cls.body} mt-2`}>{page.card}</span>
                <span className={`${cls.body} mt-2 flex-1 font-medium text-[#1b4560]`}>
                  {page.forWhom}
                </span>
                <span className='mt-5 inline-flex items-center gap-1.5 font-semibold text-[#00695c] underline decoration-[rgba(0,105,92,0.5)] underline-offset-4 group-hover:decoration-[#00695c]'>
                  {page.shortName} in Cancún
                  <ArrowRight aria-hidden='true' className='size-4' />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </Sheet>

      <Sheet tone='cream' id='compare' labelledBy='compare-title'>
        <div className='grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16'>
          <SectionHead
            id='compare-title'
            title='What every dental quote'
            emphasis='should answer'
            lead='Compare quotes on these five points, not on price alone. The implants page shows each one in full.'
          />
          <div role='list' data-reveal='rise' className='hp-note rounded-[14px] px-5 py-2 sm:px-8'>
            {DENTAL_HUB.checklist.map((point) => (
              <div
                role='listitem'
                key={point.anchor}
                className='border-0 border-b border-solid border-[rgba(27,69,96,0.14)] py-4 last:border-b-0'
              >
                <Link
                  href={`${implants.path}#${point.anchor}`}
                  className='font-semibold text-[#1b4560] underline decoration-[rgba(27,69,96,0.35)] underline-offset-4 hover:decoration-[#1b4560]'
                >
                  {point.title}
                </Link>
                <p className={`${cls.body} mt-1`}>{point.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Sheet>

      <HowSection />

      <FinalSection
        title='Ready for your'
        emphasis='dental quote?'
        links={DENTAL_PROCEDURE_PAGES.map((page) => ({
          href: page.path,
          label: `${page.shortName} in Cancún`,
        }))}
        quote={
          <QuoteCard
            id='quote-end'
            idPrefix='quote-end'
            title={DENTAL_HUB.quoteTitle}
            submitLabel={DENTAL_HUB.cta}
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
